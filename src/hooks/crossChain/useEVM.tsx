import { Address, Hash, zeroAddress } from 'viem';
import { useAccount, useSendTransaction, useWriteContract, usePublicClient } from 'wagmi';

import { NETWORK_SWITCH_DELAY } from 'consts';
import { CROSS_CHAIN_EVM_CHAINS } from 'consts/crossChain';
import { useBalances, useHandleConnectClick, useSwitchChain } from 'hooks';
import { store } from 'store';
import { DataByChainType, MutatedQuoteResponse, SwapResponse } from 'types/crossChain';
import { getBalance, getErc20Abi, googleEvent, wait } from 'utils/helpers';
import { toastWithExplorer } from 'utils/helpers/crossChain';
import { handleWeb3Error, isRejectedTransaction } from 'utils/helpers/handleError';

export const useEVM = (): DataByChainType => {
  const { account, balancesMap } = store.web3Store;
  const {
    assetIn,
    evmChainId: chainId,
    tokens,
    isSubmitting,
    setIsSubmitting,
  } = store.crossChainStore;

  const tokenInAddress =
    assetIn && chainId
      ? ((assetIn.isNative ? zeroAddress : assetIn.contractAddress) as Address)
      : null;

  useBalances({
    chainId,
    tokens: tokenInAddress ? [tokenInAddress] : [],
    refetchIntervalSec: 60,
    enabled: !isSubmitting,
  });
  const balanceIn = chainId ? getBalance(balancesMap[chainId], tokenInAddress) || '0' : '0';

  const { handleConnectClick } = useHandleConnectClick();
  const { switchChain } = useSwitchChain();
  const { chainId: web3ChainId } = useAccount();
  const isWrongNetwork = !!account && !!chainId && chainId !== web3ChainId;

  const { sendTransactionAsync } = useSendTransaction();
  const { writeContractAsync } = useWriteContract();
  const publicClient = usePublicClient({ chainId });

  const swap = async (quoteResponse: MutatedQuoteResponse): Promise<SwapResponse | void> => {
    if (!account || !publicClient) return;
    const { quoteRequest, quote } = quoteResponse;
    const { originAsset } = quoteRequest;
    const { amountInUsd } = quote;

    const asset = tokens?.find((t) => t.assetId === originAsset);
    const chainId = asset && CROSS_CHAIN_EVM_CHAINS[asset.blockchain]?.id;
    const depositAddress = quote.depositAddress as Address;
    if (!asset || asset.noContractBug || !chainId || !depositAddress) return;

    if (isWrongNetwork) {
      const isChanged = await switchChain(chainId);
      if (!isChanged) return;
    }
    setIsSubmitting(true);
    await wait(isWrongNetwork ? NETWORK_SWITCH_DELAY : 0);

    const tokenAddress = asset.contractAddress
      ? (asset.contractAddress.toLowerCase() as Address)
      : null;
    const amount = BigInt(quote.amountIn);

    let hash: Hash;

    try {
      if (!tokenAddress) {
        // native
        hash = await sendTransactionAsync({
          account,
          to: depositAddress,
          value: amount,
          chainId,
        });
      } else {
        hash = await writeContractAsync({
          account,
          address: tokenAddress,
          abi: getErc20Abi(chainId, tokenAddress),
          functionName: 'transfer',
          args: [depositAddress, amount],
          chainId,
        });
      }

      const receipt = await publicClient.waitForTransactionReceipt({ hash });
      if (receipt.status === 'reverted') {
        throw new Error('Transaction reverted');
      }
      const t = store.commonStore.t;
      toastWithExplorer(
        'success',
        t(
          'Your tokens have been sent. Please wait for the funds to arrive in the recipient’s wallet.'
        ),
        depositAddress
      );
      googleEvent('cross-chain-swap-success', { value: amountInUsd });
    } catch (err) {
      handleWeb3Error({ err, source: 'crossChain' });
      if (!isRejectedTransaction(err)) {
        googleEvent('cross-chain-swap-fail', { value: amountInUsd });
      }
      setIsSubmitting(false);
      return;
    }

    return {
      txHash: hash,
      depositAddress,
    };
  };

  return {
    handleConnectClick,
    balanceIn,
    swap,
  };
};
