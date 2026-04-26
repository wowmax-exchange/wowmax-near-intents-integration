import { Skeleton } from '@mui/material';
import { observer } from 'mobx-react-lite';
import { useRouter } from 'next/router';
import { useRef, useEffect, useCallback, useState } from 'react';

import LinkIcon from 'assets/icons/link2.svg';
import StarIcon from 'assets/icons/star.svg';
import { Avatar, CopyButton, DataView } from 'components';
import { CT_API_URL, periodsMap } from 'consts/copyTrading';
import { useDraggableScroll } from 'hooks';
import { store } from 'store';
import { Trader } from 'types/copyTrading';
import { cutAddress, getScanUrl } from 'utils/helpers';
import { LocaleKey } from 'utils/i18n/types';

import * as S from './MobileCard.styles';

const DEFAULT_TOKEN_LOGO =
  'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/smartchain/info/logo.png';

type Position = {
  address: string;
  symbol: string;
  decimals: number;
  logoUrl: string;
  profit_loss: number;
  time: string;
};

type Props = {
  trader?: Trader | undefined;
  minPositionPnl?: number;
};

export const MobileCard = observer((props: Props) => {
  const { trader, minPositionPnl = 0 } = props;
  const { chainId } = store.copyTradingStore;
  const { period, cartAddresses, addToCart, removeFromCart } = store.tradersStore;
  const { openCopyModal } = store.copyFormStore;
  const { t } = store.commonStore;

  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const { onMouseDown } = useDraggableScroll(scrollRef);

  const [positions, setPositions] = useState<Position[]>([]);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const offsetRef = useRef(0);

  useEffect(() => {
    if (trader?.positions) {
      const filtered =
        minPositionPnl > 0
          ? trader.positions.filter((pos) => Math.abs(pos.profit_loss) >= minPositionPnl)
          : trader.positions;
      setPositions(filtered);
      offsetRef.current = filtered.length;
      setHasMore(true);
    } else {
      setPositions([]);
      offsetRef.current = 0;
      setHasMore(true);
    }
  }, [trader?.address, trader?.positions, minPositionPnl]);

  const loadMorePositions = useCallback(async () => {
    if (isLoadingMore || !hasMore || !trader?.address) return;

    setIsLoadingMore(true);
    try {
      const params: Record<string, string | number> = {
        period,
        limit: 8,
        offset: offsetRef.current,
      };
      if (minPositionPnl > 0) {
        params.min_pnl = minPositionPnl;
      }

      const response = await fetch(
        `${CT_API_URL}/api/traders/${trader.address}/positions?` +
          new URLSearchParams(params as Record<string, string>)
      );
      const data = await response.json();

      if (data.values.length === 0) {
        setHasMore(false);
      } else {
        setPositions((prev) => [...prev, ...data.values]);
        offsetRef.current += data.values.length;

        if (offsetRef.current >= data.total) {
          setHasMore(false);
        }
      }
    } catch (error) {
      console.error('Failed to load more positions:', error);
      setHasMore(false);
    } finally {
      setIsLoadingMore(false);
    }
  }, [trader?.address, period, minPositionPnl, isLoadingMore, hasMore]);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el || isLoadingMore || !hasMore) return;

    const isNearEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 100;

    if (isNearEnd) {
      loadMorePositions();
    }
  }, [loadMorePositions, isLoadingMore, hasMore]);

  const isTraderInCart = trader ? cartAddresses.includes(trader.address) : false;

  const handleCopyClick = (ev: React.MouseEvent) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (!trader) return;

    if (trader.isCopying) {
      openCopyModal();
    } else if (isTraderInCart) {
      removeFromCart(trader.address);
    } else {
      addToCart(trader);
    }
  };

  const periodCaption = periodsMap[period].caption;
  const fWinrate = trader?.fWinrate ?? null;

  return (
    <S.Root
      onClick={trader ? () => router.push(`/copy-trading/${chainId}/${trader.address}`) : undefined}
      disabled={!trader}
    >
      <S.TopLine>
        <S.Avatar>
          <Avatar
            isLoading={!trader}
            size={36}
            src={trader?.profileImage}
            name={trader?.profileName}
          />
        </S.Avatar>
        <S.TopLineTexts>
          <S.Wallet>
            <S.WalletAddress>
              {trader ? (
                trader.profileName || cutAddress(trader.address)
              ) : (
                <Skeleton width={81} height={14} />
              )}
            </S.WalletAddress>
            <S.CopyAddressWrapper>
              <CopyButton
                copyText={trader?.address || ''}
                successText={t('Address copied').toString()}
              />
            </S.CopyAddressWrapper>
            <S.ScanLink
              href={trader ? getScanUrl(`/address/${trader.address}`, chainId) : ''}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(ev) => ev.stopPropagation()}
            >
              <LinkIcon />
            </S.ScanLink>
          </S.Wallet>
          <S.Period>
            {trader ? (
              <>
                <span>🔄️ {trader.swaps.toLocaleString()}</span>
                <span>🕙 {trader.last_swap || '—'}</span>
              </>
            ) : (
              <Skeleton width={100} />
            )}
          </S.Period>
        </S.TopLineTexts>
        <S.FavoriteButton2
          isActive={!!trader?.isFavorite}
          trader={trader?.address}
          disabled={!trader}
        >
          <StarIcon />
        </S.FavoriteButton2>
      </S.TopLine>

      <S.StatsSection>
        <S.Stats>
          <S.StatsItemFollowers>
            <S.StatsCaption>
              F.ROI <sup>{t(periodCaption)}</sup>
            </S.StatsCaption>
            <S.StatsValue>
              {trader ? (
                trader.fRoi !== null && trader.fRoi !== undefined ? (
                  <DataView value={trader.fRoi} type="percent" hasColor />
                ) : (
                  'n/a'
                )
              ) : (
                <Skeleton width={40} />
              )}
            </S.StatsValue>
          </S.StatsItemFollowers>

          <S.StatsDivider />

          <S.StatsItem>
            <S.StatsCaption>
              PnL <sup>{t(periodCaption)}</sup>
            </S.StatsCaption>
            <S.StatsValue>
              {trader ? (
                <DataView value={trader.profit_loss} type="dollars" hasColor toShortNumber />
              ) : (
                <Skeleton width={40} />
              )}
            </S.StatsValue>
          </S.StatsItem>

          <S.StatsItem>
            <S.StatsCaption>
              ROI <sup>{t(periodCaption)}</sup>
            </S.StatsCaption>
            <S.StatsValue>
              {trader ? (
                trader.cost_usd !== undefined && trader.cost_usd < 10 ? (
                  'n/a'
                ) : (
                  <DataView value={trader.roi} type="percent" hasColor />
                )
              ) : (
                <Skeleton width={40} />
              )}
            </S.StatsValue>
          </S.StatsItem>
        </S.Stats>
      </S.StatsSection>

      <S.PositionsSection onClick={(ev) => ev.stopPropagation()}>
        <S.PositionsScroll
          ref={scrollRef}
          isDraggable={positions.length > 5}
          onMouseDown={onMouseDown}
          onScroll={handleScroll}
        >
          {!trader &&
            new Array(5).fill(null).map((_, i) => (
              <S.PositionItem key={i}>
                <Skeleton variant="rounded" width={48} height={48} />
              </S.PositionItem>
            ))}
          {positions.map((pos, idx) => (
            <S.PositionItem key={`${pos.address}-${idx}`}>
              <S.PositionPnL isPositive={pos.profit_loss >= 0}>
                {pos.profit_loss >= 0 ? '+' : '-'}$
                {Math.abs(pos.profit_loss).toLocaleString(undefined, {
                  maximumFractionDigits: 0,
                })}
              </S.PositionPnL>
              <S.PositionLogo
                src={pos.logoUrl || DEFAULT_TOKEN_LOGO}
                alt={pos.symbol}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = DEFAULT_TOKEN_LOGO;
                }}
              />
              <S.PositionTime>{pos.time}</S.PositionTime>
            </S.PositionItem>
          ))}
          {isLoadingMore && (
            <S.PositionItem>
              <Skeleton variant="rounded" width={48} height={48} style={{ marginTop: 20 }} />
            </S.PositionItem>
          )}
        </S.PositionsScroll>
      </S.PositionsSection>

      <S.Footer>
        <S.FollowersProfit>
          <S.FollowersProfitValue>
            {trader ? (
              fWinrate !== null ? (
                `${Math.round(fWinrate)}%`
              ) : (
                '—'
              )
            ) : (
              <Skeleton width={38} height={16} />
            )}
          </S.FollowersProfitValue>
          <span>Followers profit</span>
        </S.FollowersProfit>
        <S.CopyButton
          isFullWidth
          isCopying={!!trader?.isCopying}
          isInCart={isTraderInCart}
          size="small"
          onClick={handleCopyClick}
          disabled={!trader || trader.isCopying}
        >
          {trader?.isCopying ? 'Copying' : isTraderInCart ? t('Added' as LocaleKey) : t('Copy')}
        </S.CopyButton>
      </S.Footer>
    </S.Root>
  );
});
