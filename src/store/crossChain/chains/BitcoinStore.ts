import { makeAutoObservable, reaction } from 'mobx';

type Balances = Record<string, string | undefined>;

export class BitcoinStore {
  account: string | null = null;
  balances: Balances = {};
  isWalletsOpen = false;

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });

    reaction(
      () => this.account,
      () => {
        if (!this.account) {
          this.balances = {};
        }
      }
    );
  }

  setAccount = (account: string | null) => {
    this.account = account;
  };

  addBalances = (balances: Record<string, string | undefined>) => {
    this.balances = { ...this.balances, ...balances };
  };

  openWallets = () => {
    this.isWalletsOpen = true;
  };

  closeWallets = () => {
    this.isWalletsOpen = false;
  };
}
