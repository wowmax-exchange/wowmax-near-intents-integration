/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { Address, isAddress } from 'viem';

import { LOCAL_STORAGE_KEYS } from 'consts';
import { CT_CHAINS } from 'consts/copyTrading';
import { store } from 'store';

const getPath = (chainId: number, traderAddress: string | null | undefined) => {
  if (!chainId) return '/copy-trading';
  if (!traderAddress) return `/copy-trading/${chainId}`;
  return `/copy-trading/${chainId}/${traderAddress.toLowerCase()}`;
};

const validateData = (chainId: number, traderAddress?: string | null) => {
  if (!chainId || !CT_CHAINS.includes(chainId)) return false;
  if (traderAddress && !isAddress(traderAddress)) return false;
  return true;
};

type Props = {
  chainId: number;
};

export const useCopyTradingUrlPath = (props: Props) => {
  const { chainId } = props;
  const router = useRouter();
  const { query, isReady, asPath } = router;

  const { setChainId } = store.copyTradingStore;
  const { setTraderAddress } = store.traderStore;
  const [isFirstSyncByUrlDone, setFirstSyncByUrlDone] = useState(false);

  const pathParts = asPath.split('/');
  const isCTPath = ['copy-trading', 'portfolio', 'referral'].includes(pathParts[1]);
  const shouldSyncUrl = pathParts[1] === 'copy-trading'; // other pages sync only chainId by localStorage

  const setValidData = (chainId: number, traderAddress: Address | null) => {
    // to Store
    setChainId(chainId);
    setTraderAddress(traderAddress);

    // to URL and LocalStorage
    if (shouldSyncUrl) {
      const path = getPath(chainId, traderAddress);
      router.push(path + window.location.search);
    }
    localStorage.setItem(LOCAL_STORAGE_KEYS.CT_CHAIN_ID, chainId.toString());
  };

  useEffect(() => {
    if (!isReady || !isCTPath) return;

    let chainId: number;
    let traderAddress: string;

    let isUrlDataValid = false;
    let isStorageDataValid = false;

    if (shouldSyncUrl) {
      chainId = Number(query.chainId);
      traderAddress = String(query.traderAddress || '').toLowerCase();

      isUrlDataValid = validateData(chainId, traderAddress);
    }

    if (!isUrlDataValid && !isFirstSyncByUrlDone) {
      chainId = +(localStorage.getItem(LOCAL_STORAGE_KEYS.CT_CHAIN_ID) || '');
      traderAddress = '';
      isStorageDataValid = !!chainId && validateData(chainId);
    }

    if (isUrlDataValid || isStorageDataValid) {
      console.log(`sync ct by ${isUrlDataValid ? 'URL' : 'LocalStorage'}`, chainId!);
      setValidData(chainId! || store.ct.chainId, (traderAddress! as Address) || null);
    }

    setFirstSyncByUrlDone(true);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReady, asPath]);

  useEffect(() => {
    if (!isReady || !isFirstSyncByUrlDone) return;

    const traderAddress =
      store.commonStore.page === 'trader' ? store.traderStore.traderAddress : null;

    console.log(`sync ct by Store`, chainId);
    setValidData(chainId, traderAddress);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chainId]);
};
