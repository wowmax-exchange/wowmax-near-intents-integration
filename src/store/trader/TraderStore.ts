import axios from 'axios';
import { makeAutoObservable, reaction, runInAction } from 'mobx';
import { toast } from 'react-toastify';
import { Address } from 'viem';

import { initialRequestState } from 'consts';
import { CT_API_URL, periodsMap } from 'consts/copyTrading';
import { CommonStore } from 'store/common/CommonStore';
import { CopyTradingStore } from 'store/copyTrading/CopyTradingStore';
import { PortfolioStore } from 'store/portfolio/PortfolioStore';
import { TradersStore } from 'store/traders/TradersStore';
import { Period, RequestState } from 'types';
import {
  FollowersResponse,
  TraderResponse,
  TradesResponse,
  ChartsResponse,
} from 'types/copyTrading';
import { setPartialDataToObject } from 'utils/helpers';

export class TraderStore {
  traderAddress: Address | null = null;
  traderResponse: RequestState<TraderResponse> = initialRequestState;
  abortController: AbortController | null = null;
  traderNotExist = false;

  period: Period = 'month';

  followersResponse: RequestState<FollowersResponse> = initialRequestState;
  tradesResponse: RequestState<TradesResponse> = initialRequestState;
  tradesFilter: Address | null = null;
  chartsResponse: RequestState<ChartsResponse> = initialRequestState;

  constructor(
    private ct: CopyTradingStore,
    private commonStore: CommonStore,
    private tradersStore: TradersStore,
    private portfolioStore: PortfolioStore
  ) {
    makeAutoObservable(this, {}, { autoBind: true });

    reaction(
      () => ({
        traderAddress: this.traderAddress,
        page: this.commonStore.page,
      }),
      () => {
        this.resetTrader();
        if (this.commonStore.page === 'trader' && this.traderAddress) {
          this.setPeriod(this.tradersStore.period);
          this.fetchTrader();
        }
      }
    );

    reaction(
      () => this.tradesFilter,
      () => {
        this.resetTrades();
        this.fetchTrades();
      }
    );

    reaction(
      () => this.ct.chainId,
      () => {
        this.resetTrader();
        this.fetchTrader();
      }
    );

    // Reload charts when period changes
    reaction(
      () => this.period,
      () => {
        if (this.traderAddress) {
          this.fetchCharts();
        }
      }
    );
  }

  setTraderAddress = (address: Address | null) => {
    this.traderAddress = address;
  };

  setTraderNotExist = (isNotExist: boolean) => {
    this.traderNotExist = isNotExist;
  };

  setTrader = (state: Partial<RequestState<TraderResponse>>) => {
    setPartialDataToObject(this.traderResponse, state);
  };

  setTrades = (state: Partial<RequestState<TradesResponse>>) => {
    setPartialDataToObject(this.tradesResponse, state);
  };

  setFollowers = (state: Partial<RequestState<FollowersResponse>>) => {
    setPartialDataToObject(this.followersResponse, state);
  };

  setCharts = (state: Partial<RequestState<ChartsResponse>>) => {
    setPartialDataToObject(this.chartsResponse, state);
  };

  resetTrader = () => {
    this.abortController?.abort();
    this.traderResponse = initialRequestState;
    this.followersResponse = initialRequestState;
    this.chartsResponse = initialRequestState;
    this.traderNotExist = false;
    this.resetTrades();
    this.setTradesFilter(null);
  };

  resetTrades = () => {
    this.abortController?.abort();
    this.tradesResponse = initialRequestState;
  };

  get canFetchTrader() {
    return !!this.traderAddress && this.commonStore.page === 'trader';
  }

  fetchTrader = async (isUpdating?: boolean) => {
    this.abortController?.abort();
    this.setTrader({ isLoading: false, isError: false });
    if (!isUpdating) this.setTrader({ data: null });
    if (!this.canFetchTrader) return;

    try {
      this.setTrader({ isLoading: true });
      runInAction(() => {
        this.abortController = new AbortController();
      });

      const response = await axios.get<TraderResponse>(
        `${CT_API_URL}/api/traders/${this.traderAddress}`,
        {
          signal: this.abortController?.signal,
          params: {
            tz: new Date().getTimezoneOffset(),
          },
        }
      );
      const data = response.data;
      this.setTrader({ data, isLoading: false });

      // Fetch trades and charts after trader data is loaded
      this.fetchTrades();
      this.fetchCharts();
    } catch (err: any) {
      if (axios.isCancel(err)) {
        console.log('Request canceled: trader');
        return;
      }
      if (err?.response?.status === 404) {
        this.setTrader({ isLoading: false, isError: false, data: null });
        this.setTraderNotExist(true);
        console.log(`Trader ${this.traderAddress} not exist on ${this.ct.chainId} chain`);
        return;
      }
      console.error(err);
      const { t } = this.commonStore;
      toast.error(`${t('An error has occurred.')} ${t('Failed to fetch trader.')}`);
      this.setTrader({ isLoading: false, isError: true, data: null });
    }
  };

  fetchCharts = async () => {
    if (!this.traderAddress) return;

    try {
      this.setCharts({ isLoading: true });

      const response = await axios.get<ChartsResponse>(
        `${CT_API_URL}/api/traders/${this.traderAddress}/chart`,
        {
          params: {
            period: periodsMap[this.period].caption,
            tz: new Date().getTimezoneOffset(),
          },
        }
      );
      this.setCharts({ data: response.data, isLoading: false });
    } catch (err: any) {
      if (axios.isCancel(err)) return;
      console.error('Failed to fetch charts:', err);
      this.setCharts({ isLoading: false, isError: true });
    }
  };

  get trader() {
    const t = this.traderResponse.data;
    if (!t) return null;

    const traderAddress = this.traderAddress;
    const periodKey = `period_${periodsMap[this.period].caption}` as const;
    const periodData = t.data[periodKey];
    if (!periodData) return null;
    const patterns = periodData.patterns;

    return {
      address: t.address,
      chainId: t.chainId,
      profileName: t.profile_name || '',
      profileImage: t.profile_image || '',
      balance: t.data.balance,
      last_swap: t.data.last_swap,
      trade_days: t.data.trade_days,

      // Period-specific data
      profit_loss: periodData.profit_loss,
      roi: periodData.roi !== null ? periodData.roi * 100 : null,
      swaps: periodData.swaps,
      winrate: periodData.winrate !== null ? Math.round(periodData.winrate * 100) : null,
      volume: periodData.volume,

      // Patterns data
      takerRatio:
        t.data.taker_ratio !== null && t.data.taker_ratio !== undefined
          ? Math.round(t.data.taker_ratio * 100)
          : null,
      holdsFor: patterns?.holds_for ?? null,
      dumpsAsap:
        patterns?.dumps_asap !== null && patterns?.dumps_asap !== undefined
          ? Math.round(patterns.dumps_asap * 100)
          : null,
      avgHold: patterns?.avg_hold ?? null,
      avgEntry: patterns?.avg_entry ?? null,

      // Charts (convert ROI to percentage)
      roi_chart: periodData.roi_chart.map(([value, time]) => [value, time] as [number, string]),
      profit_loss_chart: periodData.profit_loss_chart,
      f_roi_chart: this.chartsResponse.data?.f_roi_chart || null,

      // Positions
      positions: t.data.positions,

      // Followers data
      followers: periodData.followers_count ?? t.followersData.followers,
      fPnl:
        periodData.followers_pnl !== null && periodData.followers_pnl !== undefined
          ? +periodData.followers_pnl.toFixed(2)
          : t.followersData.pnl !== null
          ? +t.followersData.pnl.toFixed(2)
          : null,
      fRoi:
        periodData.followers_roi !== null && periodData.followers_roi !== undefined
          ? +(periodData.followers_roi * 100).toFixed(1)
          : t.followersData.roi !== null
          ? +(t.followersData.roi * 100).toFixed(1)
          : null,
      fWinrate:
        periodData.followers_winrate !== null && periodData.followers_winrate !== undefined
          ? Math.round(periodData.followers_winrate * 100)
          : null,
      fAum: t.followersData.aum !== null ? +t.followersData.aum.toFixed(2) : null,

      // Other
      tracking: t.tracking,
      isFavorite: this.ct.favorite.includes(t.address.toLowerCase() as Address),
      isCopying:
        !!traderAddress &&
        !!this.portfolioStore.wallets.find(
          (w) => w.address.toLowerCase() === traderAddress.toLowerCase()
        ),
    };
  }

  get canFetchTrades() {
    return !!this.trader &&
      !this.traderResponse.isLoading &&
      !this.tradesResponse.isLoading &&
      !this.tradesResponse.isError &&
      this.tradesResponse.data
      ? this.tradesResponse.data?.page < this.tradesResponse.data?.pages_count
      : true;
  }

  fetchTrades = async (page: number = 1) => {
    this.abortController?.abort();
    this.setTrades({ isLoading: false, isError: false });
    if (!this.canFetchTrades) return;
    const { page_size = 20, pages_count = null } = this.tradesResponse.data || {};
    if (pages_count !== null && page > pages_count) return;

    try {
      this.setTrades({ isLoading: true });
      runInAction(() => {
        this.abortController = new AbortController();
      });

      const response = await axios.get<TradesResponse>(
        `${CT_API_URL}/api/traders/${this.traderAddress}/trades`,
        {
          params: {
            page,
            page_size,
            token: this.tradesFilter,
          },
          signal: this.abortController?.signal,
        }
      );
      const data = response.data;
      const initialValues = this.tradesResponse.data?.values;
      const values =
        page === 1 || !initialValues ? data.values : [...initialValues, ...data.values];

      this.setTrades({ isLoading: false, data: { ...data, values } });
    } catch (err) {
      if (axios.isCancel(err)) {
        console.log('Request canceled: trades');
      } else {
        console.error(err);
        const { t } = this.commonStore;
        toast.error(`${t('An error has occurred.')} ${t('Failed to fetch trades.')}`);
        this.setTrades({ isLoading: false, isError: true });
      }
    }
  };

  setPeriod = (period: Period) => {
    this.period = period;
  };

  setTradesFilter = (token: Address | null) => {
    this.tradesFilter = token;
  };
}
