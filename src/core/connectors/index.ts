import binanceWallet from '@binance/w3w-rainbow-connector-v2';
import { connectorsForWallets } from '@rainbow-me/rainbowkit';
import {
  injectedWallet,
  metaMaskWallet,
  bitgetWallet,
  okxWallet,
  gateWallet,
  walletConnectWallet,
} from '@rainbow-me/rainbowkit/wallets';
import { metaMask } from 'wagmi/connectors';

import { IS_TELEGRAM_APP, META } from 'consts';
import { WalletId } from 'types';

// import { baseAccountWallet } from './baseAccountWallet';
import { burritoWallet } from './burritoWallet';
// import { coinbaseWallet } from './coinbaseWallet';

type CreateWalletFn = Parameters<typeof connectorsForWallets>[0][number]['wallets'][number];

const wallets: Partial<Record<WalletId, CreateWalletFn>> = {
  injected: injectedWallet,
  metaMask: metaMaskWallet,
  walletConnect: walletConnectWallet,
  // baseAccount: baseAccountWallet,
  burrito: burritoWallet,
  binance: binanceWallet,
  // coinbase: coinbaseWallet,
  bitget: bitgetWallet,
  okx: okxWallet,
  gate: gateWallet,
};

const appUrl = typeof window !== 'undefined' ? window.location.origin : '';

export const wowmaxParams = {
  projectId: '36021a31f8991210dd9064dc0d741101', // walletConnect id
  appName: 'WOWMAX',
  appDescription: META.description,
  appUrl,
  appIcon: `${appUrl}/images/logo.png`,
};

export const metaMaskConnector = metaMask();

export const WALLETS_IDS = Object.keys(wallets);

export const connectors = IS_TELEGRAM_APP
  ? [metaMaskConnector]
  : connectorsForWallets(
      [
        {
          groupName: 'Wallets',
          wallets: Object.values(wallets),
        },
      ],
      wowmaxParams
    );
