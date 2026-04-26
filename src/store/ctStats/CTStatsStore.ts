import axios from 'axios';
import { makeAutoObservable, reaction, runInAction } from 'mobx';
import { toast } from 'react-toastify';
import { isAddress } from 'viem';

import { initialRequestState, LOCAL_STORAGE_KEYS } from 'consts';
import { CT_API_URL } from 'consts/copyTrading';
import { CommonStore } from 'store/common/CommonStore';
import { CopyTradingStore } from 'store/copyTrading/CopyTradingStore';
import { RequestState } from 'types';
import { Status, TransactionsResponse } from 'types/ctStats';
import { setPartialDataToObject } from 'utils/helpers';

export class CTStatsStore {
  hasStatsAuth = false;

  transactionsResponse: RequestState<TransactionsResponse> = initialRequestState;
  abortController: AbortController | null = null;
  private timerId: NodeJS.Timer | null = null;

  page = 1;
  pageSize = 20;
  pagesCount = 1;
  traderFilter = '';
  statusFilter: Status | null = null;
  from: Date | null = null;
  to: Date | null = null;

  constructor(private ct: CopyTradingStore, private commonStore: CommonStore) {
    makeAutoObservable(this, {}, { autoBind: true });

    if (typeof window !== 'undefined') {
      this.hasStatsAuth = !!localStorage.getItem(LOCAL_STORAGE_KEYS.HAS_STATS_AUTH);
    }

    reaction(
      () => ({
        page: this.commonStore.page,
        chainId: this.ct.chainId,
      }),
      () => {
        this.fetchTransactions();
      }
    );
  }

  setTransactions = (state: Partial<RequestState<TransactionsResponse>>) => {
    setPartialDataToObject(this.transactionsResponse, state);
  };

  get canFetchTransaction() {
    return this.hasStatsAuth && this.commonStore.page === 'ct-statistics';
  }

  async fetchTransactions(isUpdating?: boolean) {
    this.abortController?.abort();
    clearTimeout(this.timerId || '');
    this.setTransactions({ isLoading: false, isError: false });
    if (!isUpdating) this.setTransactions({ data: null });
    if (!this.canFetchTransaction) return;

    try {
      this.setTransactions({ isLoading: true });
      runInAction(() => {
        this.abortController = new AbortController();
      });

      const response = await axios.get<TransactionsResponse>(
        `${CT_API_URL}/chains/${this.ct.chainId}/transactions`,
        {
          params: {
            leader: isAddress(this.traderFilter) ? this.traderFilter : undefined,
            pageNumber: this.page,
            pageSize: this.pageSize,
            timestampFrom: this.from?.getTime(),
            timestampTo: this.to?.getTime(),
            status: this.statusFilter,
          },
          signal: this.abortController?.signal,
        }
      );
      const data = response.data;
      this.setTransactions({ isLoading: false, isError: false, data });

      runInAction(() => {
        this.page = +data.page;
        this.pageSize = +data.pageSize;
        this.pagesCount = data.pagesCount;
      });
    } catch (err) {
      if (axios.isCancel(err)) {
        console.log('Request canceled: traders');
      } else {
        console.error(err);
        const { t } = this.commonStore;
        toast.error(`${t('An error has occurred.')} ${t('Failed to fetch transactions.')}`);
        this.setTransactions({ isError: true, isLoading: false, data: null });
      }
    }
  }

  get transactions() {
    if (!this.transactionsResponse.data) return null;
    return this.transactionsResponse.data.values;
  }

  applyPage = (page: number) => {
    this.page = page;
    this.fetchTransactions();
  };

  applyPageSize = (pageSize: number) => {
    this.pageSize = pageSize;
    this.page = 1;
    this.fetchTransactions();
  };

  applyTraderFilter = (newFilter: string) => {
    const oldFilter = this.traderFilter;
    this.traderFilter = newFilter;
    if (
      (isAddress(oldFilter) && !isAddress(newFilter)) ||
      (!isAddress(oldFilter) && isAddress(newFilter))
    ) {
      this.page = 1;
      this.fetchTransactions();
    }
  };

  login = () => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.HAS_STATS_AUTH, '1');
    this.hasStatsAuth = true;
    this.fetchTransactions();
  };

  applyTime = (from: Date | null, to: Date | null) => {
    this.from = from;
    this.to = to;
    this.fetchTransactions();
  };

  applyStatusFilter = (status: Status | null) => {
    this.statusFilter = status;
    this.fetchTransactions();
  };
}
