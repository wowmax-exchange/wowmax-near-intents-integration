import axios from 'axios';
import { makeAutoObservable, reaction } from 'mobx';
import { isAddress } from 'viem';

import {
  initialRequestState,
  LOCAL_STORAGE_KEYS,
  LOCATION_SEARCH,
  MANTA_X3_EVENT_ADDRESS,
  WOWMAX_API_URL,
} from 'consts';
import { RequestState } from 'types';
import { GamingData, GamingTab, LeaderboardData } from 'types/gaming';
import { setPartialDataToObject } from 'utils/helpers';
import { logError } from 'utils/sentry';

import { CommonStore } from '../common/CommonStore';
import { Web3Store } from '../web3/Web3Store';

export class GamingStore {
  activeTab: GamingTab | null = null;
  boosterPeriod: 'daily' | 'monthly' = 'daily';

  gaming: RequestState<GamingData> = initialRequestState;
  leaderboard: RequestState<LeaderboardData> = initialRequestState;

  constructor(private web3: Web3Store, private commonStore: CommonStore) {
    makeAutoObservable(this, {}, { autoBind: true });

    if (typeof window !== 'undefined') {
      const search = new URLSearchParams(window.location.search);
      const referrer = search.get(LOCATION_SEARCH.REFERRER);
      if (referrer && isAddress(referrer)) {
        localStorage.setItem(LOCAL_STORAGE_KEYS.REFERRER, referrer);
      }
    }

    reaction(
      () => ({
        chainId: this.web3.chainId,
        account: this.web3.account,
      }),
      () => {
        this.resetData();

        if (!this.hasGaming) {
          this.activeTab = null;
        } else {
          this.fetchGaming();

          if (this.activeTab === 'leaderboard') {
            this.activeTab = null;
          }
        }
      }
    );

    reaction(
      () => !!this.activeTab,
      () => {
        if (this.activeTab) {
          this.fetchGaming();
        }
      }
    );

    reaction(
      () => this.activeTab,
      () => {
        if (this.activeTab === 'leaderboard') {
          this.fetchLeaderboard();
        }
      }
    );
  }

  setGaming = (state: Partial<RequestState<GamingData>>) => {
    setPartialDataToObject(this.gaming, state);
  };

  resetData = () => {
    this.gaming = initialRequestState;
    this.leaderboard = initialRequestState;
  };

  fetchGaming = async () => {
    try {
      this.setGaming({ isLoading: true, isError: false });
      const response = await axios.get<GamingData>(
        `${WOWMAX_API_URL}/chains/${this.web3.chainId}/events/experience-points/account/${this.web3.account}`
      );
      this.setGaming({ data: response.data, isLoading: false });
    } catch (err) {
      console.error(err);
      logError({
        message: 'Gaming fetch',
        tag: 'gaming fetch',
      });
      this.setGaming({ isError: true, isLoading: false, data: null });
    }
  };

  setLeaderboard = (state: Partial<RequestState<LeaderboardData>>) => {
    setPartialDataToObject(this.leaderboard, state);
  };

  fetchLeaderboard = async () => {
    try {
      this.setLeaderboard({ isLoading: true, isError: false });

      const response = await axios.get<LeaderboardData>(
        `${WOWMAX_API_URL}/chains/${this.web3.chainId}/events/experience-points/ladder/${this.web3.account}`
      );
      this.setLeaderboard({ data: response.data, isLoading: false });
    } catch (err) {
      console.error(err);
      logError({
        message: 'Gaming fetch leaderboard',
        tag: 'gaming fetch',
      });
      this.setLeaderboard({ isError: true, isLoading: false, data: null });
    }
  };

  openTab = (tab: GamingTab) => {
    this.activeTab = tab;
  };

  closeTab = () => {
    this.activeTab = null;
  };

  setBoosterPeriod = (period: 'daily' | 'monthly') => {
    this.boosterPeriod = period;
  };

  get hasGaming() {
    return !!(MANTA_X3_EVENT_ADDRESS[this.web3.chainId] && this.web3.account);
  }

  get referrer() {
    if (typeof window === 'undefined') return undefined;

    const referrer = localStorage.getItem(LOCAL_STORAGE_KEYS.REFERRER);
    if (
      !this.hasGaming ||
      !referrer ||
      !isAddress(referrer) ||
      this.web3.account?.toLowerCase() === referrer.toLowerCase()
    ) {
      return undefined;
    }
    return referrer;
  }
}
