import { RampInstantSDK } from '@ramp-network/ramp-instant-sdk';
import axios from 'axios';
import dayjs from 'dayjs';
import { makeAutoObservable, reaction, runInAction, when } from 'mobx';
import { Address } from 'viem';

import {
  ALL_TOKENS,
  CHAINS,
  CHAIN_BY_ID,
  LOCALES,
  LOCAL_STORAGE_KEYS,
  NATIVE_TOKENS,
  PREVIOUS_ROUTER_ADDRESSES,
  ROUTER_ADDRESSES,
  SUPPORTED_CHAINS,
  WOWMAX_API_URL,
  WRAPPED_NATIVE_TOKENS,
  addTokenToConsts,
  removeCustomTokenFromConsts,
} from 'consts';
import { Web3Store } from 'store/web3/Web3Store';
import { ThemeMode } from 'styles/theme/types';
import { Lang, Page, TokenInfo } from 'types';
import { isDefined, isValidSwapToken } from 'utils/helpers';
import { getLocaleText } from 'utils/i18n';
import { LocaleKey } from 'utils/i18n/types';
import { logError } from 'utils/sentry';

import {
  DEFAULT_RAMP_ASSET,
  ON_RAMP_CHAIN,
  OFF_RAMP_CHAIN,
  RAMP_API_KEY,
  CHAIN_ID_BY_RAMP_CHAIN,
  INITIAL_FIXED_TOKENS,
} from './consts';
import { getFixedTokens, saveCustomTokens, saveFixedTokens } from './helpers';

const EMPTY_AVAILABLE_ASSETS: Record<number, string[]> = {};

const initialPricesMap: Record<number, Record<Address, string>> = {};
SUPPORTED_CHAINS.forEach((c) => {
  initialPricesMap[c] = {};
});

Object.values(CHAINS).forEach((chain) => {
  EMPTY_AVAILABLE_ASSETS[chain.id] = [];
});

const UPDATE_PRICES_SEC = 5 * 60; // 5 min

const MOBILE_WIDTH = 600;

const TABLET_WIDTH = 1000;

const getTokens = (chainId: number) => ALL_TOKENS[chainId].filter(isValidSwapToken);

export class CommonStore {
  page: Page = 'unknown';
  appDidMount: boolean = false;
  themeMode: ThemeMode = 'light';
  lang: Lang = 'en';
  isMobile: boolean = false; // be careful with ssr
  isTablet: boolean = false; // be careful with ssr
  isBrowserTabActive = true;
  isNoInternet = false;

  tokens: TokenInfo[] = getTokens(this.web3.chainId);
  fixedTokens: Address[] = INITIAL_FIXED_TOKENS[this.web3.chainId];

  pricesMap: Record<number, Record<Address, string>> = initialPricesMap;
  private pricesTimerId: NodeJS.Timer | null = null;
  private availableRampAssets = EMPTY_AVAILABLE_ASSETS;

  isConnectWalletModalOpen = false;
  isFooterMenuOpen = false;
  isMarqueeHidden = false;
  requestingChainId: null | number = null;

  constructor(private web3: Web3Store) {
    makeAutoObservable(this, {}, { autoBind: true });

    if (typeof window !== 'undefined') {
      this.fixedTokens = getFixedTokens(this.web3.chainId);
      this.isMarqueeHidden = localStorage.getItem(LOCAL_STORAGE_KEYS.IS_MARQUEE_HIDDEN) === 'true';

      window.addEventListener('resize', () => {
        runInAction(() => {
          this.isMobile = window.innerWidth <= MOBILE_WIDTH;
          this.isTablet = window.innerWidth <= TABLET_WIDTH;
          if (!this.isTablet) {
            this.isFooterMenuOpen = false;
          }
        });
      });
      this.isMobile = window.innerWidth <= MOBILE_WIDTH;
      this.isTablet = window.innerWidth <= TABLET_WIDTH;

      document.addEventListener(
        'visibilitychange',
        () => {
          runInAction(() => {
            this.isBrowserTabActive = document.visibilityState !== 'hidden';
          });
        },
        false
      );
    }

    when(
      () => this.appDidMount,
      () => {
        this.checkSwapRouterContracts();
        // this.fetchAvailableRampAssets();

        const lang = localStorage.getItem(LOCAL_STORAGE_KEYS.LANG) as Lang;
        if (LOCALES.includes(lang)) {
          this.setLang(lang);
        }
      }
    );

    reaction(
      () => this.web3.chainId,
      (chainId) => {
        this.tokens = getTokens(chainId);
        this.fixedTokens = getFixedTokens(chainId);

        clearTimeout(this.pricesTimerId || '');
        this.pricesTimerId = null;
      }
    );

    reaction(
      () => Object.values(this.web3.balances).length,
      (balancesLength) => {
        // 1. First wait for balances
        // 2. Take tokens with non-zero + wrapped (for wrapUnwrap)
        // 3. If needed fetch prices
        // It's needed to reduce tokens amount in prices query.
        // Prices for swap form we also take from wowmaxResult.

        // > 2 means native + others
        const isBalancesReady = balancesLength > 2;

        if (!isBalancesReady || this.web3.isDevnet) {
          clearTimeout(this.pricesTimerId || '');
          this.pricesTimerId = null;
          return;
        }
        if (this.pricesTimerId === null) {
          this.fetchPrices();
        }
      }
    );
  }

  // get t() {
  //   return (key: LocaleKey | undefined, values?: Record<string, React.ReactNode>) =>
  //     key ? getLocaleText(this.lang, key, values) : '';
  // }

  get t() {
    return (key: string | undefined, values?: Record<string, React.ReactNode>) =>
      key ? getLocaleText(this.lang, key as LocaleKey, values) : '';
  }

  get prices() {
    return this.pricesMap[this.web3.chainId];
  }

  setLang = (lang: Lang) => {
    this.lang = lang;
    dayjs.locale(lang);
    localStorage.setItem(LOCAL_STORAGE_KEYS.LANG, lang);
  };

  setPage = (page: Page) => {
    this.page = page;
  };

  setAppMounted = () => {
    this.appDidMount = true;
  };

  fetchPrices = async () => {
    clearTimeout(this.pricesTimerId || '');
    const chainId = this.web3.chainId;
    const prices: Record<Address, string> = {};

    try {
      const native = this.web3.nativeToken.address;
      const wrappedNative = this.web3.wrappedNativeToken.address;

      const tokens = [
        ...Object.entries(this.web3.balances)
          .filter(
            ([address, balance]) =>
              balance !== undefined &&
              balance !== '0' &&
              address !== native &&
              address !== wrappedNative
          )
          .map(([address]) => address),
        wrappedNative,
      ];

      const result = await axios.post<{ Address: Address; Price: number }[]>(
        `${WOWMAX_API_URL}/chains/${chainId}/prices`,
        {
          baseTokens: tokens,
        }
      );

      result.data.forEach((t) => {
        prices[t.Address] = t.Price.toString();
        if (t.Address === wrappedNative) {
          prices[native] = t.Price.toString();
        }
      });
    } catch (err) {
      if (axios.isCancel(err)) {
        console.log('Request canceled: prices');
      } else {
        console.error(err);
      }
    }

    runInAction(() => {
      this.pricesMap[chainId] = { ...this.prices, ...prices };
      this.pricesTimerId = setTimeout(this.fetchPrices, UPDATE_PRICES_SEC * 1000);
    });
    // console.log('prices', this.web3.chainId, prices);
  };

  updatePrice = (chainId: number, address: Address, price: string | null) => {
    if (!price) {
      delete this.pricesMap[chainId][address];
    } else {
      this.pricesMap[chainId][address] = price;
      const native = NATIVE_TOKENS[chainId].address;
      const wrapped = WRAPPED_NATIVE_TOKENS[chainId].address;
      if (address === native) {
        this.pricesMap[chainId][wrapped] = price;
      } else if (address === wrapped) {
        this.pricesMap[chainId][native] = price;
      }
    }
  };

  get customTokens() {
    return this.tokens.filter((t) => t.tags?.includes('custom'));
  }

  addCustomToken = (token: TokenInfo) => {
    addTokenToConsts(token, true);
    this.tokens = [...this.tokens, token];
    saveCustomTokens(this.web3.chainId, this.customTokens);
    this.addFixedToken(token.address);
  };

  removeCustomToken = (token: TokenInfo) => {
    removeCustomTokenFromConsts(token);
    this.tokens = this.tokens.filter((t) => t.address !== token.address);
    saveCustomTokens(this.web3.chainId, this.customTokens);
    this.removeFixedToken(token.address);
  };

  addFixedToken = (address: Address) => {
    this.fixedTokens = [...this.fixedTokens, address];
    saveFixedTokens(this.web3.chainId, this.fixedTokens);
  };

  removeFixedToken = (address: Address) => {
    this.fixedTokens = this.fixedTokens.filter((t) => t !== address);
    saveFixedTokens(this.web3.chainId, this.fixedTokens);
  };

  openConnectWalletModal = () => {
    this.isConnectWalletModalOpen = true;
  };

  closeConnectWalletModal = () => {
    this.isConnectWalletModalOpen = false;
  };

  openFooterMenu = () => {
    this.isFooterMenuOpen = true;
  };

  closeFooterMenu = () => {
    this.isFooterMenuOpen = false;
  };

  showMarquee = () => {
    this.isMarqueeHidden = false;
    localStorage.removeItem(LOCAL_STORAGE_KEYS.IS_MARQUEE_HIDDEN);
  };

  hideMarquee = () => {
    this.isMarqueeHidden = true;
    localStorage.setItem(LOCAL_STORAGE_KEYS.IS_MARQUEE_HIDDEN, 'true');
  };

  setThemeMode = (themeMode: ThemeMode) => {
    this.themeMode = themeMode;
    window.localStorage.setItem(LOCAL_STORAGE_KEYS.THEME_MODE, themeMode);
  };

  setRequestingChainId = (chainId: number | null) => {
    this.requestingChainId = chainId;
  };

  handleNoInternet = () => {
    this.isNoInternet = true;
    this.setPage('unknown');
  };

  buyOrSellFiat = () => {
    const onRampChain = ON_RAMP_CHAIN[this.web3.chainId];
    const offRampChain = OFF_RAMP_CHAIN[this.web3.chainId];

    const rampChain = onRampChain || offRampChain || undefined;
    const assets = rampChain && this.availableRampAssets[this.web3.chainId].join(',');
    const defaultAsset = rampChain && `${rampChain}_${DEFAULT_RAMP_ASSET[this.web3.chainId]}`;

    const enabledFlows = [onRampChain && 'ONRAMP', offRampChain && 'OFFRAMP'].filter(isDefined);

    new RampInstantSDK({
      hostAppName: 'WOWMAX',
      hostLogoUrl: `${window.location.origin}/images/wowmaxLogo.png`,
      hostApiKey: RAMP_API_KEY,
      variant: this.isMobile ? 'mobile' : 'desktop',
      enabledFlows: enabledFlows as ('ONRAMP' | 'OFFRAMP')[],
      userAddress: this.web3.account,
      swapAsset: assets,
      offrampAsset: assets,
      defaultAsset,
    }).show();
  };

  private fetchAvailableRampAssets = async () => {
    let userIp: string | undefined;

    try {
      const userIpResult = await axios.get<string>('https://api.ipify.org');
      userIp = userIpResult.data;
    } catch (err) {
      console.log('userIp error', err);
    }

    try {
      const response = await axios.get<{ assets: { chain: string; symbol: string }[] }>(
        `https://api.ramp.network/api/host-api/v3/assets`,
        {
          params: {
            hostApiKey: RAMP_API_KEY,
            userIp,
            withDisabled: false,
          },
        }
      );
      const availableChains = Object.keys(CHAIN_ID_BY_RAMP_CHAIN);

      response.data.assets.forEach((asset) => {
        if (availableChains.includes(asset.chain)) {
          runInAction(() =>
            this.availableRampAssets[CHAIN_ID_BY_RAMP_CHAIN[asset.chain]].push(
              `${asset.chain}_${asset.symbol}`
            )
          );
        }
      });
    } catch (err: any) {
      console.log('ramp assets error', err);
      logError({ tag: 'ramp', message: err.message });
    }
  };

  get canBuyOrSellFiat() {
    return (
      (!!ON_RAMP_CHAIN[this.web3.chainId] || !!OFF_RAMP_CHAIN[this.web3.chainId]) &&
      this.availableRampAssets[this.web3.chainId].length > 0
    );
  }

  checkSwapRouterContracts = async () => {
    try {
      const response = await axios.get<{ id: number; wowmaxRouter: Address }[]>(
        `${WOWMAX_API_URL}/chains`
      );
      response.data.forEach((chain) => {
        if (ROUTER_ADDRESSES[chain.id] !== chain.wowmaxRouter) {
          PREVIOUS_ROUTER_ADDRESSES[chain.id] = ROUTER_ADDRESSES[chain.id];
          ROUTER_ADDRESSES[chain.id] = chain.wowmaxRouter;
          console.log(`Router changed on ${CHAIN_BY_ID[chain.id].name}`);
        }
      });
      // eslint-disable-next-line no-empty
    } catch {}
  };
}
