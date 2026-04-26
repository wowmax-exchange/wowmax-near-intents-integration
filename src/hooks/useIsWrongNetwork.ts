import { useAccount } from 'wagmi';

import { store } from 'store';

export const useIsWrongNetwork = () => {
  const { chainId: web3ChainId } = store.web3;
  const { chainId: ctChainId, isCopyTradingPage } = store.copyTradingStore;
  const { chainId: walletChainId, address: account } = useAccount();

  const storeChainId = isCopyTradingPage ? ctChainId : web3ChainId;

  const isWrong = !!account && storeChainId !== walletChainId;

  return isWrong;
};
