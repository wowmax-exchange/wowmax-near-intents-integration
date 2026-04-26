import {
  QuoteRequest,
  TokenResponse,
  QuoteResponse,
  GetExecutionStatusResponse,
} from '@defuse-protocol/one-click-sdk-typescript';
import axios from 'axios';
import { makeAutoObservable, reaction, runInAction } from 'mobx';
import { toast } from 'react-toastify';

import {
  initialRequestState,
  LOCAL_STORAGE_KEYS,
  SUPPORTED_CHAINS as SUPPORTED_WOWMAX_CHAINS,
} from 'consts';
import {
  API_URL,
  CHAIN_NAME,
  CONTRACT_BY_ASSET,
  CROSS_CHAIN_EVM_CHAINS,
  MOCK_ADDRESS,
  NATIVE_ASSETS,
  SUPPORTED_NOT_EVM,
  SupportedNotEvm,
} from 'consts/crossChain';
import { store } from 'store';
import { TronStore } from 'store/crossChain/chains/TronStore';
import { SwapStore } from 'store/swap/SwapStore';
import { RequestState } from 'types';
import { Chain, ChainId, MutatedQuoteResponse, Token } from 'types/crossChain';
import { bn } from 'utils/BigNumber';
import { addSeparators, googleEvent, setPartialDataToObject } from 'utils/helpers';
import { toastWithExplorer } from 'utils/helpers/crossChain';

import { BitcoinStore } from './chains/BitcoinStore';
import { SolanaStore } from './chains/SolanaStore';
import { changeMessage } from './helpers';
import { CommonStore } from '../common/CommonStore';
import { Web3Store } from '../web3/Web3Store';

export const QUOTE_UPDATE_SEC = 40;

const EXPIRED_MINS: Partial<Record<ChainId, number>> = {
  eth: 30,
  btc: 60,
  tron: 15,
};

const getExpiredMins = (chain: Chain | null): number => {
  const DEFAULT = 15;
  if (!chain) return DEFAULT;
  const defined = EXPIRED_MINS[chain.id];
  if (defined) return defined;
  if (chain.isEVM) return 5;
  return DEFAULT;
};

export class CrossChainStore {
  value = '';
  exactIn = true;
  assetInId: string | null = 'nep141:eth.omft.near'; // ETH on ethereum
  assetOutId: string | null = 'nep141:wrap.near'; // WNEAR on near
  recipient = '';

  tokensResponse: RequestState<TokenResponse[]> = initialRequestState;
  private tokensTimerId: NodeJS.Timer | null = null;

  quoteResponse: RequestState<MutatedQuoteResponse> = initialRequestState;
  private quoteAbortController: AbortController | null = null;
  private quoteTimerId: NodeJS.Timer | null = null;

  checkStatusTimerId: NodeJS.Timer | null = null;
  waitingExpiredTimerId: NodeJS.Timer | null = null;

  isSubmitting = false;
  isWaiting = false;

  tokenSelectField: 'in' | 'out' = 'in';
  isTokenSelectOpen = false;

  constructor(
    private web3: Web3Store,
    private tron: TronStore,
    private bitcoin: BitcoinStore,
    private solana: SolanaStore,
    private swapStore: SwapStore,
    private commonStore: CommonStore
  ) {
    makeAutoObservable(this, {}, { autoBind: true });

    if (typeof window !== 'undefined') {
      try {
        const assetsStr = localStorage.getItem(LOCAL_STORAGE_KEYS.CROSS_CHAIN_TOKENS) || '{}';
        const assets = JSON.parse(assetsStr);
        if (assets.in) {
          this.assetInId = assets.in;
        }
        if (assets.out) {
          this.assetOutId = assets.out;
        }
      } catch {
        localStorage.removeItem(LOCAL_STORAGE_KEYS.CROSS_CHAIN_TOKENS);
      }
    }

    reaction(
      () => ({
        page: this.commonStore.page,
        isCrossChain: this.swapStore.isCrossChain,
      }),
      () => {
        if (this.commonStore.page === 'swap' && this.swapStore.isCrossChain) {
          this.updateTokens();
        } else {
          this.resetQuote();
          this.setValue('');
        }
      }
    );

    reaction(
      () => ({
        value: this.value + this.exactIn,
        assetIn: this.assetIn?.assetId,
        assetOut: this.assetOut?.assetId,
      }),
      () => {
        this.fetchQuote();
      }
    );

    reaction(
      () => this.isSwapping,
      () => {
        if (!this.isSwapping) {
          this.updateQuote();
        }
      }
    );

    reaction(
      () => this.chainOut?.isEVM || this.chainOut?.id,
      () => {
        this.recipient = '';
      }
    );

    reaction(
      () => this.web3.account,
      () => {
        this.recipient = '';
      }
    );
  }

  get evmChainId() {
    return this.chainIn ? CROSS_CHAIN_EVM_CHAINS[this.chainIn.id]?.id : undefined;
  }

  get account() {
    if (this.assetIn?.blockchain === 'tron') return this.tron.account;
    if (this.assetIn?.blockchain === 'btc') return this.bitcoin.account;
    if (this.assetIn?.blockchain === 'sol') return this.solana.account;
    return this.web3.account;
  }

  get tokens(): Token[] | undefined {
    return this.tokensResponse.data?.map((t) => {
      const isNative = t.assetId === NATIVE_ASSETS[t.blockchain];
      return {
        ...t,
        isNative,
        noContractBug: !isNative && !t.contractAddress,
      };
    });
  }

  get chainsMap() {
    const chainsMap = {} as Record<ChainId, Chain>;
    if (!this.tokens) return chainsMap;

    this.tokens.forEach((t) => {
      if (chainsMap[t.blockchain]) return;
      const evmChain = CROSS_CHAIN_EVM_CHAINS[t.blockchain];

      chainsMap[t.blockchain] = {
        id: t.blockchain,
        isEVM: !!evmChain,
        isSupported: !!evmChain || SUPPORTED_NOT_EVM.includes(t.blockchain as SupportedNotEvm),
        isWowmaxSupported: !!evmChain && SUPPORTED_WOWMAX_CHAINS.includes(evmChain.id),
        name: CHAIN_NAME[t.blockchain],
      };
    });

    return chainsMap;
  }

  get chainsIn() {
    return Object.values(this.chainsMap)
      .filter((c) => c.isSupported)
      .sort((a, b) => ((a.name || a.id).toUpperCase() > (b.name || b.id).toUpperCase() ? 1 : -1));
  }

  get chainsOut() {
    return Object.values(this.chainsMap).sort((a, b) =>
      (a.name || a.id).toUpperCase() > (b.name || b.id).toUpperCase() ? 1 : -1
    );
  }

  get assetIn() {
    if (!this.assetInId || !this.tokens) return null;
    const asset = this.tokens.find((t) => t.assetId === this.assetInId);
    if (!asset) return null;
    if (asset.noContractBug) return null;
    if (asset.blockchain === 'btc' && !asset.isNative) return null;
    return asset;
  }

  get assetOut() {
    if (!this.assetOutId || !this.tokens) return null;
    return this.tokens.find((t) => t.assetId === this.assetOutId) || null;
  }

  get chainIn() {
    if (!this.chainsMap || !this.assetIn) return null;
    return this.chainsMap[this.assetIn.blockchain] || null;
  }

  get chainOut() {
    if (!this.chainsMap || !this.assetOut) return null;
    return this.chainsMap[this.assetOut.blockchain] || null;
  }

  get chainOutId() {
    return this.chainOut ? CROSS_CHAIN_EVM_CHAINS[this.chainOut.id]?.id : undefined;
  }

  get amountInView() {
    if (this.exactIn) return addSeparators(this.value);
    if (!this.quote || !this.assetIn) return null;
    let decimals: number | undefined = undefined;
    const price = this.assetIn.price;

    if (price && price >= 0.01) {
      const priceInCents = price * 100;
      decimals = Math.ceil(Math.log10(priceInCents));
    }
    return bn(this.quote.amountIn).toView(this.assetIn.decimals, {
      signs: 10,
      toFixed: decimals || 8,
    });
  }

  get amountOutView() {
    if (!this.exactIn) return addSeparators(this.value);
    if (!this.quote || !this.assetOut) return null;
    let decimals: number | undefined = undefined;
    const price = this.assetOut.price;

    if (price && price >= 0.01) {
      const priceInCents = price * 100;
      decimals = Math.ceil(Math.log10(priceInCents));
    }
    return bn(this.quote.amountOut).toView(this.assetOut.decimals, {
      signs: 10,
      toFixed: decimals || 8,
    });
  }

  get quote() {
    return this.quoteResponse.data?.quote || null;
  }

  get priceImpact() {
    if (!this.quote) return null;
    const { amountInUsd, amountOutUsd } = this.quote;
    return Math.max(((+amountInUsd - +amountOutUsd) / +amountInUsd) * 100, 0);
  }

  get isSwapping() {
    return this.isSubmitting || this.isWaiting;
  }

  setValue = (value: string) => {
    const isValueChanged = !bn(this.value).eq(value);
    if (isValueChanged) {
      this.value = value;
    }
  };

  setExactIn = (exactIn: boolean) => {
    this.exactIn = exactIn;
  };

  setRecipient = (value: string) => {
    this.recipient = value;
  };

  selectToken = (field: 'in' | 'out', tokenId: string | null) => {
    if (field === 'in') {
      if (this.assetOutId === tokenId) {
        this.assetOutId = null;
      }
      this.assetInId = tokenId;
      this.value = '';
    } else {
      if (this.assetInId === tokenId) {
        this.assetInId = null;
      }
      this.assetOutId = tokenId;
    }
    this.saveTokensToLocalStorage();
  };

  flipTokens = () => {
    const temp = this.assetInId;
    const value =
      (this.exactIn ? this.amountOutView : this.amountInView)?.replaceAll(' ', '') || '';
    if (this.chainOut?.isSupported) {
      this.assetInId = this.assetOutId;
      this.value = value;
    } else {
      this.assetInId = null;
      this.value = '';
    }
    this.assetOutId = temp;
    this.saveTokensToLocalStorage();
  };

  saveTokensToLocalStorage = () => {
    localStorage.setItem(
      LOCAL_STORAGE_KEYS.CROSS_CHAIN_TOKENS,
      JSON.stringify({
        in: this.assetInId,
        out: this.assetOutId,
      })
    );
  };

  setTokens = (state: Partial<RequestState<TokenResponse[]>>) => {
    setPartialDataToObject(this.tokensResponse, state);
  };

  get canFetchTokens() {
    return this.commonStore.page === 'swap' && this.swapStore.isCrossChain;
  }

  updateTokens = () => this.fetchTokens(true);

  fetchTokens = async (isUpdating?: boolean) => {
    if (this.isSubmitting) return;
    clearTimeout(this.tokensTimerId || '');
    this.setTokens({ isLoading: false, isError: false });
    if (!isUpdating) this.setTokens({ data: null });
    if (!this.canFetchTokens) return;

    document.removeEventListener('visibilitychange', this.updateTokens as () => void, false);
    if (!this.commonStore.isBrowserTabActive) {
      document.addEventListener('visibilitychange', this.updateTokens as () => void, false);
      return;
    }

    try {
      this.setTokens({ isLoading: true });
      const response = await axios.get<TokenResponse[]>(`${API_URL}/v0/tokens`);
      const data = response.data.map((t) => ({
        ...t,
        contractAddress: t.contractAddress || CONTRACT_BY_ASSET[t.assetId],
      }));
      this.setTokens({ data, isLoading: false });
      // console.log('crossChain tokens', data);
    } catch (err) {
      console.error(err);
      const { t } = this.commonStore;
      toast.error(`${t('An error has occurred.')} ${t('Failed to fetch Cross-chain tokens.')}`);
      this.setTokens({ isError: true, isLoading: false, data: null });
    }
    runInAction(() => {
      this.tokensTimerId = setTimeout(this.updateTokens, 3 * 60 * 1000); // 3 min
    });
  };

  setQuote = (state: Partial<RequestState<QuoteResponse>>) => {
    setPartialDataToObject(this.quoteResponse, state);
  };

  resetQuote = () => {
    this.quoteAbortController?.abort();
    clearTimeout(this.quoteTimerId || '');
    this.quoteResponse = initialRequestState;
  };

  get isNoValue() {
    return !this.value || +this.value === 0 || bn(this.value).isNaN();
  }

  get areFormInputsValid() {
    return !this.isNoValue && !!this.assetIn && !!this.assetOut;
  }

  get canFetchQuote() {
    return (
      this.areFormInputsValid &&
      this.commonStore.page === 'swap' &&
      this.swapStore.isCrossChain &&
      !this.isSwapping
    );
  }

  updateQuote = () => this.fetchQuote({ isUpdating: true });

  fetchQuote = async (params?: { isUpdating?: boolean; dry?: boolean }) => {
    const { isUpdating = false, dry = true } = params || {};
    this.quoteAbortController?.abort();
    clearTimeout(this.quoteTimerId || '');
    this.setQuote({ isLoading: false, isError: false });
    if (!isUpdating) this.setQuote({ data: null });
    if (!this.canFetchQuote) return;

    document.removeEventListener('visibilitychange', this.updateQuote as () => void, false);
    if (!this.commonStore.isBrowserTabActive) {
      document.addEventListener('visibilitychange', this.updateQuote as () => void, false);
      return;
    }

    let quoteResponse: MutatedQuoteResponse | undefined;

    try {
      if (!this.assetIn || !this.assetOut || !this.chainIn || !this.chainOut) return;
      const exactAsset = this.exactIn ? this.assetIn : this.assetOut;
      const mockAccount = MOCK_ADDRESS[this.chainIn?.isEVM ? 'evm' : this.chainIn.id];
      const mockRecipient = MOCK_ADDRESS[this.chainOut?.isEVM ? 'evm' : this.chainOut.id] || 'MOCK';
      const expiredMins = getExpiredMins(this.chainIn) + getExpiredMins(this.chainOut);

      if (dry === false) {
        if (!this.account || !this.recipient) return;
      } else {
        if (!this.account && !mockAccount) return;
        if (!this.recipient && !mockRecipient) return;
      }

      this.setQuote({ isLoading: true });
      runInAction(() => {
        this.quoteAbortController = new AbortController();
      });

      const params: QuoteRequest = {
        dry,
        swapType: QuoteRequest.swapType[this.exactIn ? 'EXACT_INPUT' : 'EXACT_OUTPUT'],
        slippageTolerance: this.swapStore.settings.slippage * 100,
        originAsset: this.assetIn.assetId,
        depositType: QuoteRequest.depositType.ORIGIN_CHAIN,
        destinationAsset: this.assetOut.assetId,
        amount: bn(this.value).toDecimals(exactAsset.decimals).toString(),
        refundTo: this.account || (mockAccount as string),
        refundType: QuoteRequest.refundType.ORIGIN_CHAIN,
        recipient: this.recipient || (mockRecipient as string),
        recipientType: QuoteRequest.recipientType.DESTINATION_CHAIN,
        deadline: new Date(Date.now() + expiredMins * 60 * 1000).toISOString(),
        quoteWaitingTimeMs: 0,
        referral: 'wowmax',
      };

      const response = await axios.post<QuoteResponse>(`${API_URL}/v0/quote`, params, {
        signal: this.quoteAbortController?.signal,
      });
      const data = response.data;
      quoteResponse = data;

      // if (this.exactIn) {
      //   quoteResponse = {
      //     ...data,
      //     quote: {
      //       ...data.quote,
      //       maxAmountIn: '',
      //     },
      //   };
      // } else {
      //   // ATTENTION !!!
      //   quoteResponse = {
      //     ...data,
      //     quote: {
      //       ...data.quote,
      //       amountIn: data.quote.minAmountIn,
      //       minAmountIn: '',
      //       maxAmountIn: data.quote.amountIn,
      //       amountInUsd: bn(data.quote.amountInUsd)
      //         .div(data.quote.amountIn)
      //         .mul(data.quote.minAmountIn)
      //         .toFixed(4),
      //       amountInFormatted: bn(data.quote.minAmountIn)
      //         .fromDecimals(this.assetIn.decimals)
      //         .toString(),
      //     },
      //   };
      // }

      this.setQuote({ data: quoteResponse, isLoading: false });
      console.log('crossChain quote', data);
      // console.log('crossChain quote MUTATED', quoteResponse);
      runInAction(() => {
        this.quoteTimerId = setTimeout(this.updateQuote, QUOTE_UPDATE_SEC * 1000);
      });
    } catch (err: any) {
      if (axios.isCancel(err)) {
        console.log('Request canceled: crossChain quote');
        return;
      }
      console.error(err);
      const { t } = this.commonStore;
      console.log('crossChain quote err', err);
      const message = changeMessage(err.response?.data?.message || '');
      if (message) {
        toast.error(message);
      } else {
        toast.error(
          <>
            <div>
              {t('An error has occurred.')} {t('Failed to fetch quote')}
            </div>
            <div>
              {t('Error')}: {err.message}
            </div>
          </>
        );
      }
      this.setQuote({ isError: true, isLoading: false, data: null });
    }
    return quoteResponse;
  };

  submitHash = async (params: { txHash: string; depositAddress: string }) => {
    try {
      console.log('submit params', params);
      await axios.post(`${API_URL}/v0/deposit/submit`, params);
      this.setIsWaiting(true);
      this.checkStatus(params.depositAddress);
    } catch (err: any) {
      const t = this.commonStore.t;
      toastWithExplorer('error', t('Failed to send transaction hash'), params.depositAddress);
      googleEvent('cross-chain-submit-fail');
    }
    this.setIsSubmitting(false);
  };

  stopCheckingStatus = (depositAddress: string) => {
    clearTimeout(this.checkStatusTimerId || '');
    this.checkStatusTimerId = null;
    const t = store.commonStore.t;
    toastWithExplorer('info', t('The waiting time has expired.'), depositAddress);
    this.setIsWaiting(false);
  };

  checkStatus = async (depositAddress: string, isErrorShown = false) => {
    const t = this.commonStore.t;
    if (!this.waitingExpiredTimerId) {
      const expiredMins = bn.maximum(getExpiredMins(this.chainOut), 15).toNumber();
      runInAction(() => {
        this.waitingExpiredTimerId = setTimeout(() => {
          this.stopCheckingStatus(depositAddress);
        }, expiredMins * 60 * 1000);
      });
    }

    try {
      const response = await axios.get<GetExecutionStatusResponse>(`${API_URL}/v0/status`, {
        params: { depositAddress },
      });
      const data = response.data;

      if (data.status === GetExecutionStatusResponse.status.SUCCESS) {
        const { swapDetails, quoteResponse } = data;
        const { amountIn, amountOut } = swapDetails;
        const { originAsset, destinationAsset } = quoteResponse.quoteRequest;
        const assetIn = this.tokens?.find((t) => t.assetId === originAsset);
        const assetOut = this.tokens?.find((t) => t.assetId === destinationAsset);
        const message =
          assetIn &&
          assetOut &&
          t('You swapped {{tokenIn}} to {{tokenOut}}', {
            tokenIn: `${amountIn ? bn(amountIn).toView(assetIn.decimals) : ''} ${
              assetIn.symbol
            } on ${this.chainsMap[assetIn.blockchain].name || assetIn.blockchain}`,
            tokenOut: `${amountOut ? bn(amountOut).toView(assetOut.decimals) : ''} ${
              assetOut.symbol
            } on ${this.chainsMap[assetOut.blockchain].name || assetOut.blockchain}`,
          }).toString();

        console.log('crossChain status SUCCESS', data);
        toastWithExplorer(
          'success',
          `🎉 ${message || t('Transaction completed successfully!')}`,
          depositAddress
        );
        googleEvent('cross-chain-success');

        this.setValue('');
        clearTimeout(this.waitingExpiredTimerId || '');
        runInAction(() => {
          this.waitingExpiredTimerId = null;
        });
      } else if (data.status === GetExecutionStatusResponse.status.FAILED) {
        console.log('crossChain status FAILED', data);
        toastWithExplorer('error', t('The exchange failed.'), depositAddress);
      } else if (data.status === GetExecutionStatusResponse.status.REFUNDED) {
        console.log('crossChain status REFUNDED', data);
        toastWithExplorer(
          'warning',
          t('The deposit was refunded to your address.'),
          depositAddress
        );
      } else {
        runInAction(() => {
          this.checkStatusTimerId = setTimeout(() => this.checkStatus(depositAddress), 5_000);
        });
        return;
      }
      this.setIsWaiting(false);
    } catch (err: any) {
      console.log('crossChain status error', err);
      if (!isErrorShown) {
        toastWithExplorer('error', t('Failed to fetch exchange status.'), depositAddress);
      }
      runInAction(() => {
        this.checkStatusTimerId = setTimeout(() => this.checkStatus(depositAddress, true), 10_000);
      });
    }
  };

  setIsSubmitting = (isSubmitting: boolean) => {
    this.isSubmitting = isSubmitting;
  };

  setIsWaiting = (isWaiting: boolean) => {
    this.isWaiting = isWaiting;
  };

  openTokenSelect = (field: typeof this.tokenSelectField) => {
    this.tokenSelectField = field;
    setTimeout(() => {
      runInAction(() => {
        this.isTokenSelectOpen = true;
      });
    }, 0);
  };

  closeTokenSelect = () => {
    this.isTokenSelectOpen = false;
  };
}
