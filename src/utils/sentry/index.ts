import * as Sentry from '@sentry/nextjs';

import { CHAIN_BY_ID } from 'consts';
import { store } from 'store';
import { cutTokenSymbol } from 'utils/helpers';

type Params = {
  message: string;
  tag: string;
  error?: any;
  data?: any;
};

export const logError = (params: Params) => {
  const { message, tag, error, data } = params;
  const { account, walletId } = store.web3;
  const { page } = store.commonStore;
  const { isCopyTradingPage } = store.copyTradingStore;
  const { isCrossChain } = store.swapStore;

  let contextData: any = {
    account,
    wallet: walletId,
    page,
  };

  let tags: any = {
    source: tag,
    account,
    wallet: walletId,
    page,
  };

  if (page === 'swap' && !isCrossChain) {
    const { chain } = store.web3;
    const { tokenIn, tokenOut, value, settings, outputInDollars } = store.swapStore;

    contextData = {
      ...contextData,
      chainId: chain.id,
      chainName: chain.name,
      tokenInSymbol: cutTokenSymbol(tokenIn?.symbol),
      tokenInAddress: tokenIn?.address,
      tokenOutSymbol: cutTokenSymbol(tokenOut?.symbol),
      tokenOutAddress: tokenOut?.address,
      value,
      slippage: settings.slippage,
      outputInDollars,
    };

    tags = {
      ...tags,
      chainId: chain.id,
      chainName: chain.name,
      tokenInSymbol: cutTokenSymbol(tokenIn?.symbol),
      tokenInAddress: tokenIn?.address,
      tokenOutSymbol: cutTokenSymbol(tokenOut?.symbol),
      tokenOutAddress: tokenOut?.address,
    };
  }

  if (page === 'swap' && isCrossChain) {
    const { account, chainIn, chainOut, assetIn, assetOut, value, quote } = store.crossChainStore;

    contextData = {
      ...contextData,
      crossChainAccount: account,
      chainIn,
      chainOut,
      assetIn: assetIn?.symbol,
      assetOut: assetOut?.symbol,
      value,
      depositAddress: quote?.depositAddress,
    };

    tags = {
      ...tags,
      crossChainAccount: account,
    };
  }

  if (isCopyTradingPage) {
    const { chainId } = store.copyTradingStore;
    const { traderAddress } = store.traderStore;

    contextData = {
      ...contextData,
      chainId,
      chainName: CHAIN_BY_ID[chainId].name,
      trader: traderAddress,
    };

    tags = {
      ...tags,
      chainId: chainId,
      chainName: CHAIN_BY_ID[chainId].name,
      trader: traderAddress,
      requestId: data?.requestId,
    };
  }

  console.log('log error', message, contextData);

  Sentry.captureMessage(message, {
    level: 'error',
    tags,
    contexts: {
      error: error || null,
      data: data || null,
      contextData,
    },
  });
};
