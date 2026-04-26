import { Address } from 'viem';

type Token = {
  address: Address;
  amountWei: string;
  decimals: number;
  price: number;
  symbol: string;
};

export type StatsTransaction = {
  chainID: number;
  gasCostUSD: number;
  hash: string;
  time: string;
  tokenIn: Token;
  tokenOut: Token;
  wallet: Address;
};
