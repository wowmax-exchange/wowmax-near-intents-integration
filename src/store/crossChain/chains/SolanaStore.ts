import { createSolanaRpc, createSolanaRpcSubscriptions } from '@solana/kit';
import { UiWallet } from '@wallet-standard/react';
import { makeAutoObservable, reaction } from 'mobx';

type Balances = Record<string, string | undefined>;

export class SolanaStore {
  account: string | null = null;
  balances: Balances = {};
  selectedWallet: string | null = null;
  allWallets: UiWallet[] = [];
  isWalletsOpen = false;

  // https://public.rpc.solanavibestation.com/
  // https://rpc.ankr.com/solana // no answer
  // https://solana.drpc.org // first
  rpc = createSolanaRpc('https://public.rpc.solanavibestation.com/');
  ws = createSolanaRpcSubscriptions('wss://solana.drpc.org');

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

  setSelectedWallet = (name: string | null) => {
    this.selectedWallet = name;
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
