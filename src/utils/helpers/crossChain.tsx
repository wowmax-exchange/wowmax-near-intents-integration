import { toast, ToastOptions, TypeOptions } from 'react-toastify';

import { store } from 'store';

export const toastWithExplorer = (
  type: TypeOptions,
  message: React.ReactNode,
  depositAddress: string,
  options?: ToastOptions
) => {
  const t = store.commonStore.t;
  toast(
    <>
      {message && (
        <>
          <div>{message}</div>
          <br />
        </>
      )}
      <div>
        {t('View your status on {{explorer}}', {
          explorer: (
            <a
              href={`https://explorer.near-intents.org/transactions/${depositAddress}`}
              target="_blank"
              rel="noreferrer noopener"
            >
              Near Intents Explorer
            </a>
          ),
        })}
      </div>
    </>,
    { ...options, type }
  );
};
