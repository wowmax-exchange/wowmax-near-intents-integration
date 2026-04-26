import { Chain, HttpTransport } from 'viem';
import { http, createConfig } from 'wagmi';

import { CHAINS, RPC_MAP } from 'consts';
import { CROSS_CHAIN_EVM_CHAINS, REWRITE_RPC } from 'consts/crossChain';

import { connectors } from './connectors';

const chains = [...new Set([...Object.values(CHAINS), ...Object.values(CROSS_CHAIN_EVM_CHAINS)])];

const transports: Record<number, HttpTransport> = {};

chains.forEach((chain) => {
  transports[chain.id] = http(RPC_MAP[chain.id] || REWRITE_RPC[chain.id]);
});

export const web3Config = createConfig({
  chains: chains as [Chain, ...Chain[]],
  ssr: true,
  connectors,
  transports,
});
