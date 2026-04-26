import { QuoteResponse, TokenResponse } from '@defuse-protocol/one-click-sdk-typescript';

export type ChainId =
  | 'eth'
  | 'base'
  | 'arb'
  | 'btc'
  | 'sol'
  | 'ton'
  | 'doge'
  | 'xrp'
  | 'zec'
  | 'gnosis'
  | 'bera'
  | 'bsc'
  | 'pol'
  | 'tron'
  | 'sui'
  | 'op'
  | 'avax'
  | 'cardano'
  | 'near'
  | 'aptos'
  | 'stellar'
  | 'ltc'
  | 'monad'
  | 'xlayer'
  | 'adi'
  | 'bch'
  | 'starknet';

export type Token = TokenResponse & {
  isNative: boolean;
  noContractBug: boolean;
};

export type Chain = {
  id: ChainId;
  isEVM: boolean;
  isSupported: boolean;
  isWowmaxSupported: boolean;
  name: string;
};

export type SwapResponse = {
  txHash: string;
  depositAddress: string;
};

export type DataByChainType = {
  handleConnectClick: () => void;
  balanceIn: string;
  swap: (quoteResponse: MutatedQuoteResponse) => Promise<SwapResponse | void>;
};

// export type MutatedQuoteResponse = QuoteResponse & {
//   quote: {
//     maxAmountIn: string;
//   };
// };

export type MutatedQuoteResponse = QuoteResponse;
