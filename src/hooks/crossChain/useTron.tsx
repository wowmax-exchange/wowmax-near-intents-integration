import { toast } from 'react-toastify';
import { zeroAddress } from 'viem';

import trc20Abi from 'consts/abi/trc20.json';
import { store } from 'store';
import { DataByChainType, MutatedQuoteResponse, SwapResponse } from 'types/crossChain';
import { getTronWeb, googleEvent, wait } from 'utils/helpers';
import { toastWithExplorer } from 'utils/helpers/crossChain';
import { handleWeb3Error, isRejectedTransaction } from 'utils/helpers/handleError';

import { useTronBalances } from './useTronBalances';

const EXPIRED_ERROR = new Error('Transaction confirmation timeout');

export const useTron = (): DataByChainType => {
  const { account, balances, openWallets } = store.tronStore;
  const { assetIn, tokens, isSubmitting, setIsSubmitting } = store.crossChainStore;

  const isTron = !!assetIn && assetIn.blockchain === 'tron';
  const tokenInAddress = isTron
    ? assetIn?.isNative
      ? zeroAddress
      : assetIn?.contractAddress
    : null;

  useTronBalances({
    tokens: tokenInAddress ? [tokenInAddress] : null,
    refetchIntervalSec: 60,
    enabled: isTron && !isSubmitting,
  });
  const balanceIn = tokenInAddress ? balances[tokenInAddress] || '0' : '0';

  const waitForConfirmation = async (txId: string) => {
    const tronWeb = getTronWeb(account);
    if (!tronWeb) return;
    const timeoutMs = 3 * 60 * 1000; // 3 min
    const start = Date.now();
    await wait(3_000);

    while (Date.now() - start < timeoutMs) {
      const info = await tronWeb.trx.getTransactionInfo(txId);

      if (info.receipt) {
        console.log('tx info', info);

        if (info.result === 'FAILED') {
          const message = info.receipt.result || info.result;
          throw new Error(`Transaction failed: ${message}`);
        }
        return info;
      }
      await wait(5_000);
    }
    throw EXPIRED_ERROR;
  };

  const swap = async (quoteResponse: MutatedQuoteResponse): Promise<SwapResponse | void> => {
    const tronWeb = getTronWeb(account);
    const t = store.commonStore.t;
    if (!account || !tronWeb) return;

    const { quoteRequest, quote } = quoteResponse;
    const { originAsset } = quoteRequest;

    const asset = tokens?.find((t) => t.assetId === originAsset);
    const { depositAddress, amountIn, amountInUsd } = quote;
    if (!asset || asset.noContractBug || !depositAddress) return;
    const tokenAddress = asset.contractAddress ? asset.contractAddress : null;

    setIsSubmitting(true);
    let txId: string;

    try {
      if (!tokenAddress) {
        // native
        const tx = await tronWeb.transactionBuilder.sendTrx(depositAddress, +amountIn);
        const signedTx = await tronWeb.trx.sign(tx);
        const result = await tronWeb.trx.sendRawTransaction(signedTx);
        txId = result.txid;
      } else {
        const contract = await tronWeb.contract(trc20Abi, tokenAddress);
        const txID = await contract.transfer(depositAddress, +amountIn).send();
        const result = await tronWeb.trx.getTransaction(txID);
        txId = result.txID;
      }
      const info = await waitForConfirmation(txId);
      if (info) {
        toastWithExplorer(
          'success',
          t(
            'Your tokens have been sent. Please wait for the funds to arrive in the recipient’s wallet.'
          ),
          depositAddress
        );
        googleEvent('cross-chain-swap-success', { value: amountInUsd });
        googleEvent('cross-chain-tron-swap-success', { value: amountInUsd });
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
        googleEvent('cross-chain-tron-swap-fail', { value: amountInUsd });
      }
      setIsSubmitting(false);
      return;
    }

    return {
      txHash: txId,
      depositAddress,
    };
  };

  return {
    handleConnectClick: openWallets,
    balanceIn,
    swap,
  };
};
