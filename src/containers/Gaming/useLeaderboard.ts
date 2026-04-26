import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo } from 'react';
import { Address } from 'viem';
import { useReadContract, useReadContracts } from 'wagmi';

import { MANTA_X3_EVENT_ADDRESS, isProduction } from 'consts';
import mantaX3EventAbi from 'consts/abi/mantaX3EventAbi.json';
import { store } from 'store';

const ACCOUNTS_PAGE_SIZE = 1000;

export const useLeaderboard = () => {
  const { hasGaming, activeTab } = store.gamingStore;
  const { chainId, account } = store.web3Store;
  const queryClient = useQueryClient();

  const contractAddress = MANTA_X3_EVENT_ADDRESS[chainId] || null;

  const accountsCountResult = useReadContract({
    abi: mantaX3EventAbi,
    address: contractAddress,
    functionName: 'getAccountsCount',
    chainId,
    query: {
      enabled: hasGaming && !!activeTab,
    },
  });

  useEffect(() => {
    if (!activeTab) return;
    queryClient.invalidateQueries({ queryKey: accountsCountResult.queryKey });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chainId, !!activeTab]);

  const accountsCount = Number(accountsCountResult.data) || 0;
  const accountsPagesCount = Math.ceil(accountsCount / ACCOUNTS_PAGE_SIZE);
  const accountsByPages = Array(accountsPagesCount)
    .fill(null)
    .map((_, i) => {
      const offset = ACCOUNTS_PAGE_SIZE * i;
      const size: number = i < accountsPagesCount - 1 ? ACCOUNTS_PAGE_SIZE : accountsCount - offset;
      return [offset, size];
    });

  useEffect(() => {
    if (!isProduction && hasGaming) {
      console.log('accountsCount', accountsCount, accountsPagesCount, accountsByPages);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountsCount]);

  const leaderboardResults = useReadContracts({
    contracts: accountsByPages.map(([offset, size]) => {
      return {
        abi: mantaX3EventAbi,
        address: contractAddress,
        functionName: 'getAccounts',
        args: [offset, size],
        chainId,
      } as any;
    }),
    query: {
      enabled: hasGaming && !!activeTab && !!accountsCount,
    },
  });

  useEffect(() => {
    if (!activeTab) return;
    queryClient.invalidateQueries({ queryKey: leaderboardResults.queryKey });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chainId, !!activeTab, accountsCount]);

  const leaderboardData = useMemo(() => {
    // console.log('raw leaderboard', leaderboardResults);

    if (
      !leaderboardResults.data ||
      leaderboardResults.data.some((r) => r.error) ||
      leaderboardResults.data.some((r) => !r.result)
    )
      return null;

    const addresses: Address[] = [];
    const scores: bigint[] = [];
    leaderboardResults.data.forEach((r) => {
      const result = r.result as [Address[], bigint[]];
      addresses.push(...result[0]);
      scores.push(...result[1]);
    });

    const accounts = addresses
      .map((address, i) => ({
        address: address.toLowerCase() as Address,
        scores: Number(scores[i]),
      }))
      .sort((a, b) => b.scores - a.scores);

    const position = accounts.findIndex((a) => a.address === account?.toLowerCase());
    if (position === -1) return null;
    console.log('leaderboard', position + 1, accounts);

    return { leaderboardPosition: position + 1, leaderboard: accounts };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaderboardResults.data, account]);

  return leaderboardData;
};
