import { useConnectModal } from '@rainbow-me/rainbowkit';
import { useConnect } from 'wagmi';

import { IS_TELEGRAM_APP } from 'consts';
import { metaMaskConnector } from 'core/connectors';
import { store } from 'store';
import { googleEvent } from 'utils/helpers';

export const useHandleConnectClick = () => {
  const { chainId: web3ChainId } = store.web3Store;
  const { chainId: ctChainId, isCopyTradingPage } = store.copyTradingStore;
  const chainId = isCopyTradingPage ? ctChainId : web3ChainId;

  const { connect } = useConnect();
  const { openConnectModal } = useConnectModal();

  const handleConnectClick = () => {
    if (IS_TELEGRAM_APP) {
      connect({ chainId, connector: metaMaskConnector });
    } else if (openConnectModal) {
      openConnectModal();
    }
    googleEvent('connect_wallet_click');
  };

  return { handleConnectClick };
};
