import { makeAutoObservable } from 'mobx';

import { CommonStore } from './common/CommonStore';
import { CopyFormStore } from './copyForm/CopyFormStore';
import { CopyTradingStore } from './copyTrading/CopyTradingStore';
import { BitcoinStore } from './crossChain/chains/BitcoinStore';
import { SolanaStore } from './crossChain/chains/SolanaStore';
import { TronStore } from './crossChain/chains/TronStore';
import { CrossChainStore } from './crossChain/CrossChainStore';
import { CTStatsStore } from './ctStats/CTStatsStore';
import { GamingStore } from './gaming/GamingStore';
import { PortfolioStore } from './portfolio/PortfolioStore';
import { ReferralStore } from './referral/ReferralStore';
import { SwapStore } from './swap/SwapStore';
import { TraderStore } from './trader/TraderStore';
import { TradersStore } from './traders/TradersStore';
import { Web3Store } from './web3/Web3Store';

class Store {
  web3Store = new Web3Store();
  commonStore = new CommonStore(this.web3Store);
  swapStore = new SwapStore(this.web3Store, this.commonStore);
  gamingStore = new GamingStore(this.web3Store, this.commonStore);
  tronStore = new TronStore();
  bitcoinStore = new BitcoinStore();
  solanaStore = new SolanaStore();
  crossChainStore = new CrossChainStore(
    this.web3Store,
    this.tronStore,
    this.bitcoinStore,
    this.solanaStore,
    this.swapStore,
    this.commonStore
  );

  copyTradingStore = new CopyTradingStore(this.web3Store, this.commonStore);
  referralStore = new ReferralStore(this.copyTradingStore, this.web3Store, this.commonStore);
  copyFormStore = new CopyFormStore(this.copyTradingStore, this.web3Store, this.commonStore);
  portfolioStore = new PortfolioStore(this.web3Store, this.commonStore);
  tradersStore = new TradersStore(this.copyTradingStore, this.commonStore, this.portfolioStore);
  traderStore = new TraderStore(
    this.copyTradingStore,
    this.commonStore,
    this.tradersStore,
    this.portfolioStore
  );
  ctStatsStore = new CTStatsStore(this.copyTradingStore, this.commonStore);

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  get web3() {
    return this.web3Store;
  }

  get ct() {
    return this.copyTradingStore;
  }
}

export const store = new Store();
