import {
  address,
  appendTransactionMessageInstruction,
  createTransactionMessage,
  getBase58Decoder,
  pipe,
  setTransactionMessageFeePayerSigner,
  setTransactionMessageLifetimeUsingBlockhash,
  signAndSendTransactionMessageWithSigners,
  Signature,
} from '@solana/kit';
import { getTransferSolInstruction } from '@solana-program/system';
import {
  findAssociatedTokenPda,
  getCreateAssociatedTokenInstruction,
  getTransferCheckedInstruction,
  TOKEN_PROGRAM_ADDRESS,
} from '@solana-program/token';
import { toast } from 'react-toastify';
import { zeroAddress } from 'viem';

import { useSolanaContext } from 'core/crossChain/solana/SolanaProvider';
import { store } from 'store';
import { DataByChainType, MutatedQuoteResponse, SwapResponse } from 'types/crossChain';
import { googleEvent, wait } from 'utils/helpers';
import { toastWithExplorer } from 'utils/helpers/crossChain';
import { handleWeb3Error, isRejectedTransaction } from 'utils/helpers/handleError';

import { useSolanaBalances } from './useSolanaBalances';

type Instruction = ReturnType<
  typeof getTransferCheckedInstruction | typeof getCreateAssociatedTokenInstruction
>;

const EXPIRED_ERROR = new Error('Transaction confirmation timeout');

export const useSolana = (): DataByChainType => {
  const { account, balances, rpc, openWallets } = store.solanaStore;
  const { assetIn, tokens, isSubmitting, setIsSubmitting } = store.crossChainStore;

  const { signer } = useSolanaContext();

  const isSolana = !!assetIn && assetIn.blockchain === 'sol';
  const tokenInAddress = isSolana
    ? assetIn?.isNative
      ? zeroAddress
      : assetIn?.contractAddress
    : null;

  useSolanaBalances({
    tokens: tokenInAddress ? [tokenInAddress] : null,
    refetchIntervalSec: 60,
    enabled: isSolana && !isSubmitting,
  });
  const balanceIn = tokenInAddress ? balances[tokenInAddress] || '0' : '0';

  const waitForConfirmation = async (signature: Signature, lastValidBlockHeight: bigint) => {
    const timeoutMs = 3 * 60 * 1000; // 3 min
    const start = Date.now();
    await wait(3_000);

    while (Date.now() - start < timeoutMs) {
      const { value } = await rpc.getSignatureStatuses([signature]).send();
      const status = value[0];

      if (status) {
        if (status.err) {
          console.log('tx status', status);
          throw new Error('Transaction failed');
        }
        if (
          status.confirmationStatus === 'confirmed' ||
          status.confirmationStatus === 'finalized'
        ) {
          console.log('tx status', status);
          return status;
        }
      }

      const currentBlockHeight = await rpc.getBlockHeight().send();

      if (currentBlockHeight > lastValidBlockHeight) {
        throw new Error('Transaction expired (blockhash not found)');
      }
      await wait(5_000);
    }
    throw EXPIRED_ERROR;
  };

  const swap = async (quoteResponse: MutatedQuoteResponse): Promise<SwapResponse | void> => {
    const t = store.commonStore.t;
    if (!account || !signer || signer.address !== account) return;

    const { quoteRequest, quote } = quoteResponse;
    const { originAsset } = quoteRequest;

    const asset = tokens?.find((t) => t.assetId === originAsset);
    const { depositAddress, amountIn, amountInUsd } = quote;
    if (!asset || asset.noContractBug || !depositAddress) return;
    const tokenAddress = asset.contractAddress ? asset.contractAddress : null;

    setIsSubmitting(true);
    let signature: Signature;
    let txMessage: Parameters<typeof signAndSendTransactionMessageWithSigners>[0];

    const destination = address(depositAddress);
    const { value: latestBlockhash } = await rpc.getLatestBlockhash().send();

    try {
      if (!tokenAddress) {
        // native
        const transferIx = getTransferSolInstruction({
          source: signer,
          destination,
          amount: BigInt(amountIn),
        });

        txMessage = pipe(
          createTransactionMessage({ version: 0 }),
          (tx) => setTransactionMessageFeePayerSigner(signer, tx),
          (tx) => setTransactionMessageLifetimeUsingBlockhash(latestBlockhash, tx),
          (tx) => appendTransactionMessageInstruction(transferIx, tx)
        );
      } else {
        // not native - spl
        const mint = address(tokenAddress);

        const [sourceAta] = await findAssociatedTokenPda({
          mint,
          owner: signer.address,
          tokenProgram: TOKEN_PROGRAM_ADDRESS,
        });
        const [destinationAta] = await findAssociatedTokenPda({
          mint,
          owner: destination,
          tokenProgram: TOKEN_PROGRAM_ADDRESS,
        });

        const instructions: Instruction[] = [];

        const destAtaInfo = await rpc.getAccountInfo(destinationAta).send();

        if (!destAtaInfo.value) {
          instructions.push(
            getCreateAssociatedTokenInstruction({
              payer: signer,
              ata: destinationAta,
              owner: destination,
              mint,
            })
          );
        }

        instructions.push(
          getTransferCheckedInstruction({
            source: sourceAta,
            destination: destinationAta,
            mint,
            authority: signer.address,
            amount: BigInt(amountIn),
            decimals: asset.decimals,
          })
        );

        txMessage = pipe(
          createTransactionMessage({ version: 0 }),
          (tx) => setTransactionMessageFeePayerSigner(signer, tx),
          (tx) => setTransactionMessageLifetimeUsingBlockhash(latestBlockhash, tx),
          (tx) => {
            let nextTx: any = tx;
            for (const ix of instructions) {
              nextTx = appendTransactionMessageInstruction(ix, nextTx);
            }
            return nextTx;
          }
        );
      }

      const signatureBytes = await signAndSendTransactionMessageWithSigners(txMessage);
      signature = getBase58Decoder().decode(signatureBytes) as Signature;

      const info = await waitForConfirmation(signature, latestBlockhash.lastValidBlockHeight);
      if (info) {
        toastWithExplorer(
          'success',
          t(
            'Your tokens have been sent. Please wait for the funds to arrive in the recipient’s wallet.'
          ),
          depositAddress
        );
        googleEvent('cross-chain-swap-success', { value: amountInUsd });
        googleEvent('cross-chain-solana-swap-success', { value: amountInUsd });
      }
    } catch (err) {
      if (err === EXPIRED_ERROR) {
        console.log('cross-chain: Transaction confirmation timeout');
        toast.info(
          `${t('The waiting time has expired.')} ${t(
            'Please check your wallet to confirm the transaction status.'
          )}`
        );
      } else {
        handleWeb3Error({ err, source: 'crossChain' });
      }
      if (!isRejectedTransaction(err)) {
        googleEvent('cross-chain-swap-fail', { value: amountInUsd });
        googleEvent('cross-chain-solana-swap-fail', { value: amountInUsd });
      }
      setIsSubmitting(false);
      return;
    }

    return {
      txHash: signature,
      depositAddress,
    };
  };

  return {
    handleConnectClick: openWallets,
    balanceIn,
    swap,
  };
};
