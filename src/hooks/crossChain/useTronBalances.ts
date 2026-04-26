import { useEffect, useRef } from 'react';
import { zeroAddress } from 'viem';

import trc20Abi from 'consts/abi/trc20.json';
import { store } from 'store';
import { getTronWeb } from 'utils/helpers';

type Props = {
  tokens: string[] | null | undefined;
  refetchIntervalSec?: number;
  enabled?: boolean;
};

export const useTronBalances = (props: Props) => {
  const { tokens, refetchIntervalSec } = props;
  const { account, addBalances } = store.tronStore;
  const timerIdRef = useRef<NodeJS.Timer | undefined>();

  const refetchInterval = refetchIntervalSec && refetchIntervalSec * 1000;
  const enabled = props.enabled !== false && !!account && !!tokens?.length;

  const fetchNative = async () => {
    const tronWeb = getTronWeb(account);
    if (!account || !tronWeb) return;
    try {
      const balance = await tronWeb.trx.getBalance(account);
      addBalances({ [zeroAddress]: String(balance) });
    } catch (err) {
      console.log('tron native balance error', err);
    }
  };

  const fetchTRC20 = async (tokenAddress: string) => {
    const tronWeb = getTronWeb(account);
    if (!account || !tronWeb) return;
    try {
      const contract = await tronWeb.contract(trc20Abi, tokenAddress);
      const balance = await contract.balanceOf(account).call();
      addBalances({ [tokenAddress]: String(balance) });
    } catch (err) {
      console.log('tron balance error', err);
    }
  };

  useEffect(() => {
    const fetchBalances = async () => {
      clearTimeout(timerIdRef.current);
      if (!enabled || !account || tokens.length === 0) return;

      await Promise.all([
        tokens.includes(zeroAddress) ? fetchNative() : Promise.resolve(),
        ...tokens.filter((t) => t !== zeroAddress).map(fetchTRC20),
      ]);

      if (refetchInterval) {
        timerIdRef.current = setTimeout(fetchBalances, refetchInterval);
      }
    };
    fetchBalances();
    return () => clearTimeout(timerIdRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account, tokens?.join(), enabled, refetchInterval]);
};
