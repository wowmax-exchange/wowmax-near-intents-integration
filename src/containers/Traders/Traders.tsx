import { observer } from 'mobx-react-lite';
import { useCallback, useEffect, useRef, useState } from 'react';
import { isAddress } from 'viem';

import FilterIcon from 'assets/icons/filter.svg';
import InfoIcon from 'assets/icons/info-outlined.svg';
import SearchIcon from 'assets/icons/search2.svg';
import StarIcon from 'assets/icons/star.svg';
import { Pagination, PeriodSelect, SearchInput } from 'components';
import { DepositModal } from 'containers/CopyTradingModal/DepositModal';
import { useScrollRestoration } from 'hooks';
import { store } from 'store';
import { addSeparators } from 'utils/helpers';
import { LocaleKey } from 'utils/i18n/types';

import {
  CartButton,
  CartModal,
  Disclaimer,
  Filters,
  FlipCard,
  MobileCard,
  SortSelect,
} from './components';
import * as S from './Traders.styles';

export const Traders = observer(() => {
  useScrollRestoration();

  const {
    traders,
    tradersResponse,
    appliedFiltersNumber,
    applyPage,
    page,
    pageSize,
    setPageSize,
    pagesCount,
    period,
    setPeriod,
    inputAddress,
    setInputAddress,
    showFavorite,
    toggleShowFavorite,
    category,
    setCategory,
  } = store.tradersStore;
  const { isTablet, lang, t } = store.commonStore;

  const { data, isLoading, isError } = tradersResponse;

  const [searchValue, setSearchValue] = useState(inputAddress || '');
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const modalRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const isFiltersOpen = isFlipped;

  // Find first fully visible card (accounting for header)
  const findFirstFullyVisibleCard = useCallback(() => {
    // Get the bottom of sticky header as top boundary
    const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 0;
    const visibleTop = headerBottom;

    for (let i = 0; i < cardRefs.current.length; i++) {
      const card = cardRefs.current[i];
      if (!card) continue;

      const rect = card.getBoundingClientRect();
      // Check if card is fully visible (top is at or below header bottom)
      if (rect.top >= visibleTop && rect.bottom <= window.innerHeight) {
        return i;
      }
    }
    // If no card is fully visible, find first one that has its top visible below header
    for (let i = 0; i < cardRefs.current.length; i++) {
      const card = cardRefs.current[i];
      if (!card) continue;

      const rect = card.getBoundingClientRect();
      // Card's top is visible in viewport below header
      if (rect.top >= visibleTop && rect.top < window.innerHeight) {
        return i;
      }
    }
    return 0;
  }, []);

  const isFullUpdate = !traders && isLoading;

  useEffect(() => {
    if (isFullUpdate) {
      window.scrollTo(0, 0);
    }
  }, [isFullUpdate]);

  useEffect(() => {
    setInputAddress(searchValue.trim() || null);
  }, [searchValue, setInputAddress]);

  // Close filters when clicking Filters button again
  const handleFiltersClick = () => {
    if (isFiltersOpen) {
      // Close animation
      setIsFlipped(false);
    } else {
      // If we have traders, find visible card
      if (traders && traders.length > 0) {
        const visibleIndex = findFirstFullyVisibleCard();
        setActiveCardIndex(visibleIndex);
      }
      // Small delay for Filters to render in back
      setTimeout(() => {
        setIsFlipped(true);
      }, 20);
    }
  };

  const handleCloseFilters = () => {
    setIsFlipped(false);
  };

  const CATEGORIES = [
    { key: null, label: 'All' },
    { key: 'crypto', label: 'Crypto' },
    { key: 'politics', label: 'Politics' },
    { key: 'geopolitics', label: 'Geopolitics' },
    { key: 'sports', label: 'Sports' },
    { key: 'finance', label: 'Finance' },
    { key: 'esports', label: 'Esports' },
    { key: 'nba', label: 'NBA' },
    { key: 'soccer', label: 'Soccer' },
    { key: 'nfl', label: 'NFL' },
    { key: 'weather', label: 'Weather' },
    { key: 'social media', label: 'Culture' },
    { key: 'nhl', label: 'NHL' },
    { key: 'tennis', label: 'Tennis' },
    { key: 'elections', label: 'Elections' },
  ];

  const foundWalletsText = data && (
    <>
      <b>{addSeparators(data.tracking, ',')}</b> {t('traders' as LocaleKey)}
      {data.stats && (
        <>
          : {t('WIN' as LocaleKey)}{' '}
          <S.PositiveStat>{data.stats.positive_pct.toFixed(0)}%</S.PositiveStat> |{' '}
          {t('LOSE' as LocaleKey)}{' '}
          <S.NegativeStat>{data.stats.negative_pct.toFixed(0)}%</S.NegativeStat>
        </>
      )}
    </>
  );

  return (
    <S.Root>
      <S.Header ref={headerRef}>
        <S.ModalAnchor ref={modalRef} />
        <S.HeaderLeft>
          <S.SortSelectWrapper>
            <SortSelect />
          </S.SortSelectWrapper>
          <S.PeriodSelectWrapper>
            <PeriodSelect period={period} onSelect={setPeriod} />
          </S.PeriodSelectWrapper>
          <S.FiltersButton
            disabled={!!inputAddress || showFavorite}
            onClick={handleFiltersClick}
            isActive={isFiltersOpen}
          >
            <FilterIcon /> <span>{t('Filters')}</span>
            <S.FiltersNumber hidden={!appliedFiltersNumber}>{appliedFiltersNumber}</S.FiltersNumber>
          </S.FiltersButton>
          <S.SearchInputWrapper>
            <SearchInput
              placeholder={`${t('Wallet to copy')}: 0x... / name`}
              value={searchValue}
              onChange={(ev) => setSearchValue(ev.target.value)}
              warning={null}
              disabled={showFavorite}
            />
          </S.SearchInputWrapper>
          <S.SearchButton
            isOpen={isSearchOpen && !showFavorite}
            isActive={!!searchValue.trim() && !showFavorite}
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            disabled={showFavorite}
          >
            <SearchIcon />
          </S.SearchButton>
          <S.FavoriteButton isActive={showFavorite} onClick={toggleShowFavorite}>
            <StarIcon />
          </S.FavoriteButton>
        </S.HeaderLeft>
        <S.HeaderRight>
          <S.FAQ
            href={
              lang === 'en'
                ? 'https://docs.wowmax.exchange/product-docs/copy-trading-faq'
                : 'https://docs.wowmax.exchange/product-docs/faq-in-korean'
            }
            target="_blank"
            rel="noreferrer noopener"
            data-desktop-only
          >
            <InfoIcon />
            <span>{isTablet ? t('FAQ') : t('Copy Trading FAQ')}</span>
          </S.FAQ>
        </S.HeaderRight>
        <S.MobileWalletsAmount>
          <span>{isLoading ? `...${t('Loading')}` : foundWalletsText}</span>
          <S.FAQ
            href={
              lang === 'en'
                ? 'https://docs.wowmax.exchange/product-docs/copy-trading-faq'
                : 'https://docs.wowmax.exchange/product-docs/faq-in-korean'
            }
            target="_blank"
            rel="noreferrer noopener"
          >
            <InfoIcon />
            <span>{t('FAQ')}</span>
          </S.FAQ>
        </S.MobileWalletsAmount>
        {isSearchOpen && (
          <S.MobileSearchWrapper hidden={showFavorite}>
            <SearchInput
              placeholder={`${t('Wallet to copy')}: 0x... / name`}
              value={searchValue}
              onChange={(ev) => setSearchValue(ev.target.value)}
              warning={null}
              autoFocus
            />
          </S.MobileSearchWrapper>
        )}
      </S.Header>
      <S.CategoryRow>
        {CATEGORIES.map((cat) => (
          <S.CategoryChip
            key={cat.key ?? 'all'}
            isActive={category === cat.key}
            onClick={() => setCategory(cat.key)}
          >
            {t(cat.label as LocaleKey)}
          </S.CategoryChip>
        ))}
      </S.CategoryRow>
      <S.Divider data-desktop-only />
      <S.Cards>
        {traders?.map((trader, index) => {
          const isActiveCard = activeCardIndex === index;
          return (
            <S.CardWrapper
              key={trader.address}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
            >
              <FlipCard
                isFlipped={isActiveCard && isFlipped}
                onClose={handleCloseFilters}
                front={<MobileCard trader={trader} minPositionPnl={0} />}
                back={
                  isActiveCard ? <Filters isOpen={isFlipped} onClose={handleCloseFilters} /> : null
                }
              />
            </S.CardWrapper>
          );
        })}
        {!traders && isLoading && new Array(6).fill(null).map((_, i) => <MobileCard key={i} />)}
        {(() => {
          if (isLoading) return null;

          if (isError) {
            return <S.Message>{t('An error has occurred.')}</S.Message>;
          }

          const noResults = tradersResponse.data?.values.length === 0;

          if (noResults) {
            return (
              <>
                <FlipCard
                  isFlipped={isFlipped}
                  onClose={handleCloseFilters}
                  front={
                    <S.EmptyCard>
                      <S.Message style={{ padding: '40px 16px' }}>
                        {t('No traders with such parameters were found.')}
                      </S.Message>
                    </S.EmptyCard>
                  }
                  back={<Filters isOpen={isFlipped} onClose={handleCloseFilters} />}
                />
              </>
            );
          }
        })()}
      </S.Cards>
      <S.Divider />
      <S.Footer hidden={!tradersResponse.isLoading && !traders}>
        <S.FooterTitle>{foundWalletsText}</S.FooterTitle>
        <Pagination
          page={page}
          onPageChange={applyPage}
          pagesCount={pagesCount}
          pageSize={pageSize}
          onPageSizeChange={setPageSize}
          pageSizeText={t('Show wallets')}
        />
      </S.Footer>
      <Disclaimer />

      <CartButton />
      <CartModal />
      <DepositModal />
    </S.Root>
  );
});
