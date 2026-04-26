import { Chain } from 'viem';
import { avalanche, berachain, gnosis, optimism, polygon } from 'viem/chains';

import { CHAINS } from 'consts';
import { ChainId } from 'types/crossChain';

import { monad } from './customChains';

export const API_URL = 'https://api-gateway.wowmax.exchange/crosschain';

export const CROSS_CHAIN_EVM_CHAINS: Partial<Record<ChainId, Chain>> = {
  eth: CHAINS.ethereum,
  arb: CHAINS.arbitrum,
  bsc: CHAINS.bsc,
  base: CHAINS.base,
  gnosis: gnosis,
  bera: berachain,
  pol: polygon,
  op: optimism,
  avax: avalanche,
  monad: monad,
  xlayer: CHAINS.xLayer,
};

export const SUPPORTED_NOT_EVM = ['tron', 'btc', 'sol'] as const;

export type SupportedNotEvm = (typeof SUPPORTED_NOT_EVM)[number];

export const CROSS_CHAIN_CHAIN_BY_ID: Record<number, Chain> = {};
Object.values(CROSS_CHAIN_EVM_CHAINS).forEach((c) => {
  CROSS_CHAIN_CHAIN_BY_ID[c.id] = c;
});

export const REWRITE_RPC: Record<number, string> = {
  [optimism.id]: 'https://optimism.drpc.org',
};

export const CHAIN_NAME: Record<ChainId, string> = {
  eth: 'Ethereum',
  base: 'Base',
  arb: 'Arbitrum One',
  btc: 'Bitcoin',
  sol: 'Solana',
  ton: 'Ton',
  doge: 'Dogecoin',
  xrp: 'XRP',
  zec: 'Zcash',
  gnosis: 'Gnosis',
  bera: 'Berachain',
  bsc: 'BNB Chain',
  pol: 'Polygon',
  tron: 'Tron',
  sui: 'SUI',
  op: 'Optimism',
  avax: 'Avalanche',
  cardano: 'Cardano',
  near: 'Near',
  aptos: 'Aptos',
  stellar: 'Stellar',
  ltc: 'Litecoin',
  monad: 'Monad',
  xlayer: 'xLayer',
  adi: 'Adi',
  bch: 'Bitcoin Cash',
  starknet: 'Starknet',
};

export const NATIVE_ASSETS: Record<ChainId, string> = {
  aptos: 'nep141:aptos.omft.near',
  arb: 'nep141:arb.omft.near',
  avax: 'nep245:v2_1.omni.hot.tg:43114_11111111111111111111',
  base: 'nep141:base.omft.near',
  bera: 'nep141:bera.omft.near',
  bsc: 'nep245:v2_1.omni.hot.tg:56_11111111111111111111',
  btc: 'nep141:btc.omft.near',
  cardano: 'nep141:cardano.omft.near',
  doge: 'nep141:doge.omft.near',
  eth: 'nep141:eth.omft.near',
  gnosis: 'nep141:gnosis.omft.near',
  op: 'nep245:v2_1.omni.hot.tg:10_11111111111111111111',
  pol: 'nep245:v2_1.omni.hot.tg:137_11111111111111111111',
  sol: 'nep141:sol.omft.near',
  stellar: 'nep245:v2_1.omni.hot.tg:1100_111bzQBB5v7AhLyPMDwS8uJgQV24KaAPXtwyVWu2KXbbfQU6NXRCz',
  sui: 'nep141:sui.omft.near',
  ton: 'nep245:v2_1.omni.hot.tg:1117_',
  tron: 'nep141:tron.omft.near',
  xrp: 'nep141:xrp.omft.near',
  zec: 'nep141:zec.omft.near',
  near: '',
  ltc: 'nep141:ltc.omft.near',
  monad: 'nep245:v2_1.omni.hot.tg:143_11111111111111111111',
  xlayer: 'nep245:v2_1.omni.hot.tg:196_11111111111111111111',
  adi: 'nep245:v2_1.omni.hot.tg:36900_11111111111111111111',
  bch: 'nep141:bch.omft.near',
  starknet: 'nep141:starknet.omft.near',
};

export const CONTRACT_BY_ASSET: Record<string, string> = {
  'nep141:tron-d28a265909efecdcee7c5028585214ea0b96f015.omft.near':
    'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t', // tron USDT
};

export const MOCK_ADDRESS: Partial<Record<ChainId | 'evm', string>> = {
  evm: '0xe5a95Dac201e893Dc2abB9968faC6334A2166441',
  btc: 'bc1qkyrzvks8l7as0tafl26tjzsxcq9gf6pymzdapr',
  sol: 'DJCJ49gMgkHPvsxKQuTCyuNFDeZ3wi4VzHAwufbH1uYg',
  ton: 'UQAtXQ0r8h54Aw0e8i1_bld0ZsG1h1JV1ypOOM_g7ZdHd53c',
  xrp: 'rBwnW1VSpCm3YoBtYUFYuW3MWYqsoyoWea',
  zec: 't1ZeXJW2dzUjZ8FG4hNr4JxiENA9ribskem',
  tron: 'TNSLGbWs4MnauwPXAgLz5N3M35vtf2hbHY',
  sui: '0x0ffe0802a93ad45f458e4d2fb313248b873e0ab213adf1ab6766f3ec3a986515',
  cardano:
    'addr1q8cqn9ygfrzajf8ucl09fatzspnz25dk7rx4suayf3h28aa8h5eflwdgr5drdt7dalqjhr37wehzwhegfpusp3kx0h5q5j636k',
  near: 'be81f080914acaf2a92413e811505f34a69fef509197ae30baf60084ee485b9d',
  aptos: '0x25c358915ff981cfd5fbcebbdeca33464f1ea17935e1b666a6a2ffac2b5601a',
  stellar: 'GB2GAZWK5T2F4PS3EXNJV2BBXWLF2KB5LWZHXSHKGORTO4FSGCBBECBG',
  ltc: 'ltc1qgnz877mratlxqhuw7fll50405ljqlv5zk3s0av',
  bch: 'bitcoincash:qrpdm0rqfqj64dg0jhaehhnxhfvhqj7p9yxlhpn947',
  adi: '0xe5a95Dac201e893Dc2abB9968faC6334A2166441',
};

export const GAS: Partial<Record<ChainId, number>> = {
  tron: 1.1,
  sol: 0.000005,
};
