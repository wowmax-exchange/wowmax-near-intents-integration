export const hints = {
  profit_loss: {
    title: 'PnL (Profit & Loss)',
    text: "The wallet's total realized gains or losses across all trades — updated live with each block.",
  },
  roi: {
    title: 'ROI (Return on Investment)',
    text: "How much the wallet's portfolio has grown, percentage-wise — a clear view of trading efficiency.",
  },
  winrate: {
    title: 'WinRate',
    text: 'The percentage of closed trades with positive PnL, calculated as the ratio of profitable trades to total trades.',
  },
  swaps: {
    title: 'Positions',
    text: 'Number of closed positions in the selected period — shows how actively the trader participates in markets.',
  },
  balance: {
    title: 'Net Worth',
    text: "The current value of the wallet's portfolio — a snapshot of their holdings in real time.",
  },
  trade_days: {
    title: 'Trade Days',
    text: "Days since the wallet's first trade — shows how long it has been trading.",
  },
  volume: {
    title: 'Volume',
    text: "The total value the wallet traded — reveals how big the wallet's total trades are.",
  },
  aum: {
    title: 'AUM (Assets Under Management)',
    text: 'The total value being copied by followers — a measure of community trust and scale.',
  },
  fPerformance: {
    title: "Followers' Performance",
    text: 'Metrics showing average profitability of up to 10 traders who bought the same token after the leader opened and before the leader closed. Their sell timing may differ.',
  },
  fRoi: {
    title: "F.ROI (Followers' Return on Investment)",
    text: 'PnL ÷ Cost for up to 10 followers per trade. Followers bought after the leader opened and before the leader closed. Their sell timing may differ.',
  },
  fPnl: {
    title: 'PnL (Profit & Loss)',
    text: 'The sum of realized gains and losses of follow-up trades made by top-10 followers — updated live with each block.',
  },
  fWinrate: {
    title: 'WinRate',
    text: 'Percentage of follower trades with positive PnL. Calculated from up to 10 followers per trade who bought after the leader opened and before the leader closed. Their sell timing may differ.',
  },
  taker_ratio: {
    title: 'Taker',
    text: 'Percentage of positions where the trader was a taker (market order) — higher means active trader, lower means market maker.',
  },
  avg_hold: {
    title: 'Avg Hold',
    text: 'Average time the trader holds positions before closing — indicates trading style (scalper vs long-term holder).',
  },
  avg_entry: {
    title: 'Avg Entry',
    text: 'Average entry price on winning positions — lower price means better timing and conviction.',
  },
  // Filter hints
  filter_hint_trades: {
    title: 'Min. Trades',
    text: 'Set it for 24H, 7D, 30D separately – filters out infrequent traders.',
  },
  filter_hint_winrate: {
    title: 'Min. Wins',
    text: '% of profitable trades – filters out lucky one-timers.',
  },
  filter_hint_taker: {
    title: 'Min. Taker',
    text: 'Min. percentage of taker positions — filters out market makers whose spread strategies cannot be copied',
  },
  filter_hint_hold: {
    title: 'Min. Hold',
    text: 'Min. time of holding tokens – filters out quick flippers',
  },
  filter_hint_dumps: {
    title: 'Max. Dumps',
    text: 'Max % of trades sold on the first copy-traders – filters out aggressive dumpers',
  },
} as const;
