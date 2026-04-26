import { Address, Hash } from 'viem';

import { TraderStore } from 'store/trader/TraderStore';
import { TradersStore } from 'store/traders/TradersStore';
import { Period, TokenInfo } from 'types';

export type Asset = {
  address: Address;
  symbol: string;
  price: number;
  quantity: number;
  value: number;
};

export type Trade = {
  address: Address;
  symbol: string;
  logoUrl?: string;
  price: number;
  quantity: number;
  value: number;
  profit_loss: number | null;
  time: string;
  transaction: Hash;
  type: 'buy' | 'sell';
};

type Position = {
  address: string;
  symbol: string;
  decimals: number;
  logoUrl: string;
  profit_loss: number;
  time: string;
};

type TraderData = {
  balance: number | null;
  profit_loss: number | null;
  profit_loss_rnk: number;
  roi: number;
  roi_rnk: number;
  swaps: number;
  winrate: number | null;
  last_swap: string;
  trade_days: number;
  volume: number;
  cost_usd?: number;
  positions: Position[];
  f_roi?: number | null;
  f_winrate?: number | null;
  best_position?: number | null;
  stars_24h?: number;
};

type ChartResponse = [number, string][];

export type ChartsResponse = {
  profit_loss_chart: ChartResponse;
  roi_chart: ChartResponse;
  f_roi_chart: ChartResponse;
  period: string;
};

type PatternsData = {
  snipes_after?: number | null;
  holds_for?: number | null;
  dumps_asap?: number | null;
  avg_hold?: number | null;
  avg_entry?: number | null;
};

type PeriodMetrics = {
  profit_loss: number | null;
  roi: number | null;
  swaps: number;
  winrate: number | null;
  volume: number;
  profit_loss_chart: ChartResponse;
  roi_chart: ChartResponse;
  patterns?: PatternsData | null;
  followers_count?: number | null;
  followers_pnl?: number | null;
  followers_roi?: number | null;
  followers_winrate?: number | null;
};

type PeriodKey = `period_${'24h' | '30d' | '90d' | '6m' | '1y'}`;

export type TraderResponse = {
  address: Address;
  chainId: string;
  profile_name?: string;
  profile_image?: string;
  data: {
    balance: number | null;
    last_swap: string | null;
    trade_days: number;
    period_24h: PeriodMetrics;
    period_30d: PeriodMetrics;
    period_90d: PeriodMetrics;
    period_6m: PeriodMetrics;
    period_1y: PeriodMetrics;
    positions: Position[];
    warnings: string[];
    taker_ratio?: number | null;
  };
  followersData: {
    followers: number | null;
    pnl: number | null;
    roi: number | null;
    aum: number | null;
    winrate?: number | null;
  };
  tracking: number;
};

export type TradersResponse = {
  values: {
    chainId: string;
    profile_name?: string;
    profile_image?: string;
    address: Address;
    data: TraderData;
    followersData: {
      followers: number | null;
      roi: number | null;
      winrate?: number | null;
    };
  }[];
  page: number;
  pageSize: number;
  pagesCount: number;
  tracking: number;
  selected: number;
  stats?: {
    positive_pct: number;
    positive_pnl: number;
    negative_pct: number;
    negative_pnl: number;
  };
};

export type Trader = NonNullable<TradersStore['traders']>[number];

export type TraderFull = NonNullable<TraderStore['trader']>;

// 3 sort options: Profit (f_roi), Earners (profit_loss), Hot (stars_24h)
export type SortField = 'f_roi' | 'profit_loss' | 'stars_24h';

export type SortDirection = 'asc' | 'desc';

// 5 filters: trades, winrate, taker, holds, dumps
export type FilterField = 'trades' | 'winrate' | 'taker' | 'avg_hold' | 'avg_entry';

// Filter config for single-value sliders
export type FilterConfig = {
  type: 'min' | 'max';
  steps: number[];
  label: string;
  hint?: string; // i18n key for tooltip
  formatLabel: (value: number) => string;
};

// Single value filter (not min-max range)
export type Filter = number;

export type Filters = Record<FilterField, Filter>;

export type FiltersByPeriods = Record<Period, Filters>;

export type FiltersMap = Record<number, FiltersByPeriods>;

export type DepositResponse = {
  chainId: number;
  tokenIn: Address;
  amountIn: string;
  amountOutMinUSD: number;
  leader: Address;
  follower: Address;
  slippage: number;
  contract: Address;
  data: `0x${string}`;
};

export type DepositToken = {
  address: Address;
  amount: number;
};

export type DepositTokensResponse = DepositToken[];

export type WithdrawResponse = {
  chainId: number;
  tokenIn: Address;
  amountIn: string;
  amountOutMinUSD: number;
  leader: Address;
  requestId: string;
  follower: Address;
  slippage: number;
  contract: Address;
  data: `0x${string}`;
};

export type Contract = {
  id: number;
  vaultAddress: Address;
  fundsManagerAddress: Address;
  feeDistributorAddress: Address;
};

export type PriceResponse = {
  address: Address;
  decimals: number;
  symbol: string;
  price: number;
};

export type CTToken = PriceResponse & {
  tokenInfo: TokenInfo | null;
};

export type TradesResponse = {
  page: number;
  page_size: number;
  pages_count: number;
  total: number;
  values: Trade[];
};

export type Follower = {
  wallet: Address;
  invested: number;
  pnl: number;
  roi: number;
  copy_days: number;
};

export type FollowersResponse = {
  chainId: number;
  address: Address;
  data: Follower[];
};

type Level = {
  users: number;
  fees: number;
  level: number;
};

export type ReferralLink = {
  uid: string;
  title: string | 'Untitled';
  levels: Level[];
  income: number;
  created_at: string;
};

export type Withdrawal = {
  date: string;
  hash: Hash;
  amount: number;
};

export type ReferralResponse = {
  earn: {
    '24h': number;
    '7d': number;
    '30d': number;
    all: number;
    withdrawals: number;
    available: number;
    cashback: number;
  };
  links: ReferralLink[];
};

export type TxStatus = 'idle' | 'pending' | 'processing' | 'success' | 'error';

export interface TxModalState {
  isOpen: boolean;
  action: 'follow' | 'unfollow' | 'pause' | 'resume' | null;
  status: TxStatus;
  txHash: string | null;
  error: string | null;
  affectedWallets: string[];
}

// Stars API types
export type StarResponse = {
  success: boolean;
  action: 'added' | 'removed';
};

export type UserStarsResponse = {
  stars: { trader: string; created_at: string }[];
  total: number;
};
