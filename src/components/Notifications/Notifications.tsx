import { ReactNode } from 'react';

import CloseIcon from 'assets/icons/close-small.svg';
import { store } from 'store';
import { LocaleKey } from 'utils/i18n/types';

import * as S from './Notifications.styles';

const CloseButton = () => (
  <button className="Toastify__close-button">
    <CloseIcon />
  </button>
);

export const Notifications = ({ hidden }: { hidden: boolean }) => {
  return <S.Root closeButton={CloseButton} hidden={hidden} />;
};

type Props = {
  isError?: boolean;
  title: LocaleKey;
  text?: ReactNode;
  href: string;
  scanName?: string;
  footerContent?: () => ReactNode;
};

export const getNotificationContent = (props: Props) => {
  const { title, isError, text, href, footerContent } = props;
  const { t } = store.commonStore;
  const scanName = props.scanName || 'block explorer';

  return (
    <>
      <div>
        {isError && t('An error has occurred.')} {t(title)}
      </div>
      {text && <div style={{ marginTop: 15, marginBottom: 10 }}>{text}</div>}
      <a href={href} target="_blank" rel="noopener noreferrer">
        {t('View on')} {scanName}
      </a>
      {footerContent && footerContent()}
    </>
  );
};
