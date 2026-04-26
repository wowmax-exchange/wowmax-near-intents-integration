import { address } from '@solana/kit';
import { useEffect, useRef } from 'react';
import { zeroAddress } from 'viem';

import { store } from 'store';
import { bn } from 'utils/BigNumber';

const TOKEN_PROGRAM_ID = 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA';

type Props = {
  tokens: string[] | null | undefined;
  refetchIntervalSec?: number;
  enabled?: boolean;
};

export const useSolanaBalances = (props: Props) => {
  const { tokens, refetchIntervalSec } = props;
  const { account, addBalances, rpc } = store.solanaStore;
  const timerIdRef = useRef<NodeJS.Timer | undefined>();

  const refetchInterval = refetchIntervalSec && refetchIntervalSec * 1000;
  const enabled = props.enabled !== false && !!account && !!tokens?.length;

  const fetchNative = async () => {
    if (!account) return;
    try {
      const owner = address(account);
      const balance = await rpc.getBalance(owner).send();
      addBalances({ [zeroAddress]: String(balance.value) });
    } catch (err) {
      console.log('solana native balance error', err);
    }
  };

  const fetchTokens = async () => {
    if (!account) return;
    try {
      const owner = address(account);
      const tokens = await rpc
        .getTokenAccountsByOwner(
          owner,
          {
            programId: address(TOKEN_PROGRAM_ID),
          },
          {
            encoding: 'jsonParsed',
          }
        )
        .send();

      const balances: Record<string, string> = {};
      tokens.value.forEach((t) => {
        const address = t.account.data.parsed.info.mint;
        const balance = t.account.data.parsed.info.tokenAmount.amount;

        balances[address] = balances[address]
          ? bn(balances[address]).add(balance).toString()
          : balance;
      });

      addBalances(balances);
    } catch (err) {
      console.log('solana balance error', err);
    }
  };

  useEffect(() => {
    const fetchBalances = async () => {
      clearTimeout(timerIdRef.current);
      if (!enabled || !account || tokens.length === 0) return;

      await Promise.all([
        tokens.includes(zeroAddress) ? fetchNative() : Promise.resolve(),
        tokens.filter((t) => t !== zeroAddress).length > 0 ? fetchTokens() : Promise.resolve(),
      ]);

      if (refetchInterval) {
        timerIdRef.current = setTimeout(fetchBalances, refetchInterval);
      }
    };
    fetchBalances();
    return () => clearTimeout(timerIdRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account, tokens?.join(), enabled, refetchInterval]);
};
