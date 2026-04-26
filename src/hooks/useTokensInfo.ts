/* eslint-disable import/no-unused-modules */
import { useEffect } from 'react';
import { useReadContracts } from 'wagmi';

import { ALL_TOKENS } from 'consts';
import { store } from 'store';
import { TokenInfo } from 'types';
import { getErc20Abi } from 'utils/helpers';

// const chainId = CHAINS.bsc.id;
// const tokens = ALL_TOKENS[chainId].filter((t) => !t.tags?.includes('native'));

export const useTokensInfo = () => {
  const { chainId } = store.web3;
  const tokens = ALL_TOKENS[chainId].filter((t) => !t.tags?.includes('native'));

  const namesResults = useReadContracts({
    contracts: tokens.map((t) => ({
      address: t.address,
      abi: getErc20Abi(chainId, t.address),
      functionName: 'decimals',
      args: [],
      chainId,
    })),
  });

  useEffect(() => {
    const result: TokenInfo[] = [];

    namesResults.data?.forEach((res, i) => {
      const t = tokens[i];
      if (res.status === 'success') {
        // result.push({
        //   address: t.address,
        //   symbol: t.symbol,
        //   name: res.result as string,
        //   decimals: t.decimals,
        //   chainId: chainId,
        //   logoURI: '',
        //   tags: ['hasLogo'],
        // });
        if (res.result !== t.decimals) {
          console.error(`Token ${t.address} error`);
        }
      } else {
        if (res.error) {
          console.error(`Token ${t.address} error:`, res.error.message);
        }
      }
    });

    console.log('result', result);
  }, [namesResults.data]);
};
