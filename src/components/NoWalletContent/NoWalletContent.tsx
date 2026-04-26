import { observer } from 'mobx-react-lite';

import WalletIcon from 'assets/icons/wallet.svg';
import { useHandleConnectClick } from 'hooks';
import { store } from 'store';

import * as S from './NoWalletContent.styles';

type Props = {
  title: React.ReactNode;
};

export const NoWalletContent = observer((props: Props) => {
  const { title } = props;
  const { t } = store.commonStore;
  const { handleConnectClick } = useHandleConnectClick();

  return (
    <S.Root>
      <S.Title>{title}</S.Title>
      <S.WalletButton isFullWidth onClick={handleConnectClick}>
        <WalletIcon /> {t('Connect wallet')}
      </S.WalletButton>
    </S.Root>
  );
});
