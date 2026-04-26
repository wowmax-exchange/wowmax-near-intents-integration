import Script from 'next/script';
import { useEffect } from 'react';

export const TelegramIntegration = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const tg = window.Telegram?.WebApp;
    tg?.ready();
    tg?.expand();
  }, []);

  return <Script src="https://telegram.org/js/telegram-web-app.js" />;
};
