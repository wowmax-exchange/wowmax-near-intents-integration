import { makeAutoObservable, reaction } from 'mobx';
import { Address } from 'viem';
import {
  CHAINS,
  CHAIN_BY_ID,
  DEFAULT_CHAIN_ID,
  NATIVE_TOKENS,
  WRAPPED_NATIVE_TOKENS,
} from 'consts';
import { WalletId } from 'types';
import { googleEvent } from 'utils/helpers';
type BalancesMap = Record<number, Record<Address, string | undefined>>;
export class Web3Store {
  chainId: number = DEFAULT_CHAIN_ID;
  account: Address | undefined = undefined;
  walletId: WalletId | undefined = undefined;
  balancesMap: BalancesMap = {};
  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
    reaction(
      () => this.account,
      () => {
        if (!this.account) {
          this.balancesMap = {};
        }
      }
    );
    reaction(
      () => this.walletId,
      () => {
        if (this.walletId) {
          googleEvent('wallet_connected', { wallet: this.walletId });
        }
      }
    );
  }
  syncWeb3Data = (data: { account: Address | undefined; walletId: WalletId | undefined }) => {
    this.account = data.account;
    this.walletId = data.walletId;
  };
  setChainId = (chainId: number) => {
    this.chainId = chainId;
  };
  addBalances = (chainId: number, balances: Record<Address, string | undefined>) => {
    this.balancesMap = {
      ...this.balancesMap,
      [chainId]: { ...this.balancesMap[chainId], ...balances },
    };
  };
  get balances() {
    return this.balancesMap[this.chainId] || {};
  }
  get nativeToken() {
    return NATIVE_TOKENS[this.chainId] || NATIVE_TOKENS[DEFAULT_CHAIN_ID];
  }
  get wrappedNativeToken() {
    return WRAPPED_NATIVE_TOKENS[this.chainId] || WRAPPED_NATIVE_TOKENS[DEFAULT_CHAIN_ID];
  }
  get chain() {
    return CHAIN_BY_ID[this.chainId];
  }
  get isDevnet() {
    return this.chainId === CHAINS.devnet.id;
  }
}
