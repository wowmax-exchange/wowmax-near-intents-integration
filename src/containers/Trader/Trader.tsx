import { Skeleton } from '@mui/material';
import { observer } from 'mobx-react-lite';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { isAddress } from 'viem';

import LinkIcon from 'assets/icons/link2.svg';
import SearchIcon from 'assets/icons/search.svg';
import StarIcon from 'assets/icons/star.svg';
import { Avatar, CopyButton, DataView, Hint, SearchInput } from 'components';
import { periods, periodsMap } from 'consts/copyTrading';
import { useHandleConnectClick } from 'hooks';
import { useFollow } from 'hooks/meme';
import { store } from 'store';
import { fromNowAgo } from 'utils/dayjs';
import { cutAddress, getScanUrl } from 'utils/helpers';

import { Positions, RoiChart, TraderPnlChart } from './components';
import * as S from './Trader.styles';

const getSnipesColor = (seconds: number | null | undefined): 'green' | 'red' | 'title' => {
  if (seconds === null || seconds === undefined) return 'title';
  if (seconds < 10) return 'red';
  return 'title';
};

const getHoldsColor = (seconds: number | null | undefined): 'green' | 'red' | 'title' => {
  if (seconds === null || seconds === undefined) return 'title';
  if (seconds < 20) return 'red';
  return 'title';
};

const formatShortTime = (seconds: number | null | undefined): string => {
  if (seconds === null || seconds === undefined) return '—';
  if (seconds < 60) return `${Math.round(seconds)}s`;
  if (seconds < 3600) return `${Math.round(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)}h`;
  return `${Math.round(seconds / 86400)}d`;
};

const getDumpsColor = (percent: number | null | undefined): 'green' | 'red' | 'title' => {
  if (percent === null || percent === undefined) return 'title';
  if (percent > 20) return 'green';
  if (percent < 5) return 'red';
  return 'title';
};

export const TraderComponent = observer(() => {
  const router = useRouter();
  const { account } = store.web3Store;
  const { chainId, setTxModal } = store.copyTradingStore;
  const { traderAddress: address, trader, traderResponse, period, setPeriod } = store.traderStore;
  const { openCopyModal } = store.copyFormStore;
  const { isMobile, t } = store.commonStore;
  const { portfolio } = store.portfolioStore;

  const { handleConnectClick } = useHandleConnectClick();
  const follow = useFollow();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    if (isAddress(value)) {
      if (value.toLowerCase() === address?.toLowerCase()) {
        return;
      }
      router.push(`/copy-trading/${chainId}/${value}`);
      setSearchValue('');
      setIsSearchOpen(false);
    }
  };

  const handleSearchKeyDown = (ev: React.KeyboardEvent) => {
    if (ev.key === 'Enter' && searchValue.trim() && !isAddress(searchValue)) {
      store.tradersStore.setInputAddress(searchValue.trim());
      router.push(`/copy-trading/${chainId}`);
      setSearchValue('');
      setIsSearchOpen(false);
    }
  };

  const copyTrade = async () => {
    if (!account) {
      handleConnectClick();
      return;
    }

    if (!portfolio || !address) return;
    if (trader?.isCopying) {
      router.push('/portfolio');
      return;
    }

    if (!portfolio.deposit) {
      openCopyModal('deposit', [address]);
    } else {
      setTxModal({
        isOpen: true,
        action: 'follow',
        status: 'processing',
        affectedWallets: [address],
      });
      await follow([address]);
      setTxModal({
        isOpen: false,
      });
    }
  };

  if (traderResponse.isError) {
    return <S.Message>{t('An error has occurred.')}</S.Message>;
  }

  const periodCaption = t(periodsMap[period].caption).toString().toUpperCase();

  return (
    <S.Root>
      <S.Header>
        <S.HeaderLeft>
          <S.AvatarWrapper>
            <Avatar
              isLoading={!address}
              size={isMobile ? 40 : 52}
              src={trader?.profileImage}
              name={trader?.profileName}
            />
          </S.AvatarWrapper>
          <S.HeaderInfo>
            <S.AddressLine>
              <S.Address>
                {address ? trader?.profileName || cutAddress(address) : <Skeleton width={81} />}
              </S.Address>
              <CopyButton copyText={address || ''} disabled={!address} />
              <S.ScanLink
                href={address ? getScanUrl(`/address/${address}`, chainId) : ''}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkIcon />
              </S.ScanLink>
            </S.AddressLine>
            <S.HeaderText>
              {trader ? (
                <>
                  <S.ActivityDot /> {t('Last activity')}{' '}
                  {trader.last_swap ? fromNowAgo(trader.last_swap) : '—'}
                </>
              ) : (
                <Skeleton width={120} />
              )}
            </S.HeaderText>
          </S.HeaderInfo>
          <S.HeaderCopyButton size="small" onClick={() => copyTrade()}>
            {trader?.isCopying ? t('Manage Funds') : t('Copy Trade')}
          </S.HeaderCopyButton>
          <S.HeaderFavoriteButton isActive={!!trader?.isFavorite} trader={address}>
            <StarIcon />
          </S.HeaderFavoriteButton>
        </S.HeaderLeft>

        <S.HeaderRight>
          <S.SearchInputWrapper>
            <SearchInput
              placeholder={`${t('Jump to wallet')} 0x... / name`}
              value={searchValue}
              onChange={(ev) => handleSearchChange(ev.target.value)}
              onInput={(ev) => handleSearchChange((ev.target as HTMLInputElement).value)}
              onKeyDown={handleSearchKeyDown}
              warning={null}
            />
          </S.SearchInputWrapper>
          <S.MobileSearchButton onClick={() => setIsSearchOpen(!isSearchOpen)}>
            <SearchIcon />
          </S.MobileSearchButton>
          <S.Periods>
            {periods.map((p) => (
              <S.PeriodLabel key={p.id}>
                <S.PeriodRadio
                  type="radio"
                  checked={p.id === period}
                  onChange={() => {
                    setPeriod(p.id);
                  }}
                />
                <S.PeriodValue>{t(p.caption).toString().toUpperCase()}</S.PeriodValue>
              </S.PeriodLabel>
            ))}
          </S.Periods>
        </S.HeaderRight>
      </S.Header>

      {isSearchOpen && (
        <S.MobileSearchRow>
          <SearchInput
            placeholder={`${t('Jump to wallet')} 0x... / name`}
            value={searchValue}
            onChange={(ev) => handleSearchChange(ev.target.value)}
            onInput={(ev) => handleSearchChange((ev.target as HTMLInputElement).value)}
            onKeyDown={handleSearchKeyDown}
            warning={null}
            autoFocus
          />
        </S.MobileSearchRow>
      )}

      {/* Row 1: ROI | Win Rate | Patterns | Activity */}
      <S.CardsRow>
        {/* ROI Comparison Card */}
        <S.Card>
          <S.CardHeader>
            <S.CardDot color="green" />
            <S.CardTitle>{t('ROI')}</S.CardTitle>
            <S.CardPeriod>{periodCaption}</S.CardPeriod>
          </S.CardHeader>
          <S.ComparisonContent>
            <S.ComparisonColumn>
              <S.ComparisonLabel variant="trader">{t('Trader')}</S.ComparisonLabel>
              <S.ComparisonValue
                hasColor
                isPositive={trader?.roi !== null && trader?.roi !== undefined && trader.roi >= 0}
              >
                {trader ? (
                  <DataView value={trader.roi} type="percent" hasColor toFixed={0} />
                ) : (
                  <Skeleton width={50} />
                )}
              </S.ComparisonValue>
            </S.ComparisonColumn>
            <S.ComparisonColumn align="right">
              <S.ComparisonLabel variant="followers">{t('Followers')}</S.ComparisonLabel>
              <S.ComparisonValue
                hasColor
                isPositive={trader?.fRoi !== null && trader?.fRoi !== undefined && trader.fRoi >= 0}
              >
                {trader ? (
                  <DataView value={trader.fRoi} type="percent" hasColor toFixed={0} />
                ) : (
                  <Skeleton width={50} />
                )}
              </S.ComparisonValue>
            </S.ComparisonColumn>
          </S.ComparisonContent>
        </S.Card>

        {/* Win Rate Comparison Card */}
        <S.Card>
          <S.CardHeader>
            <S.CardDot color="green" />
            <S.CardTitle>{t('Win Rate')}</S.CardTitle>
            <S.CardPeriod>{periodCaption}</S.CardPeriod>
          </S.CardHeader>
          <S.ComparisonContent>
            <S.ComparisonColumn>
              <S.ComparisonLabel variant="trader">{t('Trader')}</S.ComparisonLabel>
              <S.ComparisonValue>
                {trader ? (
                  <DataView value={trader.winrate} type="percent" toFixed={0} />
                ) : (
                  <Skeleton width={50} />
                )}
              </S.ComparisonValue>
            </S.ComparisonColumn>
            <S.ComparisonColumn align="right">
              <S.ComparisonLabel variant="followers">{t('Followers')}</S.ComparisonLabel>
              <S.ComparisonValue>
                {trader ? (
                  <DataView value={trader.fWinrate} type="percent" toFixed={0} />
                ) : (
                  <Skeleton width={50} />
                )}
              </S.ComparisonValue>
            </S.ComparisonColumn>
          </S.ComparisonContent>
        </S.Card>

        {/* Patterns Card */}
        <S.Card>
          <S.CardHeader>
            <S.CardDot color="amber" />
            <S.CardTitle>{t("Trader's Patterns")}</S.CardTitle>
            <S.CardPeriod>{periodCaption}</S.CardPeriod>
          </S.CardHeader>
          <S.PatternsContent>
            <S.PatternItem>
              <S.PatternLabel>
                {t('Taker')} <Hint id="taker_ratio" />
              </S.PatternLabel>
              <S.PatternValue
                color={
                  trader?.takerRatio != null && trader.takerRatio >= 90
                    ? 'green'
                    : trader?.takerRatio != null && trader.takerRatio >= 50
                    ? 'title'
                    : 'red'
                }
              >
                {trader ? (
                  trader.takerRatio != null ? (
                    <DataView value={trader.takerRatio} type="percent" toFixed={0} />
                  ) : (
                    '—'
                  )
                ) : (
                  <Skeleton width={40} />
                )}
              </S.PatternValue>
            </S.PatternItem>
            <S.PatternItem>
              <S.PatternLabel>
                {t('Avg Hold')} <Hint id="avg_hold" />
              </S.PatternLabel>
              <S.PatternValue color="title">
                {trader ? (
                  trader.avgHold != null ? (
                    `${
                      trader.avgHold < 1 ? trader.avgHold.toFixed(1) : Math.round(trader.avgHold)
                    }h`
                  ) : (
                    '—'
                  )
                ) : (
                  <Skeleton width={40} />
                )}
              </S.PatternValue>
            </S.PatternItem>
            <S.PatternItem>
              <S.PatternLabel>
                {t('Avg Entry')} <Hint id="avg_entry" />
              </S.PatternLabel>
              <S.PatternValue color="title">
                {trader ? (
                  trader.avgEntry != null ? (
                    `$${trader.avgEntry.toFixed(2)}`
                  ) : (
                    '—'
                  )
                ) : (
                  <Skeleton width={40} />
                )}
              </S.PatternValue>
            </S.PatternItem>
          </S.PatternsContent>
        </S.Card>

        {/* Activity Card */}
        <S.Card>
          <S.CardHeader>
            <S.CardDot color="trader" />
            <S.CardTitle>{t("Trader's Activity")}</S.CardTitle>
            <S.CardPeriod>{periodCaption}</S.CardPeriod>
          </S.CardHeader>
          <S.ActivityContent>
            <S.ActivityItem>
              <S.ActivityLabel>
                {t('Positions')} <Hint id="swaps" />
              </S.ActivityLabel>
              <S.ActivityValue>
                {trader ? <DataView value={trader.swaps} /> : <Skeleton width={40} />}
              </S.ActivityValue>
            </S.ActivityItem>
            <S.ActivityItem>
              <S.ActivityLabel>
                {t('Volume')} <Hint id="volume" />
              </S.ActivityLabel>
              <S.ActivityValue>
                {trader ? (
                  <DataView
                    value={trader.volume}
                    type="dollars"
                    toFixed={0}
                    toShortNumber={isMobile}
                  />
                ) : (
                  <Skeleton width={60} />
                )}
              </S.ActivityValue>
            </S.ActivityItem>
          </S.ActivityContent>
        </S.Card>
      </S.CardsRow>

      {/* Row 2: Charts */}
      <S.ChartsRow>
        {/* ROI Chart (Trader vs Followers) */}
        <S.Card className="chart-card">
          <S.CardHeader>
            <S.CardDot color="amber" />
            <S.CardTitle>{t('ROI: Trader vs Followers')}</S.CardTitle>
            <S.CardPeriod>{periodCaption}</S.CardPeriod>
          </S.CardHeader>
          <S.ChartWrapper>
            <RoiChart />
          </S.ChartWrapper>
        </S.Card>

        {/* PnL Chart */}
        <S.Card className="chart-card">
          <S.CardHeader>
            <S.CardDot color="trader" />
            <S.CardTitle>{t("Trader's PnL")}</S.CardTitle>
            <S.CardPnL>
              {trader && (
                <DataView value={trader.profit_loss} hasColor type="dollars" toFixed={0} />
              )}
            </S.CardPnL>
            <S.CardPeriod>{periodCaption}</S.CardPeriod>
          </S.CardHeader>
          <S.ChartWrapper>
            <TraderPnlChart />
          </S.ChartWrapper>
        </S.Card>
      </S.ChartsRow>

      {/* Trades Table */}
      <S.TradesSection>
        <S.CardHeader>
          <S.CardDot color="cyan" />
          <S.CardTitle>{t('Positions')}</S.CardTitle>
        </S.CardHeader>
        <Positions />
      </S.TradesSection>

      {/* Fixed Copy Button (mobile only) */}
      <S.FooterCopyButton isFullWidth onClick={() => copyTrade()}>
        {t(trader?.isCopying ? 'Manage Funds' : 'Copy Trade')}
      </S.FooterCopyButton>
    </S.Root>
  );
});
