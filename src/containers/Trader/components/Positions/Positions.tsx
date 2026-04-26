import { observer } from 'mobx-react-lite';
import React, { useEffect, useRef, useState } from 'react';

import { TokenLogo, DataView, Modal, CardDivider } from 'components';
import { CT_API_URL } from 'consts/copyTrading';
import { store } from 'store';

import * as S from './Positions.styles';

type Position = {
  address: string;
  symbol: string;
  decimals: number;
  logoUrl: string;
  profit_loss: number;
  realized_pnl: number;
  unrealized_pnl: number | null;
  status: string;
  result: string | null;
  side: string | null;
  avg_price: number | null;
  current_price: number | null;
  shares: number;
  value: number | null;
  cost: number;
  time: string | null;
  roi?: number;
  cost_usd?: number;
  sell_usd?: number;
  close_block?: number;
  opened_at?: string | null;
  closed_at?: string | null;
  hold_hours?: number | null;
  close_type?: string | null;
};

type Tab = 'active' | 'closed';

const formatPrice = (price: number | null | undefined): string => {
  if (price === null || price === undefined) return '—';
  if (price >= 1) return `$${price.toFixed(2)}`;
  return `${(price * 100).toFixed(1)}¢`;
};

const formatHold = (hours: number | null | undefined): string => {
  if (hours === null || hours === undefined) return '—';
  if (hours < 1) return `${Math.round(hours * 60)}m`;
  if (hours < 24) return `${hours.toFixed(1)}h`;
  const days = hours / 24;
  if (days < 30) return `${days.toFixed(1)}d`;
  return `${(days / 30).toFixed(1)}mo`;
};

const formatDate = (iso: string | null | undefined): string => {
  if (!iso) return '—';
  const d = new Date(iso);
  const day = String(d.getDate()).padStart(2, '0');
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const y = String(d.getFullYear()).slice(-2);
  return `${day}/${m}/${y}`;
};

const SideBadge = ({ side }: { side: string | null }) => {
  if (!side) return null;
  const isYes = side === 'Yes';
  return <S.SideBadge isYes={isYes}>{side}</S.SideBadge>;
};

const ResultBadge = ({ result }: { result: string | null }) => {
  if (!result) return null;
  const isWon = result === 'Won';
  return <S.ResultBadge isWon={isWon}>{isWon ? '✓ Won' : '✗ Lost'}</S.ResultBadge>;
};

const CloseTypeBadge = ({ closeType }: { closeType: string | null | undefined }) => {
  if (!closeType) return null;
  const isResolved = closeType === 'resolved';
  return (
    <S.CloseTypeBadge isResolved={isResolved}>{isResolved ? 'Resolved' : 'Sold'}</S.CloseTypeBadge>
  );
};

const MarketCell = ({ position }: { position: Position }) => (
  <S.MarketCell>
    <TokenLogo size={28} symbol={position.symbol} logoUrl={position.logoUrl} />
    <S.MarketInfo>
      <S.MarketName>{position.symbol}</S.MarketName>
      <S.MarketMeta>
        <SideBadge side={position.side} />
        {position.shares > 0 && (
          <S.SharesLabel>{position.shares.toLocaleString()} shares</S.SharesLabel>
        )}
      </S.MarketMeta>
    </S.MarketInfo>
  </S.MarketCell>
);

export const Positions = observer(() => {
  const { traderResponse, period } = store.traderStore;
  const { isMobile, t } = store.commonStore;
  const traderAddress = traderResponse?.data?.address?.toLowerCase();
  const tableWrapperRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const [tab, setTab] = useState<Tab>('active');
  const [positions, setPositions] = useState<Position[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [openPosition, setOpenPosition] = useState<Position | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const pageSize = 20;

  useEffect(() => {
    if (!traderAddress) return;

    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setPositions([]);
    setPage(1);
    setTotal(0);
    setIsLoading(true);
    setIsError(false);

    let url: string;
    if (tab === 'closed') {
      url = `${CT_API_URL}/api/traders/${traderAddress}/positions_closed?page=1&page_size=${pageSize}&period=${period}`;
    } else {
      url = `${CT_API_URL}/api/traders/${traderAddress}/positions?tab=active&limit=${pageSize}&offset=0`;
    }

    fetch(url, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        if (controller.signal.aborted) return;
        setPositions(data.values || []);
        setTotal(data.total || 0);
        setPage(1);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        console.error('Failed to fetch positions:', err);
        setIsError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [traderAddress, period, tab]);

  const loadMore = () => {
    if (!traderAddress || isLoading) return;
    const nextPage = page + 1;
    setIsLoading(true);

    let url: string;
    if (tab === 'closed') {
      url = `${CT_API_URL}/api/traders/${traderAddress}/positions_closed?page=${nextPage}&page_size=${pageSize}&period=${period}`;
    } else {
      const offset = (nextPage - 1) * pageSize;
      url = `${CT_API_URL}/api/traders/${traderAddress}/positions?tab=active&limit=${pageSize}&offset=${offset}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setPositions((prev) => [...prev, ...(data.values || [])]);
        setPage(nextPage);
        setTotal(data.total || 0);
      })
      .catch((err) => console.error('Failed to load more:', err))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    const el = tableWrapperRef.current;
    if (!el) return;
    const handleScroll = () => setIsScrolled(el.scrollTop > 0);
    el.addEventListener('scroll', handleScroll);
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  const canLoadMore = positions.length < total && !isLoading;

  return (
    <S.Root>
      <S.TabBar>
        <S.TabButton isActive={tab === 'active'} onClick={() => setTab('active')}>
          {t('Active')}
        </S.TabButton>
        <S.TabButton isActive={tab === 'closed'} onClick={() => setTab('closed')}>
          {t('Closed')}
        </S.TabButton>
      </S.TabBar>

      <S.TableWrapper ref={tableWrapperRef}>
        {tab === 'active' ? (
          <S.Table
            key="active"
            isScrolled={isScrolled}
            hidden={positions.length === 0 && !isLoading}
          >
            <thead>
              <tr>
                <th align="left">{t('Market')}</th>
                {!isMobile && <th align="right">{t('Avg')}</th>}
                {!isMobile && <th align="right">{t('Current')}</th>}
                <th align="right">{t('Value')}</th>
                <th align="right">{t('PnL')}</th>
                {!isMobile && <th align="right">{t('Opened')}</th>}
                {!isMobile && <th align="right">{t('Hold')}</th>}
              </tr>
            </thead>
            <tbody>
              {positions.map((p, i) => (
                <tr key={'a-' + p.address + '-' + i} onClick={() => setOpenPosition(p)}>
                  <td align="left">
                    <S.Cell>
                      <MarketCell position={p} />
                    </S.Cell>
                  </td>
                  {!isMobile && (
                    <td align="right">
                      <S.Cell>{formatPrice(p.avg_price)}</S.Cell>
                    </td>
                  )}
                  {!isMobile && (
                    <td align="right">
                      <S.Cell>{formatPrice(p.current_price)}</S.Cell>
                    </td>
                  )}
                  <td align="right">
                    <S.Cell>
                      <DataView value={p.value} toFixed={0} toShortNumber />
                    </S.Cell>
                  </td>
                  <td align="right">
                    <S.Cell>
                      <DataView
                        value={p.profit_loss ? +p.profit_loss.toFixed(0) : 0}
                        hasColor
                        toShortNumber
                      />
                    </S.Cell>
                  </td>
                  {!isMobile && (
                    <td align="right">
                      <S.Cell>{formatDate(p.opened_at)}</S.Cell>
                    </td>
                  )}
                  {!isMobile && (
                    <td align="right">
                      <S.Cell>{formatHold(p.hold_hours)}</S.Cell>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </S.Table>
        ) : (
          <S.Table
            key="closed"
            isScrolled={isScrolled}
            hidden={positions.length === 0 && !isLoading}
          >
            <thead>
              <tr>
                {!isMobile && <th align="center">{t('Result')}</th>}
                <th align="left">{t('Market')}</th>
                {!isMobile && <th align="right">{t('Cost')}</th>}
                <th align="right">{t('PnL')}</th>
                <th align="right">{t('ROI')}</th>
                {!isMobile && <th align="right">{t('Opened')}</th>}
                {!isMobile && <th align="right">{t('Hold')}</th>}
                {!isMobile && <th align="right">{t('Closed')}</th>}
                {!isMobile && <th align="center">{t('Type')}</th>}
              </tr>
            </thead>
            <tbody>
              {positions.map((p, i) => (
                <tr
                  key={'c-' + p.address + '-' + (p.close_block || i)}
                  onClick={() => setOpenPosition(p)}
                >
                  {!isMobile && (
                    <td align="center">
                      <S.Cell>
                        <ResultBadge result={p.result} />
                      </S.Cell>
                    </td>
                  )}
                  <td align="left">
                    <S.Cell>
                      <MarketCell position={p} />
                    </S.Cell>
                  </td>
                  {!isMobile && (
                    <td align="right">
                      <S.Cell>
                        <DataView value={p.cost_usd || p.cost} toFixed={0} toShortNumber />
                      </S.Cell>
                    </td>
                  )}
                  <td align="right">
                    <S.Cell>
                      <DataView
                        value={p.profit_loss ? +p.profit_loss.toFixed(0) : 0}
                        hasColor
                        toShortNumber
                      />
                    </S.Cell>
                  </td>
                  <td align="right">
                    <S.Cell>
                      <DataView
                        value={
                          p.roi !== null && p.roi !== undefined ? Math.round(p.roi * 100) : null
                        }
                        type="percent"
                        hasColor
                      />
                    </S.Cell>
                  </td>
                  {!isMobile && (
                    <td align="right">
                      <S.Cell>{formatDate(p.opened_at)}</S.Cell>
                    </td>
                  )}
                  {!isMobile && (
                    <td align="right">
                      <S.Cell>{formatHold(p.hold_hours)}</S.Cell>
                    </td>
                  )}
                  {!isMobile && (
                    <td align="right">
                      <S.Cell>{formatDate(p.closed_at || p.time)}</S.Cell>
                    </td>
                  )}
                  {!isMobile && (
                    <td align="center">
                      <S.Cell>
                        <CloseTypeBadge closeType={p.close_type} />
                      </S.Cell>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </S.Table>
        )}

        {(() => {
          if ((isLoading || traderResponse.isLoading) && positions.length === 0) {
            return <S.Message>...{t('Loading')}</S.Message>;
          }
          if (isError && positions.length === 0) {
            return <S.Message>{t('An error has occurred.')}</S.Message>;
          }
          if (positions.length === 0 && !isLoading) {
            return (
              <S.Message>
                {tab === 'active' ? t('No open positions') : t('No closed positions')}
              </S.Message>
            );
          }
          if (canLoadMore) {
            return (
              <S.InfiniteScrollLoader onClick={loadMore}>
                {isLoading ? `...${t('Loading')}` : t('Load more')}
              </S.InfiniteScrollLoader>
            );
          }
        })()}
      </S.TableWrapper>

      <Modal
        isOpen={!!openPosition}
        onRequestClose={() => setOpenPosition(null)}
        isSwipeable
        closeTimeoutMS={0}
      >
        {(() => {
          const p = openPosition;
          if (!p) return null;
          const isActive = p.status === 'OPEN';
          return (
            <S.ModalContent>
              <S.ModalTitle>
                {isActive ? t('Open Position') : t('Closed Position')}
                {p.result && <ResultBadge result={p.result} />}
                {!isActive && <CloseTypeBadge closeType={p.close_type} />}
              </S.ModalTitle>
              <CardDivider />
              <S.ModalRow>
                <S.ModalCaption>{t('Market')}</S.ModalCaption>
                <S.ModalValue>
                  <MarketCell position={p} />
                </S.ModalValue>
              </S.ModalRow>
              <S.ModalRow>
                <S.ModalCaption>{t('Side')}</S.ModalCaption>
                <S.ModalValue>
                  <SideBadge side={p.side} />
                </S.ModalValue>
              </S.ModalRow>
              {p.shares > 0 && (
                <S.ModalRow>
                  <S.ModalCaption>{t('Shares')}</S.ModalCaption>
                  <S.ModalValue>{p.shares.toLocaleString()}</S.ModalValue>
                </S.ModalRow>
              )}
              {p.avg_price !== null && (
                <S.ModalRow>
                  <S.ModalCaption>{t('Avg Price')}</S.ModalCaption>
                  <S.ModalValue>{formatPrice(p.avg_price)}</S.ModalValue>
                </S.ModalRow>
              )}
              {isActive && p.current_price !== null && (
                <S.ModalRow>
                  <S.ModalCaption>{t('Current Price')}</S.ModalCaption>
                  <S.ModalValue>{formatPrice(p.current_price)}</S.ModalValue>
                </S.ModalRow>
              )}
              {p.value !== null && (
                <S.ModalRow>
                  <S.ModalCaption>{t('Value')}</S.ModalCaption>
                  <S.ModalValue>
                    <DataView value={p.value} type="dollars" toFixed={0} />
                  </S.ModalValue>
                </S.ModalRow>
              )}
              <S.ModalRow>
                <S.ModalCaption>{t('Cost')}</S.ModalCaption>
                <S.ModalValue>
                  <DataView value={p.cost_usd || p.cost} type="dollars" toFixed={0} />
                </S.ModalValue>
              </S.ModalRow>
              {!isActive && p.sell_usd !== undefined && (
                <S.ModalRow>
                  <S.ModalCaption>{t('Sold')}</S.ModalCaption>
                  <S.ModalValue>
                    <DataView value={p.sell_usd} type="dollars" toFixed={0} />
                  </S.ModalValue>
                </S.ModalRow>
              )}
              <S.ModalRow>
                <S.ModalCaption>{t('PnL')}</S.ModalCaption>
                <S.ModalValue>
                  <DataView value={p.profit_loss} type="dollars" hasColor toFixed={0} />
                </S.ModalValue>
              </S.ModalRow>
              {p.roi !== undefined && p.roi !== null && (
                <S.ModalRow>
                  <S.ModalCaption>{t('ROI')}</S.ModalCaption>
                  <S.ModalValue>
                    <DataView value={Math.round(p.roi * 100)} type="percent" hasColor />
                  </S.ModalValue>
                </S.ModalRow>
              )}
              {p.opened_at && (
                <S.ModalRow>
                  <S.ModalCaption>{t('Opened')}</S.ModalCaption>
                  <S.ModalValue>{formatDate(p.opened_at)}</S.ModalValue>
                </S.ModalRow>
              )}
              {p.hold_hours !== null && p.hold_hours !== undefined && (
                <S.ModalRow>
                  <S.ModalCaption>{t('Hold')}</S.ModalCaption>
                  <S.ModalValue>{formatHold(p.hold_hours)}</S.ModalValue>
                </S.ModalRow>
              )}
              {!isActive && (p.closed_at || p.time) && (
                <S.ModalRow>
                  <S.ModalCaption>{t('Closed')}</S.ModalCaption>
                  <S.ModalValue>{formatDate(p.closed_at || p.time)}</S.ModalValue>
                </S.ModalRow>
              )}
            </S.ModalContent>
          );
        })()}
      </Modal>
    </S.Root>
  );
});
