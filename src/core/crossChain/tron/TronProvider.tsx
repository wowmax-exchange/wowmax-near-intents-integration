import { WalletError } from '@tronweb3/tronwallet-abstract-adapter';
import { useWallet, WalletProvider } from '@tronweb3/tronwallet-adapter-react-hooks';
import { useEffect } from 'react';
import { isAndroid, isIOS } from 'react-device-detect';

import { wowmaxParams } from 'core/connectors';
import { store } from 'store';

import { SUPPORTED_ADAPTERS } from './adapters';

const platform = isIOS ? 'ios' : isAndroid ? 'android' : 'desktop';

const params = {
  dappIcon: wowmaxParams.appIcon,
  dappName: wowmaxParams.appName,
};

const adapters =
  typeof window === 'undefined'
    ? undefined
    : SUPPORTED_ADAPTERS[platform].map((Adapter) => new Adapter(params));

const onError = (err: WalletError) => {
  console.log('WalletError:', err.message || err.name);
};

const SyncWeb3WithStore = () => {
  const { setAccount } = store.tronStore;
  const { address: account, connected } = useWallet();

  useEffect(() => {
    setAccount(connected ? account : null);
  }, [account, connected, setAccount]);

  return null;
};

export const TronProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <WalletProvider
      adapters={adapters}
      onError={onError}
      autoConnect={false}
      disableAutoConnectOnLoad
    >
      <SyncWeb3WithStore />
      {children}
    </WalletProvider>
  );
};
