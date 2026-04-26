import { Address } from 'viem';

export type WhitelistMetrics = {
  max_single_win_share: number;
  short_hold_share: number;
  short_crypto_share: number;
  top3_category_share: number;
  max_drawdown_30d_pct: number;
};

export type WhitelistTrader = {
  rank: number;
  trader: Address;
  profile_name: string;
  pnl_usdc: number;
  pnl_usdc_30d: number;
  cost_usdc_total: number;
  avg_bet_usdc: number;
  closed_positions: number;
  win_rate_pct: number;
  roi_pct: number;
  roi_pct_7d: number;
  roi_pct_30d: number;
  taker_pnl_ratio: number | null;
  top_category: string | null;
  age_days: number;
  metrics: WhitelistMetrics;
};

export type WhitelistResponse = {
  total: number;
  updated_at: string | null;
  returned: number;
  sort: 'pnl' | 'roi';
  category_filter: string | null;
  traders: WhitelistTrader[];
};

export type WhitelistCategory = {
  category: string;
  count: number;
};

export type WhitelistStatsResponse = {
  total: number;
  updated_at: string | null;
  pnl_total_usdc: number;
  avg_roi_pct: number;
  avg_winrate_pct: number;
  categories: WhitelistCategory[];
};

export type WhitelistSort = 'pnl' | 'roi';
