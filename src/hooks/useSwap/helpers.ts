import { toast } from 'react-toastify';
import { TransactionReceipt, decodeEventLog } from 'viem';

import { routerAbi, TOKEN_BY_ADDRESS, NATIVE_TOKENS, WRAPPED_NATIVE_TOKENS } from 'consts';
import { store } from 'store';
import { TokenInfo } from 'types';
import { bn } from 'utils/BigNumber';
import { cutTokenSymbol, googleEvent } from 'utils/helpers';
import { logError } from 'utils/sentry';

const t = store.commonStore.t;

const getSuccessMessage = (
  amountIn: string,
  tokenIn: TokenInfo,
  amountOut: string,
  tokenOut: TokenInfo
) =>
  t('You swapped {{tokenIn}} to {{tokenOut}}', {
    tokenIn: `${bn(amountIn).toView(tokenIn.decimals)} ${cutTokenSymbol(tokenIn.symbol)}`,
    tokenOut: `${bn(amountOut).toView(tokenOut.decimals)} ${cutTokenSymbol(tokenOut.symbol)}`,
  }).toString();

export const parseLogs = (receipt: TransactionReceipt, value: string, chainId: number) => {
  try {
    const lastLog = receipt.logs[receipt.logs.length - 1];
    if (!lastLog) return;
    const decodedLog = decodeEventLog({
      abi: routerAbi,
      data: lastLog.data,
      topics: lastLog.topics,
    });
    const { args } = decodedLog as any;

    let tokenIn = TOKEN_BY_ADDRESS[chainId][args.from.toLowerCase()];
    let tokenOut = TOKEN_BY_ADDRESS[chainId][args.to[0].toLowerCase()];
    if (!tokenIn || !tokenOut) return;
    if (value !== '0') {
      tokenIn = NATIVE_TOKENS[chainId];
    }
    if (tokenOut === WRAPPED_NATIVE_TOKENS[chainId]) {
      tokenOut = NATIVE_TOKENS[chainId];
    }
    const amountIn = args.amountIn.toString();
    const amountOut = args.amountOut[0].toString();

    return getSuccessMessage(amountIn, tokenIn, amountOut, tokenOut);
  } catch (err) {
    return '';
  }
};

export const notifyGoogle = (status: 'success' | 'fail') => {
  const { chain } = store.web3Store;
  const { wowmaxResult, tokenOut, outputInDollars } = store.swapStore;
  if (!wowmaxResult.data || !tokenOut) return;

  const event = status === 'success' ? 'swap_succeed' : 'swap_failed';
  googleEvent(event, {
    value: outputInDollars,
    chain_name: chain.name,
    chain_id: chain.id,
  });
};

const STOP_ERRORS = [
  'ERC20: insufficient allowance',
  'BEP20: transfer amount exceeds allowance',
  'Allowance amount exceeds balance',
  'WOWMAX: Insufficient output amount',
  'Execution reverted with reason: K',
];

export const stopSwapByGasError = (err: any) => {
  if (STOP_ERRORS.some((text) => err.shortMessage?.includes(text))) {
    toast.error(err.shortMessage);

    if (
      err.shortMessage?.includes('Execution reverted with reason: K') ||
      err.shortMessage?.includes('WOWMAX: Insufficient output amount')
    ) {
      notifyGoogle('fail');

      logError({
        message: `Swap reverted: ${err.shortMessage}`,
        tag: 'swap reverted',
      });
    }
    return true;
  }
  return false;
};
