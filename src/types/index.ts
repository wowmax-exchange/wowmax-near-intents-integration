import { Address } from 'viem';

export type ChainName =
  | 'ethereum'
  | 'bsc'
  | 'cronos'
  | 'base'
  | 'linea'
  | 'scroll'
  | 'manta'
  | 'blast'
  | 'metis'
  | 'xLayer'
  | 'arbitrum'
  | 'zetachain'
  | 'polygon'
  | 'soneium'
  | 'devnet'
  | 'unit0'
  | 'hyper'
  | 'zeroG';

export type TokenInfo = {
  address: Address;
  symbol: string;
  name: string;
  decimals: number;
  chainId: number;
  logoURI?: string;
  logoSymbol?: string;
  tags?: ('native' | 'wrappedNative' | 'hasLogo' | 'hidden' | 'custom')[];
};

export type RawTokenInfo = Omit<TokenInfo, 'address' | 'tags'> & {
  address: string;
  tags?: string[];
};

// NOTE: should be the same as rainbowKit wallet id
export type WalletId =
  | 'injected'
  | 'metaMask'
  | 'walletConnect'
  | 'burrito'
  | 'bitget'
  | 'okx'
  | 'gate'
  | 'coinbase'
  | 'baseAccount'
  | 'binance';

export type RequestState<T> = {
  data: T | null;
  isLoading: boolean;
  isError: boolean;
};

export type Page =
  | 'swap'
  | 'statistics'
  | 'copy-trading'
  | 'trader'
  | 'portfolio'
  | 'referral'
  | 'ct-statistics'
  | 'whitelist'
  | 'unknown';

export type MessageType = 'success' | 'info' | 'warning' | 'danger';

export type Period = 'day' | 'month' | 'quarter' | 'half_year' | 'year';

export type PeriodView = {
  id: Period;
  value: number;
  caption: '24h' | '30d' | '90d' | '6m' | '1y';
  longCaption: string;
};

export type Lang = 'en' | 'ko';
