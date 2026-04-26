import { Address } from 'viem';

type Route = {
  parts: number;
  from: Address;
  swaps: {
    to: Address;
    part: number;
    market: {
      id: string;
      name: string;
    };
  }[];
};

export type WowmaxQuoteResponse = {
  amountIn: string;
  amountOut: string;
  gasUnitsConsumed: number;
  gasPrice: string;
  price: number | null;
  priceImpact: number;
  gasCostUSD: number;
  l1FeeUSD: number;
  from: {
    address: Address;
    decimals: number;
    name: string;
    priceUSD: number | null;
  };
  to: {
    address: Address;
    decimals: number;
    name: string;
    priceUSD: number | null;
  };
  routes: Route[];
};

export type WowmaxSwapData = {
  contract: Address;
  from: Address;
  to: Address[];
  amountIn: string;
  value: string;
  amountOut: string[];
  data: `0x${string}`;
  gasUnitsConsumed: number;
  gasPrice: string;
};
