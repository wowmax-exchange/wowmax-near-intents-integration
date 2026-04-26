// eth 0.5 109
// bsc 0.7 53
// base 1 70
// arb 2 49
// cro 2 42

export const API = 'https://api-gateway.wowmax.exchange';

export const CHAINS = [
  {
    chainId: 1,
    listName: 'ethereum',
    geckoId: 'eth',
    stable: '0xdac17f958d2ee523a2206206994597c13d831ec7',
    priceImpact: 0.6,
    ADD: true,
    REMOVE: true,
  },
  {
    chainId: 56,
    listName: 'bsc',
    geckoId: 'bsc',
    stable: '0x55d398326f99059ff775485246999027b3197955',
    priceImpact: 0.9,
    ADD: true,
    REMOVE: true,
  },
  {
    chainId: 25,
    listName: 'cronos',
    geckoId: 'cro',
    stable: '0xc21223249ca28397b4b6541dffaecc539bff0c59',
    priceImpact: 2,
    ADD: true,
    REMOVE: true,
  },
  {
    chainId: 8453,
    listName: 'base',
    geckoId: 'base',
    stable: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
    priceImpact: 1,
    ADD: true,
    REMOVE: true,
  },
  {
    chainId: 59144,
    listName: 'linea',
    geckoId: 'linea',
    stable: '0x176211869ca2b568f2a7d4ee941e073a821ee1ff',
    priceImpact: 10,
    ADD: true,
    REMOVE: true,
  },
  {
    chainId: 534352,
    listName: 'scroll',
    geckoId: 'scroll',
    stable: '0x06efdbff2a14a7c8e15944d1f4a48f9f95f663a4',
    priceImpact: 30,
    ADD: true,
    REMOVE: true,
  },
  {
    chainId: 169,
    listName: 'mantaPacific',
    geckoId: 'manta-pacific',
    stable: '0xb73603c5d87fa094b7314c74ace2e64d165016fb',
    priceImpact: 30,
    ADD: true,
    REMOVE: true,
  },
  {
    chainId: 81457,
    listName: 'blast',
    geckoId: 'blast',
    stable: '0x4300000000000000000000000000000000000003',
    priceImpact: 30,
    ADD: true,
    REMOVE: true,
  },
  {
    chainId: 1088,
    listName: 'metis',
    geckoId: 'metis',
    stable: '0xea32a96608495e54156ae48931a7c20f0dcc1a21',
    priceImpact: 30,
    ADD: true,
    REMOVE: true,
  },
  // {
  //  chainId: 196,
  //   listName: 'xlayer',
  //   geckoId: '',
  //   stable: '0x1e4a5963abfd975d8c9021ce480b42188849d41d',
  //   priceImpact: 30,
  //   ADD: true,
  //   REMOVE: true,
  // },
  {
    chainId: 42161,
    listName: 'arbitrum',
    geckoId: 'arbitrum',
    stable: '0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9',
    priceImpact: 2,
    ADD: true,
    REMOVE: true,
  },
  {
    chainId: 7000,
    listName: 'zetachain',
    geckoId: 'zetachain',
    stable: '0x7c8dda80bbbe1254a7aacf3219ebe1481c6e01d7',
    priceImpact: 30,
    ADD: true,
    REMOVE: true,
  },
  // {
  //   chainId: 137,
  //   listName: 'polygon',
  //   geckoId: '',
  //   stable: '0xc2132d05d31c914a87c6611c10748aeb04b58e8f',
  //   priceImpact: 2,
  //   ADD: true,
  //   REMOVE: true,
  // },
  {
    chainId: 1868,
    listName: 'soneium',
    geckoId: 'soneium',
    stable: '0xba9986d2381edf1da03b0b9c1f8b00dc4aacc369',
    priceImpact: 20,
    ADD: true,
    REMOVE: true,
  },
  {
    chainId: 88811,
    listName: 'unit0',
    geckoId: '',
    stable: '0xb303d80db8415fd1d3c9fed68a52eeac9a052671',
    priceImpact: 30,
    ADD: true,
    REMOVE: true,
  },
  {
    chainId: 999,
    listName: 'hyper',
    geckoId: 'hyperevm',
    stable: '0xb8ce59fc3717ada4c02eadf9682a9e934f625ebb',
    priceImpact: 20,
    ADD: true,
    REMOVE: true,
  },
  {
    chainId: 16661,
    listName: 'zeroG',
    geckoId: '0g',
    stable: '0x1f3aa82227281ca364bfb3d253b0f1af1da6473e',
    priceImpact: 100, // ATTENTION !!!
    ADD: true,
    REMOVE: true,
  },
];

export const config = {};
CHAINS.forEach((c) => {
  config[c.chainId] = c;
});
