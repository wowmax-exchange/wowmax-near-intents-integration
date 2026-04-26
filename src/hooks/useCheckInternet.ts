import { useEffect } from 'react';

import { store } from 'store';

export const useCheckInternet = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const intervalId = setInterval(() => {
      if (navigator.onLine === false) {
        console.log('No internet connection');
        const { handleNoInternet } = store.commonStore;
        handleNoInternet();
        return;
      }
    }, 3_000);

    return () => clearInterval(intervalId || '');
  }, []);
};
