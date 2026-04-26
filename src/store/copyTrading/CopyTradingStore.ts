import axios from 'axios';
import { makeAutoObservable, reaction, runInAction, when } from 'mobx';
import { toast } from 'react-toastify';
import { Address, zeroAddress } from 'viem';

import { NATIVE_TOKENS, TOKEN_BY_ADDRESS, WOWMAX_API_URL, WRAPPED_NATIVE_TOKENS } from 'consts';
import {
  CT_API_URL,
  CT_CHAINS,
  CT_PAGES,
  DEFAULT_CT_CHAIN_ID,
  CT_STABLES,
  GECKO_ID,
  MEME_API_URL,
} from 'consts/copyTrading';
import { CommonStore } from 'store/common/CommonStore';
import { Web3Store } from 'store/web3/Web3Store';
import { TokenInfo } from 'types';
import {
  Contract,
  CTToken,
  PriceResponse,
  TxModalState,
  StarResponse,
  UserStarsResponse,
} from 'types/copyTrading';

type GeckoTerminalPriceResponse = {
  data: {
    attributes: {
      token_prices: {
        [address: Address]: string;
      };
    };
  };
};

const DEFAULT_TX: TxModalState = {
  isOpen: false,
  action: null,
  status: 'idle',
  txHash: null,
  error: null,
  affectedWallets: [],
};

const MAX_FAVORITE = 100;

const initialTokensMap: Record<number, Record<Address, CTToken>> = {};
CT_CHAINS.forEach((c) => (initialTokensMap[c] = {}));

const initialFavoriteMap: Record<number, Address[]> = {};
CT_CHAINS.forEach((c) => (initialFavoriteMap[c] = []));

export class CopyTradingStore {
  chainId: number = DEFAULT_CT_CHAIN_ID;

  contractsMap: Record<number, Contract> | null = null;
  tokensMap = initialTokensMap;
  favoriteMap = initialFavoriteMap;
  favoriteLoading = false;

  txModal = DEFAULT_TX;

  constructor(private web3: Web3Store, private commonStore: CommonStore) {
    makeAutoObservable(this, {}, { autoBind: true });

    when(
      () => this.isCopyTradingPage,
      () => {
        this.fetchContracts();
        this.fetchCtTokenPrice();
      }
    );

    // Load favorites when wallet connects
    reaction(
      () => this.web3.account,
      (address) => {
        if (address) {
          this.fetchUserStars(address);
        } else {
          // Clear favorites when wallet disconnects
          CT_CHAINS.forEach((c) => (this.favoriteMap[c] = []));
        }
      },
      { fireImmediately: true }
    );

    reaction(
      () => ({
        chainId: this.chainId,
        isCopyTradingPage: this.isCopyTradingPage,
      }),
      () => {
        if (this.isCopyTradingPage) {
          this.fetchCtTokenPrice();
        }
      }
    );
  }

  get isCopyTradingPage() {
    return CT_PAGES.includes(this.commonStore.page);
  }

  get stableAddress() {
    return CT_STABLES[this.chainId];
  }

  get stable() {
    return TOKEN_BY_ADDRESS[this.chainId][CT_STABLES[this.chainId]] as TokenInfo;
  }

  get contracts() {
    if (!this.contractsMap) return null;
    if (!this.contractsMap[this.chainId]) {
      console.error(`Copy Trading: Contract on ${this.chainId} not found`);
    }
    return this.contractsMap[this.chainId] || null;
  }

  get tokens() {
    return this.tokensMap[this.chainId];
  }

  get favorite() {
    return this.favoriteMap[this.chainId];
  }

  get ctToken() {
    const ctToken = NATIVE_TOKENS[this.chainId];
    if (!ctToken) throw new Error('No native token!');
    return ctToken;
  }

  get wrappedToken() {
    const wrapped = WRAPPED_NATIVE_TOKENS[this.chainId];
    if (!wrapped) throw new Error('No wrapped token!');
    return wrapped;
  }

  get ctTokenPrice() {
    return +this.commonStore.pricesMap[this.chainId][this.wrappedToken.address] || null;
  }

  fetchContracts = async () => {
    if (this.contracts) return;
    try {
      const contractsMap: Record<number, Contract> = {};

      const response = await axios.get<Contract[]>(`${MEME_API_URL}/chains`);
      response.data.forEach((c) => (contractsMap[c.id] = c));

      runInAction(() => {
        this.contractsMap = contractsMap;
      });
    } catch (err) {
      console.error(err);
      const { t } = this.commonStore;
      // TODO: ct
      // toast.error(`${t('An error has occurred.')} ${t('Failed to fetch copy trading contracts.')}`);
    }
  };

  get canFetchTokens() {
    return this.isCopyTradingPage && Object.values(this.tokens).length === 0;
  }

  fetchTokens = async () => {
    if (!this.canFetchTokens) return;
    try {
      const chainId = this.chainId;
      const response = await axios.get<PriceResponse[]>(`${CT_API_URL}/chains/${chainId}/prices`);
      const tokens: Record<Address, CTToken> = {};
      response.data.forEach((el) => {
        const tokenInfo = TOKEN_BY_ADDRESS[chainId][el.address.toLowerCase() as Address] || null;
        tokens[el.address.toLowerCase() as Address] = { ...el, tokenInfo };

        if (el.address.toLowerCase() === WRAPPED_NATIVE_TOKENS[chainId].address) {
          tokens[zeroAddress] = { ...el, tokenInfo: NATIVE_TOKENS[chainId] };
        }
      });

      runInAction(() => {
        this.tokensMap[chainId] = tokens;
      });
    } catch (err) {
      console.error(err);
      const { t } = this.commonStore;
      toast.error(`${t('An error has occurred.')} ${t('Failed to fetch prices.')}`);
    }
  };

  fetchWrappedGeckoPrice = async () => {
    try {
      const chainId = this.chainId;
      const tokenAddress = WRAPPED_NATIVE_TOKENS[chainId].address;
      const response = await axios.get<GeckoTerminalPriceResponse>(
        `https://api.geckoterminal.com/api/v2/simple/networks/${GECKO_ID[chainId]}/token_price/${tokenAddress}`
      );
      const price = response.data.data.attributes.token_prices[tokenAddress];
      this.commonStore.updatePrice(chainId, tokenAddress, price);
    } catch (err: any) {
      console.log('geckoterminal err ', err.message);
    }
  };

  fetchCtTokenPrice = async () => {
    try {
      const chainId = this.chainId;
      const tokenAddress = WRAPPED_NATIVE_TOKENS[chainId].address;
      if (this.commonStore.pricesMap[chainId][tokenAddress]) return;

      const response = await axios.post<{ Address: Address; Price: number }[]>(
        `${WOWMAX_API_URL}/chains/${chainId}/prices`,
        {
          baseTokens: [tokenAddress],
        }
      );
      const price = response.data[0].Price;
      this.commonStore.updatePrice(chainId, tokenAddress, String(price));
    } catch (err: any) {
      console.log('fetchCtTokenPrice err ', err.message);
      this.fetchWrappedGeckoPrice();
    }
  };

  setChainId = (chainId: number) => {
    this.chainId = chainId;
  };

  // ==================== STARS API ====================

  fetchUserStars = async (userWallet: Address) => {
    try {
      this.favoriteLoading = true;
      const response = await axios.get<UserStarsResponse>(
        `${CT_API_URL}/api/user/${userWallet}/stars`
      );

      runInAction(() => {
        // Clear all chains first
        CT_CHAINS.forEach((c) => (this.favoriteMap[c] = []));
        // Add stars to current chain (stars are global but we show per chain)
        this.favoriteMap[this.chainId] = response.data.stars.map(
          (s) => s.trader.toLowerCase() as Address
        );
        this.favoriteLoading = false;
      });
    } catch (err) {
      console.error('Failed to fetch user stars:', err);
      runInAction(() => {
        this.favoriteLoading = false;
      });
    }
  };

  addStar = async (traderAddress: Address): Promise<boolean> => {
    const userWallet = this.web3.account;
    if (!userWallet) {
      toast.info(this.commonStore.t('Please connect your wallet'));
      return false;
    }

    if (this.favoriteMap[this.chainId].length >= MAX_FAVORITE) {
      toast.info(
        this.commonStore.t('You can add a maximum of {{maxWallets}} wallets to your favorites', {
          maxWallets: MAX_FAVORITE,
        })
      );
      return false;
    }

    // Optimistic update
    const addr = traderAddress.toLowerCase() as Address;
    if (!this.favoriteMap[this.chainId].includes(addr)) {
      this.favoriteMap[this.chainId].push(addr);
    }

    try {
      await axios.post<StarResponse>(`${CT_API_URL}/api/traders/${traderAddress}/star`, null, {
        params: { user_wallet: userWallet },
      });
      return true;
    } catch (err) {
      // Rollback on error
      runInAction(() => {
        this.favoriteMap[this.chainId] = this.favoriteMap[this.chainId].filter((t) => t !== addr);
      });
      console.error('Failed to add star:', err);
      toast.error(this.commonStore.t('Failed to add to favorites'));
      return false;
    }
  };

  removeStar = async (traderAddress: Address): Promise<boolean> => {
    const userWallet = this.web3.account;
    if (!userWallet) return false;

    // Optimistic update
    const addr = traderAddress.toLowerCase() as Address;
    const previousFavorites = [...this.favoriteMap[this.chainId]];
    this.favoriteMap[this.chainId] = this.favoriteMap[this.chainId].filter((t) => t !== addr);

    try {
      await axios.delete<StarResponse>(`${CT_API_URL}/api/traders/${traderAddress}/star`, {
        params: { user_wallet: userWallet },
      });
      return true;
    } catch (err) {
      // Rollback on error
      runInAction(() => {
        this.favoriteMap[this.chainId] = previousFavorites;
      });
      console.error('Failed to remove star:', err);
      toast.error(this.commonStore.t('Failed to remove from favorites'));
      return false;
    }
  };

  toggleFavorite = async (address: Address, isFavorite: boolean) => {
    if (isFavorite) {
      await this.removeStar(address);
    } else {
      await this.addStar(address);
    }
  };

  // Legacy methods for compatibility
  addFavorite = (address: Address) => {
    this.addStar(address);
  };

  removeFavorite = (address: Address) => {
    this.removeStar(address);
  };

  setTxModal = (txModal: Partial<TxModalState>) => {
    this.txModal = { ...this.txModal, ...txModal };
  };

  closeTxModal = () => {
    this.txModal = DEFAULT_TX;
  };
}
