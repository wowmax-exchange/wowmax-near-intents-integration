import { Network, SatsWagmiConfig, useAccount } from '@gobob/sats-wagmi';
import { QueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { store } from 'store';

const queryClient = new QueryClient();

if (typeof window !== 'undefined') {
  localStorage.removeItem('satsWagmiConnector');
}

const SyncWeb3WithStore = () => {
  const { setAccount } = store.bitcoinStore;
  const { address, connector } = useAccount();

  useEffect(() => {
    setAccount(connector && address ? address : null);
  }, [address, connector, setAccount]);

  return null;
};

export const BitcoinProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <SatsWagmiConfig network={Network.mainnet} queryClient={queryClient}>
      <SyncWeb3WithStore />
      {children}
    </SatsWagmiConfig>
  );
};
