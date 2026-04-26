import { useEffect } from 'react';
import { toast } from 'react-toastify';

import { LOCAL_STORAGE_KEYS, PREVIOUS_ROUTER_ADDRESSES, ROUTER_ADDRESSES } from 'consts';
import { store } from 'store';
import { getScanUrl } from 'utils/helpers';

import { useTokenAllowance } from './useTokenAllowance';

const KEY = LOCAL_STORAGE_KEYS.ROUTER_NOTIFICATION;

const getShownAddresses = () => {
  try {
    const shownAddressesStr = localStorage.getItem(KEY);
    if (!shownAddressesStr) throw new Error();
    const shownAddresses = JSON.parse(shownAddressesStr);
    if (typeof shownAddresses !== 'object' || shownAddresses === null) throw new Error();
    return shownAddresses;
  } catch {
    localStorage.setItem(KEY, '{}');
    return {};
  }
};

const isMessageShown = (chainId: number) => {
  if (typeof window === 'undefined') return true;
  if (!PREVIOUS_ROUTER_ADDRESSES[chainId]) return true;
  const shownAddress = getShownAddresses()[chainId];
  return shownAddress === ROUTER_ADDRESSES[chainId];
};

type Props = {
  disabled: boolean;
};

export const useRouterChangedNotification = (props: Props) => {
  const { disabled } = props;
  const { tokenInAddress } = store.swapStore;
  const { chainId, chain } = store.web3Store;
  const { t } = store.commonStore;

  const canShowMessage =
    !disabled && !!PREVIOUS_ROUTER_ADDRESSES[chainId] && !isMessageShown(chainId);

  const currentRouterAddress = canShowMessage ? ROUTER_ADDRESSES[chainId] : undefined;
  const previousRouterAddress = canShowMessage
    ? PREVIOUS_ROUTER_ADDRESSES[chainId] || undefined
    : undefined;

  const currentAllowance = useTokenAllowance({
    chainId,
    tokenAddress: tokenInAddress,
    spenderAddress: currentRouterAddress,
  });
  const previousAllowance = useTokenAllowance({
    chainId,
    tokenAddress: tokenInAddress,
    spenderAddress: previousRouterAddress,
  });

  useEffect(() => {
    if (!canShowMessage) return;

    if (!currentAllowance || !previousAllowance) return;

    if (currentAllowance !== '0' || previousAllowance === '0') return;

    toast.info(
      <>
        <p>
          <b>{t('Router contract address has changed!')}</b>
        </p>
        <p>
          {t("You'll need to give new approvals for tokens on {{chain}}.", {
            chain: chain.name,
          })}
        </p>
        <p>
          {t('Previous address')}:{' '}
          <a
            href={getScanUrl(`/address/${PREVIOUS_ROUTER_ADDRESSES[chainId]}`, chainId)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {PREVIOUS_ROUTER_ADDRESSES[chainId]}
          </a>
        </p>
        <p>
          {t('New address')}:{' '}
          <a
            href={getScanUrl(`/address/${ROUTER_ADDRESSES[chainId]}`, chainId)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {ROUTER_ADDRESSES[chainId]}
          </a>
        </p>
      </>,
      {
        autoClose: false,
      }
    );
    const shownAddresses = getShownAddresses();
    shownAddresses[chainId] = ROUTER_ADDRESSES[chainId];
    localStorage.setItem(KEY, JSON.stringify(shownAddresses));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canShowMessage, chainId, currentAllowance, previousAllowance]);
};
