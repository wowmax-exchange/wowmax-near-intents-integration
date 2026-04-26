import { CHAINS } from 'consts';
import { Page, Period, PeriodView, TokenInfo } from 'types';
// INFO: when add new chain, add in components/Avatar

const _CT_CHAIN = +(process.env.NEXT_PUBLIC_COPY_TRADING_CHAIN_ID || CHAINS.bsc.id);

export const CT_CHAINS = [_CT_CHAIN];

export const DEFAULT_CT_CHAIN_ID = _CT_CHAIN;

export const CT_CHAIN_ID = CHAINS.polygon.id;

export const CT_TOKEN: TokenInfo = {
  address: '0x2791bca1f2de4661ed88a30c99a7a9449aa84174',
  symbol: 'USDC.e',
  name: 'USD Coin',
  decimals: 6,
  chainId: 137,
} as TokenInfo;

export const CT_API_URL =
  process.env.NEXT_PUBLIC_CT_API_URL || 'https://sniper-api.wowmax.exchange';

export const MEME_API_URL = 'https://trading.wowmax.exchange/four-meme';

export const CT_STABLES = {
  [CHAINS.ethereum.id]: '0xdac17f958d2ee523a2206206994597c13d831ec7', // USDT
  [CHAINS.base.id]: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913', // USDC
  [CHAINS.bsc.id]: '0x55d398326f99059ff775485246999027b3197955', // USDT
  [CHAINS.polygon.id]: '0x3c499c542cef5e3811e1192ce70d8cc03d5c3359', // USDC
} as const;

export const CT_PAGES: Page[] = [
  'copy-trading',
  'portfolio',
  'trader',
  'referral',
  'ct-statistics',
  'whitelist',
];

export const DEFAULT_MIN_DEPOSIT = 50;

export const MIN_DEPOSIT = {
  [CHAINS.ethereum.id]: 5_000,
};

export const periods: PeriodView[] = [
  {
    value: 1,
    id: 'day',
    caption: '24h',
    longCaption: '24 hours',
  },
  {
    value: 30,
    id: 'month',
    caption: '30d',
    longCaption: '30 days',
  },
  {
    value: 90,
    id: 'quarter',
    caption: '90d',
    longCaption: '90 days',
  },
  {
    value: 180,
    id: 'half_year',
    caption: '6m',
    longCaption: '6 months',
  },
  {
    value: 365,
    id: 'year',
    caption: '1y',
    longCaption: '1 year',
  },
] as const;

export const periodsMap = {} as Record<Period, PeriodView>;
periods.forEach((p) => (periodsMap[p.id] = p));

export const PERIODS = periods.map((p) => p.id);

export const GECKO_ID = {
  [CHAINS.bsc.id]: 'bsc',
  [CHAINS.polygon.id]: 'polygon-pos',
};

export const DEFAULT_CAP = 0.005;
