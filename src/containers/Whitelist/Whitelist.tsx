import { observer } from 'mobx-react-lite';
import { useRouter } from 'next/router';
import { useMemo, useState } from 'react';
import { Address } from 'viem';

import { CartButton, CartModal } from 'containers/Traders/components';
import { DepositModal } from 'containers/CopyTradingModal/DepositModal';
import { store } from 'store';
import { Trader } from 'types/copyTrading';
import { addSeparators, cutAddress, toDollars } from 'utils/helpers';

import { useWhitelist, useWhitelistStats } from './hooks';
import type { WhitelistSort, WhitelistTrader } from './types';
import * as S from './Whitelist.styles';

const formatPct = (v: number, digits = 0) => `${(v * 100).toFixed(digits)}%`;

// Convert a whitelist API row into the shape expected by tradersStore.addToCart
// (see TradersStore.toTrader for the authoritative shape).
const toCartTrader = (w: WhitelistTrader, chainIdNum: number): Trader => {
  const addr = w.trader.toLowerCase() as Address;
  return {
    balance: null,
    profit_loss: Math.round(w.pnl_usdc),
    profit_loss_rnk: 0,
    roi: +(w.roi_pct * 100).toFixed(1),
    roi_rnk: 0,
    swaps: w.closed_positions,
    winrate: +(w.win_rate_pct * 100).toFixed(1),
    last_swap: '',
    trade_days: Math.ceil(w.age_days),
    volume: Math.round(w.cost_usdc_total),
    positions: [],
    chainId: String(chainIdNum),
    address: addr,
    followers: null,
    fRoi: null,
    fWinrate: null,
    isCopying: false,
    isFavorite: false,
    profileName: w.profile_name || '',
    profileImage: '',
  } as unknown as Trader;
};

const formatUpdatedAt = (iso: string | null): string => {
  if (!iso) return '—';
  try {
    const d = new Date(iso);
    const diffMin = Math.max(0, Math.floor((Date.now() - d.getTime()) / 60000));
    if (diffMin < 1) return 'just now';
    if (diffMin < 60) return `${diffMin} min ago`;
    const diffH = Math.floor(diffMin / 60);
    if (diffH < 24) return `${diffH}h ago`;
    return d.toLocaleString();
  } catch {
    return iso;
  }
};

export const Whitelist = observer(() => {
  const router = useRouter();
  const { chainId } = store.copyTradingStore;
  const { addToCart, openCart, cartAddresses } = store.tradersStore;

  const [sort, setSort] = useState<WhitelistSort>('pnl');
  const [category, setCategory] = useState<string | null>(null);

  const { data: stats } = useWhitelistStats();
  const { data, isLoading, isError } = useWhitelist({ sort, category, limit: 200 });

  const traders = data?.traders ?? [];

  const categoryChips = useMemo(() => {
    const fromStats = stats?.categories ?? [];
    return [{ category: null as string | null, count: stats?.total ?? 0, label: 'All' }].concat(
      fromStats.map((c) => ({ category: c.category, count: c.count, label: c.category }))
    );
  }, [stats]);

  const cartSet = useMemo(
    () => new Set(cartAddresses.map((a) => a.toLowerCase())),
    [cartAddresses]
  );
  const remainingToAdd = traders.filter((t) => !cartSet.has(t.trader.toLowerCase())).length;
  const canAddAll = traders.length > 0 && remainingToAdd > 0;

  const onTraderClick = (tr: WhitelistTrader) => {
    router.push(`/copy-trading/${chainId}/${tr.trader}`);
  };

  const handleAddAllToCart = () => {
    if (!canAddAll) return;
    for (const t of traders) {
      addToCart(toCartTrader(t, chainId));
    }
    openCart();
  };

  return (
    <S.Root>
      <S.Header>
        <S.TitleBlock>
          <S.Title>Whitelist — Curated Traders</S.Title>
          <S.Subtitle>
            Polymarket traders that passed 11 quality filters: minimum monthly PnL, winrate ≥ 70%,
            controlled drawdown, no crypto-auction scalping, category focus. Refreshed every hour.
          </S.Subtitle>
        </S.TitleBlock>
        <S.StatsBar>
          <S.Stat>
            <S.StatLabel>Traders</S.StatLabel>
            <S.StatValue>{stats?.total ?? '—'}</S.StatValue>
          </S.Stat>
          <S.Stat>
            <S.StatLabel>Total PnL</S.StatLabel>
            <S.StatValue>{stats ? toDollars(stats.pnl_total_usdc.toFixed(0)) : '—'}</S.StatValue>
          </S.Stat>
          <S.Stat>
            <S.StatLabel>Avg ROI</S.StatLabel>
            <S.StatValue>{stats ? formatPct(stats.avg_roi_pct, 0) : '—'}</S.StatValue>
          </S.Stat>
          <S.Stat>
            <S.StatLabel>Avg Winrate</S.StatLabel>
            <S.StatValue>{stats ? formatPct(stats.avg_winrate_pct, 0) : '—'}</S.StatValue>
          </S.Stat>
          <S.Stat>
            <S.StatLabel>Updated</S.StatLabel>
            <S.UpdatedAt>{formatUpdatedAt(stats?.updated_at ?? null)}</S.UpdatedAt>
          </S.Stat>
        </S.StatsBar>
      </S.Header>

      <S.Controls>
        <S.CategoryRow>
          {categoryChips.map((c) => (
            <S.CategoryChip
              key={c.category ?? 'all'}
              isActive={category === c.category}
              onClick={() => setCategory(c.category)}
            >
              {c.label} ({c.count})
            </S.CategoryChip>
          ))}
        </S.CategoryRow>
        <S.ControlsRight>
          <S.SortToggle>
            <S.SortBtn isActive={sort === 'pnl'} onClick={() => setSort('pnl')}>
              Sort: PnL
            </S.SortBtn>
            <S.SortBtn isActive={sort === 'roi'} onClick={() => setSort('roi')}>
              Sort: ROI
            </S.SortBtn>
          </S.SortToggle>
          <S.AddAllButton onClick={handleAddAllToCart} disabled={!canAddAll}>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="currentColor"
              />
              <path
                d="M20 22C20.5523 22 21 21.5523 21 21C21 20.4477 20.5523 20 20 20C19.4477 20 19 20.4477 19 21C19 21.5523 19.4477 22 20 22Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="currentColor"
              />
              <path
                d="M1 1H5L7.68 14.39C7.77144 14.8504 8.02191 15.264 8.38755 15.5583C8.75318 15.8526 9.2107 16.009 9.68 16H19.4C19.8693 16.009 20.3268 15.8526 20.6925 15.5583C21.0581 15.264 21.3086 14.8504 21.4 14.39L23 6H6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {remainingToAdd > 0 ? `Add all ${remainingToAdd} to cart` : 'All in cart'}
          </S.AddAllButton>
        </S.ControlsRight>
      </S.Controls>

      {isLoading && !data && <S.Skeleton>Loading whitelist…</S.Skeleton>}
      {isError && <S.Message>Failed to load whitelist. Please try again later.</S.Message>}
      {!isLoading && traders.length === 0 && !isError && (
        <S.Message>No traders match the selected category.</S.Message>
      )}

      {traders.length > 0 && (
        <S.TableWrapper>
          <S.Table>
            <thead>
              <tr>
                <S.Th align="center">#</S.Th>
                <S.Th>Trader</S.Th>
                <S.Th align="right">PnL (all)</S.Th>
                <S.Th align="right">PnL 30d</S.Th>
                <S.Th align="right">ROI</S.Th>
                <S.Th align="right">ROI 7d</S.Th>
                <S.Th align="right">Winrate</S.Th>
                <S.Th align="right">Avg Bet</S.Th>
                <S.Th align="right">Positions</S.Th>
                <S.Th align="right">Avg Vol</S.Th>
                <S.Th>Category</S.Th>
                <S.Th align="right">DD 30d</S.Th>
                <S.Th align="right">Age</S.Th>
              </tr>
            </thead>
            <tbody>
              {traders.map((tr) => (
                <S.Tr key={tr.trader} onClick={() => onTraderClick(tr)}>
                  <S.Td align="center">
                    <S.RankBadge>{tr.rank}</S.RankBadge>
                  </S.Td>
                  <S.Td>
                    <S.TraderCell>
                      <S.TraderName>{tr.profile_name || cutAddress(tr.trader, 4)}</S.TraderName>
                      {tr.profile_name && (
                        <S.TraderAddress>{cutAddress(tr.trader, 4)}</S.TraderAddress>
                      )}
                    </S.TraderCell>
                  </S.Td>
                  <S.Td align="right">
                    <S.PnlValue negative={tr.pnl_usdc < 0}>
                      {toDollars(tr.pnl_usdc.toFixed(0))}
                    </S.PnlValue>
                  </S.Td>
                  <S.Td align="right">
                    <S.PnlValue negative={tr.pnl_usdc_30d < 0}>
                      {toDollars(tr.pnl_usdc_30d.toFixed(0))}
                    </S.PnlValue>
                  </S.Td>
                  <S.Td align="right">{formatPct(tr.roi_pct, 0)}</S.Td>
                  <S.Td align="right">{formatPct(tr.roi_pct_7d, 0)}</S.Td>
                  <S.Td align="right">{formatPct(tr.win_rate_pct, 0)}</S.Td>
                  <S.Td align="right">{toDollars(tr.avg_bet_usdc.toFixed(0))}</S.Td>
                  <S.Td align="right">{addSeparators(tr.closed_positions)}</S.Td>
                  <S.Td align="right">{toDollars(tr.cost_usdc_total.toFixed(0))}</S.Td>
                  <S.Td>
                    {tr.top_category && <S.CategoryPill>{tr.top_category}</S.CategoryPill>}
                  </S.Td>
                  <S.Td align="right">
                    <S.MetricChip>{formatPct(tr.metrics.max_drawdown_30d_pct, 0)}</S.MetricChip>
                  </S.Td>
                  <S.Td align="right">{Math.round(tr.age_days)}d</S.Td>
                </S.Tr>
              ))}
            </tbody>
          </S.Table>
        </S.TableWrapper>
      )}

      <CartButton />
      <CartModal />
      <DepositModal />
    </S.Root>
  );
});
