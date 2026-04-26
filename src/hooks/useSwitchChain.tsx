import { toast } from 'react-toastify';
import { Chain } from 'viem';
import { useAccount, useSwitchChain as useWagmiSwitchChain } from 'wagmi';

import { CHAIN_BY_ID } from 'consts';
import { store } from 'store';
import { handleWeb3Error } from 'utils/helpers/handleError';

const setRequestExpiredTimer = () => {
  const { t } = store.commonStore;

  return setTimeout(() => {
    const { requestingChainId, setRequestingChainId } = store.commonStore;
    if (!requestingChainId) return;
    toast.warning(
      <>
        {t('Perhaps an error occurred when switching network. Please try:')}
        <p>- {t('Manually switch chain in your wallet')}</p>
        <p>- {t('or Reload page and reconnect wallet')}</p>
      </>,
      { autoClose: false }
    );
    setRequestingChainId(null);
  }, 20_000);
};

export const useSwitchChain = () => {
  const { account, setChainId } = store.web3;
  const { requestingChainId, setRequestingChainId, t } = store.commonStore;
  const { switchChainAsync } = useWagmiSwitchChain();
  const { chainId: walletChainId } = useAccount();

  const switchChain = async (chainId: number) => {
    if (!account || chainId === walletChainId) {
      setChainId(chainId);
      return true;
    }

    const chain = CHAIN_BY_ID[chainId] as Chain | undefined;

    if (requestingChainId) {
      toast.warn(
        t('You are already switching to {{chain}}. Please check your wallet.', {
          chain: chain?.name || `${chainId} chainId`,
        }),
        {
          autoClose: false,
        }
      );
      return;
    }

    setRequestingChainId(chainId);
    const timerId = setRequestExpiredTimer();
    let isSuccess = false;

    try {
      await switchChainAsync({ chainId });
      console.log('switched to chain', chain?.name, chainId);
      isSuccess = true;
    } catch (err) {
      handleWeb3Error({
        err,
        source: 'switch chain',
      });
    } finally {
      clearTimeout(timerId);
      setRequestingChainId(null);
    }

    return isSuccess;
  };

  return { switchChain };
};
