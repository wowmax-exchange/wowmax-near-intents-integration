import merge from 'lodash.merge';
import { Address, isAddress } from 'viem';
import {
  mainnet,
  bsc,
  cronos,
  base,
  linea,
  manta,
  metis,
  scroll,
  blast,
  xLayer,
  hardhat,
  arbitrum,
  zetachain,
  Chain,
  polygon,
  soneium,
} from 'wagmi/chains';

import { ChainName, Lang, RawTokenInfo, TokenInfo } from 'types';

import wowmaxAbi from './abi/wowmaxAbi.json';
import { hyper, unit0, zeroGMainnet } from './customChains';
import { devnetConfig } from './devnetConfig';
import arbitrumTokensList from './tokensLists/arbitrumTokensList.json';
import baseTokensList from './tokensLists/baseTokensList.json';
import blastTokensList from './tokensLists/blastTokensList.json';
import bscTokensList from './tokensLists/bscTokensList.json';
import cronosTokensList from './tokensLists/cronosTokensList.json';
import devnetTokensList from './tokensLists/devnetTokensList';
import ethereumTokensList from './tokensLists/ethereumTokensList.json';
import hyperTokensList from './tokensLists/hyperTokensList.json';
import lineaTokensList from './tokensLists/lineaTokensList.json';
import mantaPacificTokensList from './tokensLists/mantaPacificTokensList.json';
import metisTokensList from './tokensLists/metisTokensList.json';
import polygonTokensList from './tokensLists/polygonTokensList.json';
import scrollTokensList from './tokensLists/scrollTokensList.json';
import soneiumTokensList from './tokensLists/soneiumTokensList.json';
import unit0TokensList from './tokensLists/unit0TokensList.json';
import xlayerTokensList from './tokensLists/xlayerTokensList.json';
import zeroGTokensList from './tokensLists/zeroGTokensList.json';
import zetachainTokensList from './tokensLists/zetachainTokensList.json';

export const isProduction = process.env.NEXT_PUBLIC_IS_PRODUCTION === 'true';

export const IS_TELEGRAM_APP = process.env.NEXT_PUBLIC_IS_TELEGRAM === 'true';

export const HAS_COPY_TRADING = !IS_TELEGRAM_APP;

export const LOCALES: Lang[] = ['en', 'ko'] as const;

export const CHAINS: Record<ChainName, Chain> = {
  ethereum: mainnet,
  bsc,
  cronos,
  base,
  linea,
  scroll,
  manta,
  blast,
  metis,
  xLayer,
  arbitrum,
  zetachain,
  polygon,
  devnet: hardhat,
  soneium,
  unit0,
  hyper,
  zeroG: zeroGMainnet,
};

const IS_DEVNET = false;

export const CHAIN_BY_ID: Record<number, Chain> = {};
Object.values(CHAINS).forEach((c) => {
  CHAIN_BY_ID[c.id] = c;
});

const handleToken = (token: RawTokenInfo) =>
  ({
    ...token,
    address: token.address.toLowerCase(),
  } as TokenInfo);

export const ALL_TOKENS: Record<number, TokenInfo[]> = {
  [CHAINS.ethereum.id]: ethereumTokensList.tokens.map(handleToken),
  [CHAINS.bsc.id]: bscTokensList.tokens.map(handleToken),
  [CHAINS.cronos.id]: cronosTokensList.tokens.map(handleToken),
  [CHAINS.base.id]: baseTokensList.tokens.map(handleToken),
  [CHAINS.linea.id]: lineaTokensList.tokens.map(handleToken),
  [CHAINS.scroll.id]: scrollTokensList.tokens.map(handleToken),
  [CHAINS.manta.id]: mantaPacificTokensList.tokens.map(handleToken),
  [CHAINS.blast.id]: blastTokensList.tokens.map(handleToken),
  [CHAINS.metis.id]: metisTokensList.tokens.map(handleToken),
  [CHAINS.xLayer.id]: xlayerTokensList.tokens.map(handleToken),
  [CHAINS.arbitrum.id]: arbitrumTokensList.tokens.map(handleToken),
  [CHAINS.zetachain.id]: zetachainTokensList.tokens.map(handleToken),
  [CHAINS.polygon.id]: polygonTokensList.tokens.map(handleToken),
  [CHAINS.soneium.id]: soneiumTokensList.tokens.map(handleToken),
  [CHAINS.unit0.id]: unit0TokensList.tokens.map(handleToken),
  [CHAINS.hyper.id]: hyperTokensList.tokens.map(handleToken),
  [CHAINS.zeroG.id]: zeroGTokensList.tokens.map(handleToken),
  [CHAINS.devnet.id]: devnetTokensList.tokens.map(handleToken),
};

export const TOKEN_BY_ADDRESS: Record<number, Record<Address, TokenInfo | undefined>> = {};
export const NATIVE_TOKENS: Record<number, TokenInfo> = {};
export const WRAPPED_NATIVE_TOKENS: Record<number, TokenInfo> = {};

export const addTokenToConsts = (t: TokenInfo, isCustomToken: boolean) => {
  const chainId = +t.chainId;
  const token = isCustomToken ? merge({}, t, TOKEN_BY_ADDRESS[chainId][t.address] || {}) : t;

  TOKEN_BY_ADDRESS[chainId][token.address] = token;

  if (isCustomToken) {
    const existingToken = ALL_TOKENS[chainId].find((t) => t.address === token.address);
    if (existingToken) {
      existingToken.tags?.push('custom');
    } else {
      ALL_TOKENS[chainId].push(token);
    }
    return;
  }
  if (token.tags?.includes('native')) {
    NATIVE_TOKENS[chainId] = token;
    TOKEN_BY_ADDRESS[chainId]['0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee'] = token;
  }
  if (token.tags?.includes('wrappedNative')) {
    WRAPPED_NATIVE_TOKENS[chainId] = token;
  }
};

export const removeCustomTokenFromConsts = (token: TokenInfo) => {
  const chainId = +token.chainId;
  const existingToken = ALL_TOKENS[chainId].find((t) => t.address === token.address);
  if (!existingToken) return;
  if (existingToken.tags?.includes('hidden')) {
    existingToken.tags = [...existingToken.tags.filter((tag) => tag !== 'custom')];
  } else {
    ALL_TOKENS[chainId] = [...ALL_TOKENS[chainId].filter((t) => t.address !== token.address)];
  }
};

Object.entries(ALL_TOKENS).forEach(([chainId, tokens]) => {
  TOKEN_BY_ADDRESS[+chainId] = {};

  tokens.forEach((token) => {
    addTokenToConsts(token, false);
  });
});

(() => {
  if (typeof window === 'undefined') return;
  try {
    const customTokensStr = localStorage.getItem('custom-tokens');
    if (!customTokensStr) return;
    const customTokens = JSON.parse(customTokensStr);
    Object.values(customTokens).forEach((tokens) => {
      (tokens as TokenInfo[]).forEach((token) => {
        if (!isAddress(token.address)) throw new Error('Incorrect custom token');
        addTokenToConsts(token, true);
      });
    });
  } catch (err) {
    console.log('err', err);
    localStorage.removeItem('custom-tokens');
  }
})();

// NOTE: verify contract
// NOTE: add to end
const ROUTER_ADDRESSES_HISTORY = {
  [CHAINS.ethereum.id]: [
    '0xca63f155EaD7b40e2E67Dc5f7E8cA50BFB283FD0',
    '0xb9c9e445409eae3295C170194B02e1c8b02EA8fA',
    '0xB0367bf5A04eAc35aB52FAC08E313504F92c4Cd4',
    '0x06305B3a764718290c803A9d53c9FDa55f031F3e',
  ],
  [CHAINS.bsc.id]: [
    '0x1107Cc834AF18bc8B4e8a60Bbbeedc68aad6FCda',
    '0x543BA4453CDf6E21e0804FaB9285Be29D94F8291',
    '0x171855f9978265D45A70f59BF161AEEBfA9b0489',
    '0x7761fDC9f33EC8c5FF233F056081fc1202258500',
    '0x0461061B9E4aB48A44bb3af3D06bE4D77537Ff6f',
  ],
  [CHAINS.cronos.id]: [
    '0xDb37A3132eB2Df17Fd17135Ed780ED2d0385Cdb6',
    '0x55b5b0562FB3Da3b4108145Cd30e6d3b6E16c69C',
    '0x0d610C846917506D10029bbf73190B66f65bB663',
  ],
  [CHAINS.base.id]: [
    '0x8a30b14C53C884D299EAba8d6076268f37b46158',
    '0xB95f8F9B102bec1e8CCD7F811eBB2C447f80ec59',
    '0x8aef80Eb5fc616d98a26ab275A96aa0f8585D295',
    '0x12F28c277776Ad76C13b511ac42d8b715bDe2688',
    '0xf937B8C9B54A72d0C862EE25E1672045A1622feB',
  ],
  [CHAINS.linea.id]: [
    '0xbC934556eE9E5d5725862436C5114aa9E08e518F',
    '0x9773e6C011e6CF919904b2F99DDc66e616611269',
    '0x2532527F0c091F4aEbbE55847D16e3F4C6797F6C',
  ],
  [CHAINS.scroll.id]: [
    '0x79f6F9D9657D4CF141a8a99742e75B20b64AE3eE',
    '0x2C33ff94b51D43028bDb98429619744481488075',
    '0xf29E31a7fd95FEa4BedAE8b61a12Fe5a61286430',
    '0x729c92E5604F52caCD3cA9a142D1eE6c8904B868',
    '0x5a34D58DE6991A1D6758F6695BBe34A13B1Af57d',
  ],
  [CHAINS.manta.id]: [
    '0xca63f155EaD7b40e2E67Dc5f7E8cA50BFB283FD0',
    '0xDC876a48C4Cb34eC889D8fe678e46593Ad72Da0f',
  ],
  [CHAINS.blast.id]: ['0xca63f155EaD7b40e2E67Dc5f7E8cA50BFB283FD0'],
  [CHAINS.metis.id]: ['0x03C984217eef0d93c2a79B1BeC88cd61aC07b706'],
  [CHAINS.xLayer.id]: ['0xca63f155EaD7b40e2E67Dc5f7E8cA50BFB283FD0'],
  [CHAINS.arbitrum.id]: [
    '0x425158143287e8c0E0aD78bb7A0359113E8f9559',
    '0x7adBbBe2DA9eE040E6B41081c4B0d91A9db81c08',
    '0xeE6e23e194F8C4637AA70f7C8E40384c3298fa21',
    '0xB620dA55Ee557b46635a37914709Bb467f20E0B8',
    '0x227fCe9d69e63306DdCa4c7bC802525dc7BDD1E0',
    '0x0390Cfa2CB0C60FF190Fae077C4D6540f8002148',
    '0x6BB07337F4a7fC31403616414c73706f064a83Cd',
  ],
  [CHAINS.zetachain.id]: ['0x2539100fAA6D9A304c5d87Ad8131644559B08450'],
  [CHAINS.polygon.id]: [
    '0x425158143287e8c0E0aD78bb7A0359113E8f9559',
    '0xFAae2D6De03ABE1b3Cef464D81aED6e4d28524EA',
  ],
  [CHAINS.soneium.id]: ['0x2539100fAA6D9A304c5d87Ad8131644559B08450'],
  [CHAINS.unit0.id]: ['0x2539100fAA6D9A304c5d87Ad8131644559B08450'],
  [CHAINS.hyper.id]: ['0xCfC1EF3692F50ea249698e7161043581541ce572'],
  [CHAINS.zeroG.id]: ['0x20654C12EaE0C7a796Cf2739021d3bf3F2466F24'],
  [CHAINS.devnet.id]: ['0x0'],
} as const;

// INFO: can be changed in commonStore.checkSwapRouterContracts
export const ROUTER_ADDRESSES: Record<number, Address> = {};
export const PREVIOUS_ROUTER_ADDRESSES: Record<number, Address | null> = {};

Object.entries(ROUTER_ADDRESSES_HISTORY).forEach(([key, addresses]) => {
  ROUTER_ADDRESSES[+key] = addresses[addresses.length - 1];
  PREVIOUS_ROUTER_ADDRESSES[+key] = addresses[addresses.length - 2] || null;
});

export const routerAbi = wowmaxAbi;

const DISABLED_CHAINS: number[] = [CHAINS.polygon.id, CHAINS.xLayer.id];
const CHAINS_IN_DEV: number[] = [];

export const SUPPORTED_CHAINS = Object.values(CHAINS)
  .map((c) => c.id)
  .filter((c) => (isProduction || !IS_DEVNET ? c !== CHAINS.devnet.id : true))
  .filter((c) => !(isProduction && CHAINS_IN_DEV.includes(c)))
  .filter((c) => !DISABLED_CHAINS.includes(c))
  .filter((c) => !!ROUTER_ADDRESSES[c]);

export const DEFAULT_CHAIN_ID = CHAINS.ethereum.id;

export const WETH_SUPPORTED_CHAINS = [
  CHAINS.linea.id,
  CHAINS.arbitrum.id,
  CHAINS.scroll.id,
  CHAINS.base.id,
  CHAINS.bsc.id,
  CHAINS.ethereum.id,
  CHAINS.soneium.id,
  CHAINS.unit0.id,
  CHAINS.hyper.id,
  CHAINS.cronos.id,
  CHAINS.zeroG.id,
];

const RPC_MAP_DEV = {
  [CHAINS.ethereum.id]: 'https://nodes-ethereum-develop.wowmax.exchange/',
  [CHAINS.bsc.id]: 'https://nodes-binance-develop.wowmax.exchange/',
  [CHAINS.cronos.id]: 'https://nodes-cronos-develop.wowmax.exchange/',
  [CHAINS.base.id]: 'https://nodes-base-develop.wowmax.exchange/',
  [CHAINS.linea.id]: 'https://nodes-linea-develop.wowmax.exchange/',
  [CHAINS.scroll.id]: 'https://nodes-scroll-develop.wowmax.exchange/',
  [CHAINS.manta.id]: 'https://nodes-manta-develop.wowmax.exchange/',
  [CHAINS.blast.id]: 'https://nodes-blast-develop.wowmax.exchange/',
  [CHAINS.metis.id]: 'https://nodes-metis-develop.wowmax.exchange/',
  [CHAINS.xLayer.id]: 'https://nodes-x1-develop.wowmax.exchange/',
  [CHAINS.arbitrum.id]: 'https://nodes-arbitrum-develop.wowmax.exchange/',
  [CHAINS.zetachain.id]: 'https://nodes-zeta-develop.wowmax.exchange/',
  [CHAINS.polygon.id]: 'https://polygon.drpc.org',
  [CHAINS.soneium.id]: 'https://nodes-soneium.wowmax.exchange/',
  [CHAINS.unit0.id]: 'https://nodes-unit-zero.wowmax.exchange/',
  [CHAINS.hyper.id]: 'https://hyperliquid-node.invisium.com/',
  [CHAINS.zeroG.id]: 'https://nodes-0g.wowmax.exchange',
  [CHAINS.devnet.id]: 'http://localhost:8545/',
};

const RPC_MAP_PROD = {
  [CHAINS.ethereum.id]: 'https://nodes-ethereum.wowmax.exchange/',
  [CHAINS.bsc.id]: 'https://nodes-binance.wowmax.exchange/',
  [CHAINS.cronos.id]: 'https://nodes-cronos.wowmax.exchange/',
  [CHAINS.base.id]: 'https://nodes-base.wowmax.exchange/',
  [CHAINS.linea.id]: 'https://nodes-linea.wowmax.exchange/',
  [CHAINS.scroll.id]: 'https://nodes-scroll.wowmax.exchange/',
  [CHAINS.manta.id]: 'https://nodes-manta.wowmax.exchange/',
  [CHAINS.blast.id]: 'https://nodes-blast.wowmax.exchange/',
  [CHAINS.metis.id]: 'https://nodes-metis.wowmax.exchange/',
  [CHAINS.xLayer.id]: 'https://nodes-x1.wowmax.exchange/',
  [CHAINS.arbitrum.id]: 'https://nodes-arbitrum.wowmax.exchange/',
  [CHAINS.zetachain.id]: 'https://nodes-zeta.wowmax.exchange/',
  [CHAINS.polygon.id]: 'https://polygon.drpc.org',
  [CHAINS.soneium.id]: 'https://nodes-soneium.wowmax.exchange/',
  [CHAINS.unit0.id]: 'https://nodes-unit-zero.wowmax.exchange/',
  [CHAINS.hyper.id]: 'https://hyperliquid-node.invisium.com/',
  [CHAINS.zeroG.id]: 'https://nodes-0g.wowmax.exchange',
  [CHAINS.devnet.id]: 'http://localhost:8545/',
};

export const MANTA_X3_EVENT_ADDRESS = {
  [CHAINS.manta.id]: '0x3CC67931B15E66388b45E5cE480785CeD40Ef26A',
  [CHAINS.linea.id]: '0x9B96670cE92ad183e62D7DcF48dfaC2b84Fd057A',
  [CHAINS.arbitrum.id]: '0x9b2C9cAcd40f1621F6915c94AE44Eb5fb3683935',
  // [CHAINS.soneium.id]: '0xd646b16FC6a6ae85454aBB22e2c9E3A8cd35661C',
  [CHAINS.devnet.id]: devnetConfig.mantaX3EventContract,
} as const;

// export const RPC_MAP = isProduction ? RPC_MAP_PROD : RPC_MAP_DEV;
export const RPC_MAP = RPC_MAP_PROD;

export const SCAN_NAMES: Record<number, string> = {};
Object.values(CHAINS).forEach((c) => {
  SCAN_NAMES[c.id] = c.blockExplorers?.default.name || '';
  if (c.id === CHAINS.linea.id) {
    SCAN_NAMES[c.id] = 'Lineascan';
  }
});

// export const WOWMAX_API_URL =
//   process.env.NEXT_PUBLIC_WOWMAX_API_URL ||
//   (isProduction
//     ? 'https://api-gateway.wowmax.exchange'
//     : 'https://develop-api-gateway.wowmax.exchange');

export const WOWMAX_API_URL =
  process.env.NEXT_PUBLIC_WOWMAX_API_URL || 'https://api-gateway.wowmax.exchange';

export const initialRequestState = {
  data: null,
  isLoading: false,
  isError: false,
};

export const PRICE_IMPACT_GRADES = {
  warning: 1,
  danger: 5,
};

export const SLIPPAGE_GRADES = {
  tooSmall: 0.5,
  tooHight: 5,
  max: 20,
};

export const NETWORK_SWITCH_DELAY = 2_000;

export const LOCAL_STORAGE_KEYS = {
  FIXED_TOKENS: 'fixed-tokens',
  THEME_MODE: 'theme-mode',
  SWAP_SETTINGS: 'swap-settings',
  REFERRER: 'referrer',
  LAST_PATH: 'last-path',
  ROUTER_NOTIFICATION: 'router-notification',
  CUSTOM_TOKENS: 'custom-tokens',
  IS_MARQUEE_HIDDEN: 'is-marquee-hidden',
  FILTERS: 'copy-trading-filters',
  HAS_STATS_AUTH: 'ctswmx',
  LANG: 'lang',
  REFERRAL_SIGNATURE: 'referral-signature',
  CT_REFERRER: 'copy-trading-referrer',
  CT_CHAIN_ID: 'copy-trading-chain-id',
  FAVORITE: 'favorite',
  SHOW_DEPOSIT_INFO: 'show-deposit-info',
  DIFFS: 'portfolio-diffs',
  DISCLAIMER: 'disclaimer',
  CROSS_CHAIN_TOKENS: 'cross-chain-tokens',
  POSITIONS_COLUMNS: 'positions-columns',
};

export const LOCATION_SEARCH = {
  REFERRER: 'source',
};

export const META = {
  title: 'WOWMAX',
  description:
    'Swap at best prices, trade cross-chain on 20+ networks, and automatically copy-trade top DEX traders: all-in-one non-custodial platform.',
};
