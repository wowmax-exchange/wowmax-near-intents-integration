import { toast } from 'react-toastify';

import { store } from 'store';
import { LocaleKey } from 'utils/i18n/types';
import { logError } from 'utils/sentry';

import { capitalizeFirstLetter } from '.';

type HandleWeb3ErrorParams = {
  err: any;
  source: LocaleKey;
  data?: any;
  shouldLog?: boolean;
};

const REJECTED = [
  'cancelled',
  'rejected',
  'denied',
  'declined',
  // 'User denied message signature',
  // 'Confirmation declined by user',
];

const TIMED_OUT = ['The request timed out', 'Request expired'];

export const isRejectedTransaction = (err: any) => {
  const errMessage: string = typeof err === 'string' ? err : err.message || '';
  return REJECTED.some((text) => errMessage.toLowerCase().includes(text.toLowerCase()));
};

export const handleWeb3Error = (params: HandleWeb3ErrorParams) => {
  const { err, source, data, shouldLog = true } = params;
  const { t } = store.commonStore;
  const errMessage: string = typeof err === 'string' ? err : err.message || '';

  if (isRejectedTransaction(errMessage)) {
    toast.info(`${capitalizeFirstLetter(t(source) as string)}: ${t('Request rejected.')}`);
    console.log('User rejected request');
    return;
  }

  const isTimedOut = TIMED_OUT.some((text) => errMessage.includes(text));
  if (isTimedOut) {
    toast.info(`${capitalizeFirstLetter(t(source) as string)}: ${t('Request timed out.')}`);
    console.log('Request timed out.');
    return;
  }

  let message =
    err.shortMessage || errMessage || `${t('An error has occurred.')} ${t('Request failed.')}}`;

  if (typeof err === 'object' && 'details' in err) {
    try {
      message = JSON.parse(err.details).message;
      // eslint-disable-next-line no-empty
    } catch {}
  }

  toast.error(`${capitalizeFirstLetter(t(source) as string)} ${t('error')}: ${message}`);
  console.log(source, err);
  console.log({ ...err });

  if (shouldLog) {
    logError({
      message: `${capitalizeFirstLetter(source)}: ${message}`,
      tag: `${source} web3`,
      error: err,
      data,
    });
  }
};
