import 'utils/dayjs';
import { sdk } from '@farcaster/miniapp-sdk';
import { RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { observer } from 'mobx-react-lite';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { ThemeProvider } from 'styled-components';
import { isAddress } from 'viem';
import { WagmiProvider, useAccount } from 'wagmi';

import { GoogleTag, Notifications } from 'components';
import { IS_TELEGRAM_APP, LOCAL_STORAGE_KEYS, isProduction } from 'consts';
import { useCheckInternet, useCopyTradingUrlPath, useSwapUrlPath } from 'hooks';
import { store } from 'store';
import { ReferralStore } from 'store/referral/ReferralStore';
import { GlobalStyles } from 'styles/global';
import { getRainbowTheme } from 'styles/libs/rainbowTheme';
import { theme } from 'styles/theme';
import { Page, WalletId } from 'types';
import { TelegramIntegration } from 'utils/telegram/TelegramIntegration';

import { WALLETS_IDS } from './connectors';
import { CrossChainProviders } from './crossChain/CrossChainProviders';
import { web3Config } from './web3Config';

const queryClient = new QueryClient();

type Props = {
  children: React.ReactNode;
};

const SyncWeb3WithStore = () => {
  const { syncWeb3Data } = store.web3Store;
  const { address: account, chainId } = useAccount();

  useEffect(() => {
    let walletId = localStorage.getItem('rk-latest-id') as WalletId | undefined;
    walletId = account && WALLETS_IDS.includes(walletId as WalletId) ? walletId : undefined;

    console.log(`syncWeb3Data, account ${account}, wallet ${walletId}, wallet chainId ${chainId}`);

    syncWeb3Data({ account, walletId });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account]);

  return null;
};

const getPage = (asPath: string): Page => {
  const path = asPath.split('/');
  if (!path[1]) {
    return 'swap';
  } else if (path[1] === 'swap') {
    return 'swap';
  } else if (path[1] === 'statistics') {
    return 'statistics';
  } else if (path[1] === 'copy-trading') {
    if (!Number.isNaN(+path[2]) && isAddress(path[3])) {
      return 'trader';
    }
    return 'copy-trading';
  } else if (path[1] === 'portfolio') {
    return 'portfolio';
  } else if (path[1] === 'cashback') {
    return 'copy-trading';
  } else if (path[1] === 'whitelist') {
    return 'whitelist';
  } else if (path[1] === 'referral') {
    return 'referral';
  } else if (path[1] === 'ct' && path[2] === 'statistics') {
    return 'ct-statistics';
  } else {
    return 'unknown';
  }
};

export const App = observer(({ children }: Props) => {
  const { chainId: web3ChainId } = store.web3Store;
  const { chainId: ctChainId, isCopyTradingPage } = store.copyTradingStore;
  const { setPage, setAppMounted, themeMode, setThemeMode, lang, isNoInternet } = store.commonStore;
  const { tokenInAddress, tokenOutAddress } = store.swapStore;
  const { referrerId, setReferrer } = store.referralStore;

  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => regs.forEach((r) => r.unregister()));
    }
  }, []);

  useCheckInternet();
  const { isReady, asPath } = useRouter();

  // sync URL and store data
  useSwapUrlPath({ chainId: web3ChainId, tokenInAddress, tokenOutAddress });
  useCopyTradingUrlPath({ chainId: ctChainId });

  useEffect(() => {
    const localStorageTheme = window.localStorage.getItem(LOCAL_STORAGE_KEYS.THEME_MODE);
    if (localStorageTheme === 'light' || localStorageTheme === 'dark') {
      setThemeMode(localStorageTheme);
    }
  }, [setThemeMode]);

  useEffect(() => {
    if (!isReady) return;
    const page = getPage(asPath);
    setPage(page);
    setAppMounted();

    if (referrerId) return;
    const path = asPath.split('/');
    if (path[1] === 'cashback' && ReferralStore.isValidReferrer(path[2])) {
      setReferrer(path[2]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReady, asPath]);

  useEffect(() => {
    sdk.actions.ready();
  }, []);

  return (
    <ThemeProvider theme={theme[themeMode]}>
      <GlobalStyles />
      {isProduction && <GoogleTag />}
      {IS_TELEGRAM_APP && <TelegramIntegration />}
      <WagmiProvider config={web3Config}>
        <QueryClientProvider client={queryClient}>
          <CrossChainProviders>
            <RainbowKitProvider
              initialChain={isCopyTradingPage ? ctChainId : web3ChainId}
              modalSize="compact"
              locale={lang}
              theme={getRainbowTheme(themeMode)}
            >
              <SyncWeb3WithStore />
              <Notifications hidden={isNoInternet || isCopyTradingPage} />
              {children}
            </RainbowKitProvider>
          </CrossChainProviders>
        </QueryClientProvider>
      </WagmiProvider>
    </ThemeProvider>
  );
});
