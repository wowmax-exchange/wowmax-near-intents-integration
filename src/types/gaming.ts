import { Address } from 'viem';

export type GamingTab = 'level' | 'points' | 'booster' | 'invite' | 'leaderboard';

export enum QuestType {
  TokensCount,
  SwapsCount,
  TokenValue,
  NomisScore,
  InviteFriend,
}

export type Quest = {
  questType: QuestType;
  isActive: boolean;
  token: Address;
  value: string;
  reward: string;
  finished: boolean;
  progress: number;
};

type EventStats = {
  experiencePoints: string;
  swapsCount: string;
  referrersCount: string;
  referralReward: string;
  tokens: Address[];
  tokenValues: string[];
  tasksFinished: string;
  booster: string;
  quests: Quest[];
};

export type GamingData = {
  address: Address;
  level: number;
  rank: number;
  dailyStatistics: EventStats;
  totalStatistics: EventStats;
};

export type EventToken = {
  address: Address;
  points: number;
};

type LeaderboardAccount = {
  address: Address;
  rank: number;
  experiencePoints: number;
};

export type LeaderboardData = {
  topAccounts: LeaderboardAccount[];
  prevAccounts: LeaderboardAccount[];
  account: LeaderboardAccount;
  nextAccounts: LeaderboardAccount[];
};
