import { Address, Hash } from 'viem';

export type Transfer = {
  price: number;
  amount: number;
  decimals: number;
};

export type Transaction = {
  chainId: number;
  leader: Address;
  timestamp: number;
  status: string;
  message: string;
  sourceTx:
    | {
        transfers: Record<Address, Transfer>;
        wallet: Address;
        blockTime: string;
        blockHash: Hash;
        blockNumber: number;
        transaction: Hash;
      }
    | {
        error: string;
        tx: Hash;
      };
  copyTx?: {
    transfers: Record<Address, Transfer> | null;
    transaction: Hash;
  };
};

export type TransactionsResponse = {
  values: Transaction[];
  page: string;
  pageSize: string;
  pagesCount: number;
};

export type Status = 'Success' | 'Ignored' | 'Error';
