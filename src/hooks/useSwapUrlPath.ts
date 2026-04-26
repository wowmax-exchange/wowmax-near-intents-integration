/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { Address } from 'viem';

import {
  ALL_TOKENS,
  LOCAL_STORAGE_KEYS,
  SUPPORTED_CHAINS,
  WETH_SUPPORTED_CHAINS,
  WRAPPED_NATIVE_TOKENS,
} from 'consts';
import { store } from 'store';
import { isValidSwapToken } from 'utils/helpers';

const getPath = (
  chainId: number,
  tokenIn: string | null | undefined,
  tokenOut: string | null | undefined
) => {
  if (!chainId) return '/swap';
  if (!tokenIn || !tokenOut) return `/swap/${chainId}`;
  return `/swap/${chainId}/${tokenIn.toLowerCase()}/${tokenOut.toLowerCase()}`;
};

const validateData = (chainId: number, tokenIn: string | null, tokenOut: string | null) => {
  if (!SUPPORTED_CHAINS.includes(chainId)) return false;
  if (!tokenIn && !tokenOut) return true;
  if (!tokenIn || !tokenOut || tokenIn === tokenOut) return false;

  const swapTokens: string[] = ALL_TOKENS[chainId].filter(isValidSwapToken).map((t) => t.address);
  if (!swapTokens.includes(tokenIn)) return false;
  if (!swapTokens.includes(tokenOut)) return false;

  if (
    tokenOut === WRAPPED_NATIVE_TOKENS[chainId].address &&
    !WETH_SUPPORTED_CHAINS.includes(chainId)
  ) {
    return false;
  }
  return true;
};

type Props = {
  chainId: number;
  tokenInAddress: Address | null;
  tokenOutAddress: Address | null;
};

export const useSwapUrlPath = (props: Props) => {
  const { chainId, tokenInAddress, tokenOutAddress } = props;
  const router = useRouter();
  const { query, isReady, asPath } = router;

  const { selectToken } = store.swapStore;
  const { setChainId } = store.web3Store;
  const [isFirstSyncByUrlDone, setFirstSyncByUrlDone] = useState(false);

  const pathByStore = getPath(chainId, tokenInAddress, tokenOutAddress);
  const isPathSynced = asPath.toLowerCase() === pathByStore;

  const pathParts = asPath.split('/');
  const isSwapPath = !pathParts[1] || pathParts[1] === 'swap';

  const setValidData = (
    chainId: number,
    tokenInAddress: Address | null,
    tokenOutAddress: Address | null
  ) => {
    // to Store
    setChainId(chainId);
    if (tokenInAddress) selectToken('in', tokenInAddress);
    if (tokenOutAddress) selectToken('out', tokenOutAddress);

    // to URL and LocalStorage
    if (!isSwapPath) return;
    const path = getPath(chainId, tokenInAddress, tokenOutAddress);
    router.push(path + window.location.search);
    localStorage.setItem(LOCAL_STORAGE_KEYS.LAST_PATH, path);
  };

  useEffect(() => {
    if (!isReady) return;

    // if (isPathSynced) {
    //   setFirstSyncByUrlDone(true);
    //   return;
    // }

    let chainId: number;
    let tokenInAddress: string;
    let tokenOutAddress: string;

    let isUrlDataValid = false;
    let isStorageDataValid = false;

    if (isSwapPath) {
      chainId = Number(query.chainId);
      tokenInAddress = String(query.tokenInAddress || '').toLowerCase();
      tokenOutAddress = String(query.tokenOutAddress || '').toLowerCase();

      isUrlDataValid = validateData(chainId, tokenInAddress, tokenOutAddress);
    }

    if (!isUrlDataValid && !isFirstSyncByUrlDone) {
      // "/swap/56/address/address" -> [, , chainId, tokenInAddress, tokenOutAddress]
      const lastPath = localStorage.getItem(LOCAL_STORAGE_KEYS.LAST_PATH)?.split('/') || [];
      chainId = Number(lastPath[2]);
      tokenInAddress = lastPath[3]?.toLowerCase() || '';
      tokenOutAddress = lastPath[4]?.toLowerCase() || '';

      isStorageDataValid = validateData(chainId, tokenInAddress, tokenOutAddress);
    }

    if (isUrlDataValid || isStorageDataValid) {
      console.log(`sync swap by ${isUrlDataValid ? 'URL' : 'LocalStorage'}`, chainId!);
      setValidData(
        chainId!,
        (tokenInAddress! as Address) || null,
        (tokenOutAddress! as Address) || null
      );
    } else if (isSwapPath) {
      router.push(pathByStore + window.location.search);
      localStorage.removeItem(LOCAL_STORAGE_KEYS.LAST_PATH);
    }

    setFirstSyncByUrlDone(true);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReady, asPath]);

  useEffect(() => {
    if (!isSwapPath) return;
    if (!isReady || isPathSynced || !isFirstSyncByUrlDone) return;

    console.log(`sync swap by Store`, chainId);
    setValidData(chainId, tokenInAddress, tokenOutAddress);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chainId, tokenInAddress, tokenOutAddress]);
};
