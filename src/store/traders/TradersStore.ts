import axios from 'axios';
import { makeAutoObservable, reaction, runInAction, toJS } from 'mobx';
import { toast } from 'react-toastify';
import { Address } from 'viem';

import { initialRequestState, LOCAL_STORAGE_KEYS } from 'consts';
import { CT_API_URL, CT_CHAINS, PERIODS } from 'consts/copyTrading';
import { CommonStore } from 'store/common/CommonStore';
import { CopyTradingStore } from 'store/copyTrading/CopyTradingStore';
import { PortfolioStore } from 'store/portfolio/PortfolioStore';
import { Page, Period, RequestState } from 'types';
import {
  FilterField,
  Filters,
  FiltersMap,
  SortDirection,
  SortField,
  Trader,
  TradersResponse,
} from 'types/copyTrading';
import { setPartialDataToObject } from 'utils/helpers';

import {
  FILTER_CONFIGS,
  FILTERS_FIELDS,
  FILTERS_STEPS,
  SMART_FILTERS,
  getFilterOffValue,
} from './consts';

type RequestFilter = { field: string; min?: number; max?: number };

const UPDATE_SEC = 30;

const TRADERS_PAGES: Page[] = ['copy-trading'];

const INITIAL_FILTERS = SMART_FILTERS;

export class TradersStore {
  tradersResponse: RequestState<TradersResponse> = initialRequestState;
  abortController: AbortController | null = null;
  private timerId: NodeJS.Timer | null = null;

  page = 1;
  pageSize = 24;
  pagesCount = 1;
  sortField: SortField = 'f_roi';
  sortDirection: SortDirection = 'desc';
  period: Period = 'month';
  filtersMap: FiltersMap = INITIAL_FILTERS;
  inputAddress: string | null = null;
  showFavorite = false;
  category: string | null = null;

  cart: Trader[] = [];
  isCartOpen = false;

  constructor(
    private ct: CopyTradingStore,
    private commonStore: CommonStore,
    private portfolioStore: PortfolioStore
  ) {
    makeAutoObservable(this, {}, { autoBind: true });

    if (typeof window !== 'undefined') {
      this.applyLocalStorageFilters();
    }

    reaction(
      () => ({
        page: this.commonStore.page,
        appDidMount: this.commonStore.appDidMount,
      }),
      ({ page, appDidMount }) => {
        if (!appDidMount) return;
        if (TRADERS_PAGES.includes(page)) {
          if (!this.traders) {
            this.fetchTraders();
          } else if (!this.commonStore.isTablet) {
            this.updateTraders();
          }
        }
      }
    );

    reaction(
      () => ({
        chainId: this.ct.chainId,
        pageSize: this.pageSize,
        sortField: this.sortField,
        sortDirection: this.sortDirection,
        inputAddress: this.inputAddress,
        filters: this.filters,
        showFavorite: this.showFavorite,
        category: this.category,
      }),
      () => {
        this.setPage(1);
        this.fetchTraders();
      }
    );

    reaction(
      () => this.portfolioStore.wallets,
      () => {
        const followed = this.portfolioStore.wallets.map((t) => t.address);
        this.cart = this.cart.filter((t) => followed.includes(t.address));
      }
    );
  }

  setTraders = (state: Partial<RequestState<TradersResponse>>) => {
    setPartialDataToObject(this.tradersResponse, state);
  };

  resetTraders = () => {
    this.abortController?.abort();
    clearTimeout(this.timerId || '');
    this.tradersResponse = initialRequestState;
  };

  get canFetchTraders() {
    return TRADERS_PAGES.includes(this.commonStore.page);
  }

  updateTraders = async () => this.fetchTraders({ isUpdating: true });

  async fetchTraders(params?: { isUpdating?: boolean; isInfiniteScroll?: boolean }) {
    const IS_MEME = true;
    if (IS_MEME && params?.isUpdating) {
      return;
    }
    const { isUpdating, isInfiniteScroll } = params || {};
    this.abortController?.abort();
    clearTimeout(this.timerId || '');
    this.setTraders({ isLoading: false, isError: false });
    if (!isUpdating && !isInfiniteScroll) this.setTraders({ data: null });
    if (!this.canFetchTraders) return;

    document.removeEventListener('visibilitychange', this.updateTraders, false);
    if (!this.commonStore.isBrowserTabActive) {
      document.addEventListener('visibilitychange', this.updateTraders, false);
      return;
    }

    try {
      this.setTraders({ isLoading: true });
      runInAction(() => {
        this.abortController = new AbortController();
      });

      const response = await axios.post<TradersResponse>(
        `${CT_API_URL}/chains/${this.ct.chainId}/accounts`,
        {
          page: this.page,
          pageSize: this.pageSize,
          filters: this.inputAddress ? undefined : this.getRequestFilters(this.filters),
          orderBy: {
            column: this.sortField,
            direction: this.sortDirection,
          },
          addresses: this.showFavorite ? this.ct.favorite : undefined,
          search: this.inputAddress ? this.inputAddress.toLowerCase() : undefined,
          category: this.category || undefined,
        },
        {
          params: { period: this.period },
          signal: this.abortController?.signal,
        }
      );
      const data = response.data;
      data.values = data.values.filter((el) => !!el.address);

      if (isInfiniteScroll) {
        data.values = [...(this.tradersResponse.data?.values || []), ...data.values];
      }

      this.setTraders({ data, isLoading: false });

      this.setPage(data.page);
      this.setPageSize(data.pageSize);
      this.setPagesCount(data.pagesCount);

      if (this.commonStore.isTablet || data.values.length === 0) return;
      runInAction(() => {
        this.timerId = setTimeout(this.updateTraders, UPDATE_SEC * 1000);
      });
    } catch (err) {
      if (axios.isCancel(err)) {
        console.log('Request canceled: traders');
      } else {
        console.error(err);
        const { t } = this.commonStore;
        toast.error(`${t('An error has occurred.')} ${t('Failed to fetch traders.')}`);
        this.setTraders({ isError: true, isLoading: false, data: null });
      }
    }
  }

  get traders() {
    if (!this.tradersResponse.data) return null;
    return this.tradersResponse.data.values.map(this.toTrader);
  }

  toTrader = (t: TradersResponse['values'][number]) => {
    const tAddress = t.address.toLowerCase() as Address;
    return {
      ...t.data,
      chainId: t.chainId,
      address: tAddress,
      roi: +(t.data.roi * 100).toFixed(1),
      balance: t.data.balance === null ? null : +t.data.balance.toFixed(),
      profit_loss: t.data.profit_loss === null ? null : +t.data.profit_loss.toFixed(),
      winrate: t.data.winrate === null ? null : +(t.data.winrate * 100).toFixed(1),
      trade_days: Math.ceil(t.data.trade_days),
      volume: +t.data.volume.toFixed(),
      followers: t.followersData.followers,
      fRoi: t.followersData.roi !== null ? +(t.followersData.roi * 100).toFixed(1) : null,
      fWinrate:
        t.followersData.winrate !== null && t.followersData.winrate !== undefined
          ? +(t.followersData.winrate * 100).toFixed(1)
          : null,
      isCopying: !!this.portfolioStore.wallets.find((l) => l.address === t.address),
      isFavorite: this.ct.favorite.includes(tAddress),
      profileName: t.profile_name || '',
      profileImage: t.profile_image || '',
    };
  };

  getRequestFilters(filters: Filters): RequestFilter[] {
    const requestFilters: RequestFilter[] = [];

    const fieldToApiField: Record<FilterField, string> = {
      trades: 'swaps',
      winrate: 'winrate',
      taker: 'taker',
      avg_hold: 'avg_hold',
      avg_entry: 'avg_entry',
    };

    FILTERS_FIELDS.forEach((field) => {
      const value = filters[field];
      const offValue = getFilterOffValue(field);
      const config = FILTER_CONFIGS[field];

      // Skip if filter is at "off" position
      if (value === offValue) return;

      const apiField = fieldToApiField[field];
      const filter: RequestFilter = { field: apiField };

      if (config.type === 'min') {
        // Convert percentage to decimal for winrate and taker
        if (field === 'winrate' || field === 'taker') {
          filter.min = value / 100;
        } else {
          filter.min = value;
        }
      } else {
        // MAX filters: avg_hold (hours), avg_entry (decimal price)
        filter.max = value;
      }
      requestFilters.push(filter);
    });

    return requestFilters;
  }

  setPage = (page: number) => {
    this.page = page;
  };

  applyPage = (page: number) => {
    this.page = page;
    this.fetchTraders();
  };

  setPageSize = (pageSize: number) => {
    this.pageSize = pageSize;
  };

  setPagesCount = (pagesCount: number) => {
    this.pagesCount = pagesCount;
  };

  setSortField = (sortField: SortField) => {
    this.sortField = sortField;
  };

  setSortDirection = (sortDirection: SortDirection) => {
    this.sortDirection = sortDirection;
  };

  setPeriod = (period: Period) => {
    this.period = period;
  };

  setCategory = (category: string | null) => {
    this.category = category;
  };

  get filters() {
    return this.filtersMap[this.ct.chainId][this.period];
  }

  applyLocalStorageFilters = () => {
    const newFiltersMap = toJS(this.filtersMap);
    try {
      const filtersStr = String(localStorage.getItem(LOCAL_STORAGE_KEYS.FILTERS));
      const storageFiltersMap = JSON.parse(filtersStr) as FiltersMap;
      if (!storageFiltersMap) {
        this.filtersMap = INITIAL_FILTERS;
        return;
      }
      CT_CHAINS.forEach((chainId) => {
        PERIODS.forEach((period) => {
          FILTERS_FIELDS.forEach((filterField) => {
            const value = storageFiltersMap[chainId]?.[period]?.[filterField];
            if (typeof value === 'number' && FILTERS_STEPS[period][filterField].includes(value)) {
              newFiltersMap[chainId][period][filterField] = value;
            }
            // else: keep default (OFF) — don't wipe all filters for one bad value
          });
        });
      });
      this.filtersMap = newFiltersMap;
    } catch {
      this.filtersMap = INITIAL_FILTERS;
      localStorage.removeItem(LOCAL_STORAGE_KEYS.FILTERS);
    }
  };

  applyFilters = (filters: Filters) => {
    this.filtersMap[this.ct.chainId][this.period] = filters;
    localStorage.setItem(LOCAL_STORAGE_KEYS.FILTERS, JSON.stringify(this.filtersMap));
  };

  get appliedFiltersNumber() {
    return FILTERS_FIELDS.filter((field) => {
      return this.filters[field] !== getFilterOffValue(field);
    }).length;
  }

  setInputAddress = (address: string | null) => {
    this.inputAddress = address;
  };

  toggleShowFavorite = () => {
    this.showFavorite = !this.showFavorite;
  };

  openCart = () => {
    this.isCartOpen = true;
  };

  closeCart = () => {
    this.isCartOpen = false;
  };

  addToCart = (trader: Trader) => {
    const isExist = this.cart.find((t) => t.address === trader.address);
    if (!isExist) {
      this.cart.push(trader);
    }
  };

  removeFromCart = (traderAddress: Address) => {
    this.cart = this.cart.filter((t) => t.address !== traderAddress);
  };

  clearCart = () => {
    this.cart = [];
  };

  get cartAddresses() {
    return this.cart.map((t) => t.address);
  }
}
