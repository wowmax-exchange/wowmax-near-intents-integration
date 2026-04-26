import { observer } from 'mobx-react-lite';

import { WalletLogo } from 'components';
import { useDisconnect, useHandleConnectClick } from 'hooks';
import { store } from 'store';
import { cutAddress } from 'utils/helpers';

import * as S from './WalletButton.styles';

export const WalletButton = observer(() => {
  const { handleConnectClick } = useHandleConnectClick();
  const { disconnect } = useDisconnect();

  const { account, walletId } = store.web3Store;
  const { isCrossChain } = store.swapStore;
  const { chainIn } = store.crossChainStore;
  const { t } = store.commonStore;

  const disabled = isCrossChain && !!chainIn && !chainIn.isEVM;

  if (!account) {
    return (
      <S.Root onClick={handleConnectClick} disabled={disabled}>
        <S.WalletIcon />
        <S.WalletText>{t('Connect wallet')}</S.WalletText>
      </S.Root>
    );
  }

  return (
    <S.Root isConnected onClick={disconnect} disabled={disabled}>
      <S.WalletLogoWrapper>
        <WalletLogo walletId={walletId} />
      </S.WalletLogoWrapper>
      <S.WalletText>{cutAddress(account)}</S.WalletText>
      <S.TurnOffIcon />
    </S.Root>
  );
});
