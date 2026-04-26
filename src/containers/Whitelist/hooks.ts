import axios from 'axios';
import { useEffect, useRef, useState } from 'react';

import { CT_API_URL } from 'consts/copyTrading';

import type { WhitelistResponse, WhitelistSort, WhitelistStatsResponse } from './types';

// Data updates at :50 each hour via cron. 5-minute polling is plenty.
const REFRESH_INTERVAL_MS = 5 * 60 * 1000;

export const useWhitelist = (params: {
  sort: WhitelistSort;
  category: string | null;
  limit?: number;
}) => {
  const { sort, category, limit = 100 } = params;

  const [data, setData] = useState<WhitelistResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetch = async () => {
      abortRef.current?.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;

      try {
        const resp = await axios.get<WhitelistResponse>(`${CT_API_URL}/api/whitelist`, {
          params: { sort, category: category || undefined, limit },
          signal: ctrl.signal,
        });
        if (!cancelled) {
          setData(resp.data);
          setIsError(false);
          setIsLoading(false);
        }
      } catch (err) {
        if (axios.isCancel(err)) return;
        if (!cancelled) {
          setIsError(true);
          setIsLoading(false);
        }
      }
    };

    setIsLoading(true);
    fetch();
    const interval = setInterval(fetch, REFRESH_INTERVAL_MS);
    return () => {
      cancelled = true;
      abortRef.current?.abort();
      clearInterval(interval);
    };
  }, [sort, category, limit]);

  return { data, isLoading, isError };
};

export const useWhitelistStats = () => {
  const [data, setData] = useState<WhitelistStatsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetch = async () => {
      try {
        const resp = await axios.get<WhitelistStatsResponse>(`${CT_API_URL}/api/whitelist/stats`);
        if (!cancelled) {
          setData(resp.data);
          setIsLoading(false);
        }
      } catch {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetch();
    const interval = setInterval(fetch, REFRESH_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return { data, isLoading };
};
