import { useRef } from 'react';
import { Id, toast } from 'react-toastify';

import { Button } from 'components';
import { useDisconnect } from 'hooks';
import { store } from 'store';

const DELAY = 3 * 60 * 1000; // 3 min

export const useTransactionExpired = () => {
  const { t } = store.commonStore;
  const { disconnect } = useDisconnect();
  const timerIdRef = useRef<NodeJS.Timer | undefined>();
  const toastIdRef = useRef<Id | undefined>();

  const setExpiredTimer = () => {
    const timerId = setTimeout(() => {
      const toastId = toast.warning(
        <>
          <div style={{ marginBottom: 16 }}>
            {t(
              'An error may have occurred. Please check your wallet. If you don’t see a transaction confirmation message, try to reload the page and reconnect wallet.'
            )}
          </div>
          <Button
            isFullWidth
            size="small"
            onClick={async () => {
              await disconnect();
              window.location.reload();
            }}
          >
            {t('Disconnect and Reload')}
          </Button>
        </>,
        { autoClose: false }
      );
      toastIdRef.current = toastId;
    }, DELAY);

    timerIdRef.current = timerId;
  };

  const clearExpiredTimer = () => {
    clearTimeout(timerIdRef.current);
    if (toastIdRef.current) {
      toast.dismiss(toastIdRef.current);
    }
  };

  return { setExpiredTimer, clearExpiredTimer };
};
