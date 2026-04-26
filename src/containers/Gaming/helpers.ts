import { CHAINS, NATIVE_TOKENS, WRAPPED_NATIVE_TOKENS } from 'consts';

const TOKEN_OUT = {
  [CHAINS.manta.id]: '0xb73603c5d87fa094b7314c74ace2e64d165016fb', // USDC
  [CHAINS.linea.id]: '0x176211869ca2b568f2a7d4ee941e073a821ee1ff', // USDC
  [CHAINS.arbitrum.id]: '0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9', // USDT
  [CHAINS.soneium.id]: '0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9', // USDT
};

export const getSwapLink = (tokenAddress: string, chainId: number) => {
  const native = NATIVE_TOKENS[chainId].address;
  const wrappedNative = WRAPPED_NATIVE_TOKENS[chainId].address;

  let tokenIn: string = native;
  let tokenOut: string = tokenAddress;
  if (tokenOut === native || tokenOut === wrappedNative) {
    tokenIn = tokenAddress;
    tokenOut = TOKEN_OUT[chainId];
  }

  return `/swap/${chainId}/${tokenIn}/${tokenOut}`;
};
