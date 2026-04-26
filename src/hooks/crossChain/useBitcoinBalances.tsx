import { useBalance } from '@gobob/sats-wagmi';
import { useEffect } from 'react';
import { zeroAddress } from 'viem';

import { store } from 'store';

type Props = {
  refetchIntervalSec?: number;
  enabled?: boolean;
};

export const useBitcoinBalances = (props: Props) => {
  const { refetchIntervalSec } = props;
  const { addBalances } = store.bitcoinStore;

  const refetchInterval = refetchIntervalSec && refetchIntervalSec * 1000;
  // const enabled = props.enabled !== false && !!account;

  const result = useBalance({ refetchInterval });
  const balance = result.data?.confirmed;

  useEffect(() => {
    addBalances({ [zeroAddress]: balance?.toString() });
  }, [addBalances, balance]);
};
