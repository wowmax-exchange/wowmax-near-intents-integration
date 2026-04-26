import { useAccount } from '@gobob/sats-wagmi';
import axios from 'axios';
import { toast } from 'react-toastify';
import { zeroAddress } from 'viem';

import { store } from 'store';
import { DataByChainType, MutatedQuoteResponse, SwapResponse } from 'types/crossChain';
import { googleEvent, wait } from 'utils/helpers';
import { toastWithExplorer } from 'utils/helpers/crossChain';
import { handleWeb3Error, isRejectedTransaction } from 'utils/helpers/handleError';

import { useBitcoinBalances } from './useBitcoinBalances';

const EXPIRED_ERROR = new Error('Transaction confirmation timeout');

export const useBitcoin = (): DataByChainType => {
  const { account, balances, openWallets } = store.bitcoinStore;
  const { assetIn, tokens, isSubmitting, setIsSubmitting } = store.crossChainStore;
  const { connector } = useAccount();
  const isBitcoin = assetIn?.blockchain === 'btc';

  useBitcoinBalances({
    refetchIntervalSec: 60,
    enabled: isBitcoin && !isSubmitting,
  });

  const waitForConfirmation = async (txId: string) => {
    const timeoutMs = 20 * 60 * 1000; // 20 min
    const start = Date.now();
    await wait(30_000);

    while (Date.now() - start < timeoutMs) {
      try {
        const response = await axios.get(`https://mempool.space/api/tx/${txId}`);
        console.log('bitcoin waitForConfirmation', response);
        if (response.data?.status?.confirmed) {
          return response.data;
        }
      } catch (err) {
        console.log('waitForConfirmation err', err);
      }
      await wait(20_000);
    }
    throw EXPIRED_ERROR;
  };

  const swap = async (quoteResponse: MutatedQuoteResponse): Promise<SwapResponse | void> => {
    const t = store.commonStore.t;
    if (!account || !connector) return;

    const { quoteRequest, quote } = quoteResponse;
    const { originAsset } = quoteRequest;

    const asset = tokens?.find((t) => t.assetId === originAsset);
    const { depositAddress, amountIn, amountInUsd } = quote;
    if (!asset || !asset.isNative || !depositAddress) return;

    try {
      setIsSubmitting(true);
      const txId = await connector.sendToAddress(depositAddress, +amountIn);
      console.log('bitcoin txId', txId);
      toastWithExplorer('info', '', depositAddress, { autoClose: false });

      await waitForConfirmation(txId);
      toastWithExplorer(
        'success',
        t(
          'Your tokens have been sent. Please wait for the funds to arrive in the recipient’s wallet.'
        ),
        depositAddress
      );
      googleEvent('cross-chain-swap-success', { value: amountInUsd });
      googleEvent('cross-chain-bitcoin-swap-success', { value: amountInUsd });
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
        googleEvent('cross-chain-bitcoin-swap-fail', { value: amountInUsd });
      }
      setIsSubmitting(false);
      return;
    }

    return;
  };

  return {
    handleConnectClick: openWallets,
    balanceIn: balances[zeroAddress] || '0',
    swap,
  };
};
