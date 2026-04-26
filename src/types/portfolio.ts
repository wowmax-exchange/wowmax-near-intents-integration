import { Address } from 'viem';

import { CopyStrategy, MultiplierTierDto, WalletSetupStatusDto } from 'api/copyBotApi';

export type Position = {
  id: string;
  leader: Address;
  leaderName?: string;
  leaderEnabled: boolean;
  asset: string;
  conditionId: string;
  title: string;
  slug: string;
  outcome: string;
  size: number;
  avgPrice: number;
  currentPrice: number;
  initialValue: number;
  currentValue: number;
  unrealizedPnl: number;
  realizedPnl: number;
  totalPnl: number;
  roi: number;
  percentPnl: number;
  percentRealizedPnl: number;
  isOpen: boolean;
  closedAt?: string;
  closeReason?: string;
};

export type Leader = {
  address: Address;
  name?: string;
  pseudonym?: string;
  profileImage?: string;
  profileImageOptimized?: string;
  enabled: boolean;
  positionsCount: number;
  totalCurrentValue: number;
  totalInitialValue: number;
  unrealizedPnl: number;
  realizedPnl: number;
  totalPnl: number;
  roi: number;
  positions: Position[];
};

export type PortfolioResponse = {
  id: string;
  owner: Address;
  signerAddress: Address;
  proxyWallet: Address;
  enabled: boolean;
  strategy: CopyStrategy;
  copySize: number;
  adaptiveMinPercent?: number;
  adaptiveMaxPercent?: number;
  adaptiveThreshold?: number;
  tieredMultipliers?: MultiplierTierDto[];
  tradeMultiplier?: number;
  minLeaderTradeSizeUSD?: number;
  maxOrderSizeUSD: number;
  minOrderSizeUSD: number;
  maxPositionSizeUSD?: number;
  maxSlippagePct?: number;
  maxDailyPurchaseUsd?: number;
  maxBudgetPerLeaderUsd?: number;
  // Legacy name, kept for backward compatibility.
  maxDailyVolumeUSD?: number;
  deposit: number;
  totalTradeValue: number;
  openPositionsValue: number;
  unrealizedPnl: number;
  realizedPnl: number;
  totalPnl: number;
  roi: number;
  leaders: Leader[];
  positions: Position[];
  hasPrivateKey: boolean;
  setup?: WalletSetupStatusDto;
  createdAt: string;
  updatedAt: string;
};

export type Trade = {
  id: string;
  leader: Address;
  leaderName?: string;
  title: string;
  outcome: string;
  currentValue: number;
  initialValue: number;
  totalPnl: number;
  roi: number;
  isOpen: boolean;
  closedAt?: string;
  closeReason?: string;
  conditionId: string;
};

export type TradesResponse = {
  owner: Address;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  trades: Trade[];
};
