import { observer } from 'mobx-react-lite';
import { useState } from 'react';

import CloseIcon from 'assets/icons/close-small.svg';
import LinkIcon from 'assets/icons/link.svg';
import Logo from 'assets/images/wallets/baseAccount.svg';
import { store } from 'store';

import * as S from './BaseAccount.styles';

export const BaseAccount = observer(() => {
  const { account, walletId } = store.web3Store;
  const { t } = store.commonStore;
  const [isClosed, setIsClosed] = useState(false);

  if (!account || walletId !== 'baseAccount') return null;

  const onClose = (ev: React.MouseEvent) => {
    ev.preventDefault();
    ev.stopPropagation();
    setIsClosed(true);
  };

  return (
    <S.Root
      href="https://account.base.app/"
      target="_blank"
      rel="noopener noreferrer"
      hidden={isClosed}
    >
      <Logo className="base-account-logo" /> <span>{t('Open')}</span> Base Account
      <LinkIcon className="base-account-link" />
      <S.CloseButton onClick={onClose}>
        <CloseIcon />
      </S.CloseButton>
    </S.Root>
  );
});
