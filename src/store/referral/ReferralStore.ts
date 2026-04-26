import { getWalletClient } from '@wagmi/core';
import axios from 'axios';
import { makeAutoObservable, reaction, runInAction } from 'mobx';
import { toast } from 'react-toastify';
import { Address } from 'viem';

import { initialRequestState, LOCAL_STORAGE_KEYS } from 'consts';
import { CT_API_URL } from 'consts/copyTrading';
import { web3Config } from 'core/web3Config';
import { CommonStore } from 'store/common/CommonStore';
import { CopyTradingStore } from 'store/copyTrading/CopyTradingStore';
import { Web3Store } from 'store/web3/Web3Store';
import { RequestState } from 'types';
import { ReferralLink, ReferralResponse, Withdrawal } from 'types/copyTrading';
import { setPartialDataToObject } from 'utils/helpers';
import { handleWeb3Error } from 'utils/helpers/handleError';

import { messageToSign } from './consts';
export class ReferralStore {
  referrerId: string | null = null;
  signatureMap: Record<Address, string> | null = null;

  referral: RequestState<ReferralResponse> = initialRequestState;
  referralAbortController: AbortController | null = null;
  private referralTimerId: NodeJS.Timer | null = null;

  isCreating = false;
  linkToRemove: ReferralLink | null = null;

  isWithdrawalsOpen = false;
  withdrawals: RequestState<Withdrawal[]> = initialRequestState;

  constructor(
    private ct: CopyTradingStore,
    private web3: Web3Store,
    private commonStore: CommonStore
  ) {
    makeAutoObservable(this, {}, { autoBind: true });

    if (typeof window !== 'undefined') {
      try {
        const signatureMapStr = localStorage.getItem(LOCAL_STORAGE_KEYS.REFERRAL_SIGNATURE) || '{}';
        const signatureMap = JSON.parse(signatureMapStr);
        if (typeof signatureMap !== 'object') throw new Error();
        this.signatureMap = signatureMap;
      } catch {
        localStorage.removeItem(LOCAL_STORAGE_KEYS.REFERRAL_SIGNATURE);
      }

      const referrer = localStorage.getItem(LOCAL_STORAGE_KEYS.CT_REFERRER);
      if (referrer && ReferralStore.isValidReferrer(referrer)) {
        this.referrerId = referrer;
      } else {
        localStorage.removeItem(LOCAL_STORAGE_KEYS.CT_REFERRER);
      }
    }

    reaction(
      () => ({
        signature: this.signature,
        chainId: this.ct.chainId,
        account: this.web3.account,
      }),
      () => {
        if (this.signature) {
          this.fetchReferral();
        } else {
          this.referral = initialRequestState;
        }
      }
    );

    reaction(
      () => this.commonStore.page,
      () => {
        if (!this.referral.data || !this.referralAbortController) {
          this.fetchReferral(true);
        }
      }
    );

    reaction(
      () => this.isWithdrawalsOpen,
      () => {
        if (!this.withdrawals.data) {
          this.fetchWithdrawals();
        }
      }
    );
  }

  get signature() {
    return this.signatureMap && this.web3.account
      ? this.signatureMap[this.web3.account] || null
      : null;
  }

  static isValidReferrer = (str: string) => {
    if (str.length !== 8) return false;
    const regex = /^[a-z0-9]+$/i;
    return regex.test(str);
  };

  login = async () => {
    if (!this.web3.account) return;
    try {
      const walletClient = await getWalletClient(web3Config);
      const signature = await walletClient.signMessage({ message: messageToSign });

      const signatureMap = { ...(this.signatureMap || {}) };
      signatureMap[this.web3.account] = signature;

      localStorage.setItem(LOCAL_STORAGE_KEYS.REFERRAL_SIGNATURE, JSON.stringify(signatureMap));
      runInAction(() => {
        this.signatureMap = signatureMap;
      });
    } catch (err) {
      handleWeb3Error({ err, source: 'referral signMessage', shouldLog: false });
    }
  };

  logout = () => {
    if (!this.signatureMap || !this.web3.account) return;
    delete this.signatureMap[this.web3.account];
    localStorage.setItem(LOCAL_STORAGE_KEYS.REFERRAL_SIGNATURE, JSON.stringify(this.signatureMap));
  };

  get headers() {
    return {
      'x-address': this.web3.account,
      'x-signature': this.signature,
    };
  }

  setReferral = (state: Partial<RequestState<ReferralResponse>>) => {
    setPartialDataToObject(this.referral, state);
  };

  get canFetchReferral() {
    return this.signature && this.web3.account && this.commonStore.page === 'referral';
  }

  fetchReferral = async (isUpdating?: boolean) => {
    this.referralAbortController?.abort();
    clearTimeout(this.referralTimerId || '');
    this.setReferral({ isLoading: false, isError: false });
    if (!isUpdating) this.setReferral({ data: null });
    if (!this.canFetchReferral) return;

    try {
      this.setReferral({ isLoading: true });
      runInAction(() => {
        this.referralAbortController = new AbortController();
      });

      const response = await axios.get<ReferralResponse>(
        `${CT_API_URL}/chains/${this.ct.chainId}/referral/v1`,
        {
          headers: this.headers,
          signal: this.referralAbortController?.signal,
        }
      );
      const data = response.data;
      this.setReferral({ data, isLoading: false });
      console.log('referral', data);

      runInAction(() => {
        this.referralTimerId = setTimeout(() => this.fetchReferral(true), 5 * 60 * 1000);
      });
    } catch (err: any) {
      if (axios.isCancel(err)) {
        console.log('Request canceled: portfolio');
        return;
      }
      console.error(err);
      const { t } = this.commonStore;
      if (err?.response?.status === 401) {
        toast.error(t('Authorization error.'));
        this.logout();
      } else {
        toast.error(
          `${t('An error has occurred.')} ${t('Failed to fetch referral program data.')}`
        );
      }
      this.setReferral({ isLoading: false, isError: true, data: null });
    }
  };

  createLink = async () => {
    let isSuccess = false;
    runInAction(() => (this.isCreating = true));
    try {
      const response = await axios.post<ReferralLink>(
        `${CT_API_URL}/chains/${this.ct.chainId}/referral/v1/link`,
        undefined,
        {
          headers: this.headers,
        }
      );
      const data = response.data;
      if (this.referral.data) {
        this.setReferral({
          data: { ...this.referral.data, links: [...this.referral.data.links, data] },
        });
      }
      isSuccess = true;
    } catch (err) {
      console.error(err);
      const { t } = this.commonStore;
      toast.error(`${t('An error has occurred.')} ${t('Failed to create referral link.')}`);
    } finally {
      runInAction(() => (this.isCreating = false));
    }
    return isSuccess;
  };

  getLinkTitle = (link: ReferralLink) => (link.title === 'Untitled' ? '' : link.title);

  editLink = async (link: ReferralLink, newTitle: string) => {
    let isSuccess = false;
    try {
      await axios.put<undefined>(
        `${CT_API_URL}/chains/${this.ct.chainId}/referral/link/${link.uid}`,
        {
          title: newTitle,
        },
        {
          headers: this.headers,
        }
      );
      if (this.referral.data) {
        this.setReferral({
          data: {
            ...this.referral.data,
            links: this.referral.data.links.map((l) =>
              l.uid === link.uid ? { ...l, title: newTitle } : l
            ),
          },
        });
      }
      const { t } = this.commonStore;
      toast.success(t(`The link name was changed!`));
      isSuccess = true;
    } catch (err) {
      console.error(err);
      const { t } = this.commonStore;
      toast.error(`${t('An error has occurred.')} ${t('Failed to edit referral link.')}`);
    }
    return isSuccess;
  };

  removeLink = async () => {
    if (!this.linkToRemove) return false;
    const linkId = this.linkToRemove.uid;
    let isSuccess = false;
    try {
      await axios.delete<undefined>(
        `${CT_API_URL}/chains/${this.ct.chainId}/referral/link/${linkId}`,
        {
          headers: this.headers,
        }
      );
      if (this.referral.data) {
        this.setReferral({
          data: {
            ...this.referral.data,
            links: this.referral.data.links.filter((l) => l.uid !== linkId),
          },
        });
      }
      isSuccess = true;
    } catch (err) {
      console.error(err);
      const { t } = this.commonStore;
      toast.error(`${t('An error has occurred.')} ${t('Failed to remove referral link.')}`);
    }
    return isSuccess;
  };

  setLinkToRemove = (link: ReferralLink | null) => {
    this.linkToRemove = link;
  };

  getLinkUrl = (link: ReferralLink) => {
    return `https://app.wowmax.exchange/cashback/${link.uid}`;
  };

  setWithdrawals = (state: Partial<RequestState<Withdrawal[]>>) => {
    setPartialDataToObject(this.withdrawals, state);
  };

  fetchWithdrawals = async (isUpdating?: boolean) => {
    this.setWithdrawals({ isLoading: false, isError: false });
    if (!isUpdating) this.setWithdrawals({ data: null });
    if (!this.canFetchReferral || !this.referral.data) return;

    if (this.referral.data?.earn.withdrawals === 0) {
      this.setWithdrawals({ data: [] });
      return;
    }

    try {
      this.setWithdrawals({ isLoading: true });

      const response = await axios.get<Withdrawal[]>(
        `${CT_API_URL}/chains/${this.ct.chainId}/referral/withdrawal`,
        {
          headers: this.headers,
        }
      );
      const data = response.data;
      this.setWithdrawals({ data, isLoading: false });
    } catch (err) {
      console.error(err);
      const { t } = this.commonStore;
      toast.error(`${t('An error has occurred.')} ${t('Failed to fetch withdrawals.')}`);
      this.setWithdrawals({ isLoading: false, isError: true, data: null });
    }
  };

  openWithdrawals = () => {
    this.isWithdrawalsOpen = true;
  };

  closeWithdrawals = () => {
    this.isWithdrawalsOpen = false;
  };

  setReferrer = (referrerId: string) => {
    this.referrerId = referrerId;
    localStorage.setItem(LOCAL_STORAGE_KEYS.CT_REFERRER, referrerId);
  };
}
