import { useWallet } from '@tronweb3/tronwallet-adapter-react-hooks';
import { observer } from 'mobx-react-lite';

import TurnOffIcon from 'assets/icons/turn-off.svg';
import TronLogo from 'assets/near/chains/tron.svg';
import { store } from 'store';
import { cutAnyAddress } from 'utils/helpers';

import * as S from './TronButton.styles';
import { TronWalletsModal } from '..';

export const TronButton = observer(() => {
  const { wallet, disconnect, connecting } = useWallet();
  const { account, openWallets } = store.tronStore;
  const { t } = store.commonStore;

  return (
    <S.Root>
      {(() => {
        if (connecting) {
          return (
            <S.Button as="div">
              <TronLogo />
              ...{t('Connecting')}
            </S.Button>
          );
        }

        if (!account || !wallet) {
          return (
            <S.Button onClick={openWallets}>
              <TronLogo />
              {t('Connect')} Tron Wallet
            </S.Button>
          );
        }

        return (
          <S.Button as="div" isConnected>
            <img src={wallet.adapter.icon} alt={wallet.adapter.name} width={18} />
            <S.Address>{cutAnyAddress(account, 5)}</S.Address>
            <S.DisconnectButton onClick={disconnect}>
              <TurnOffIcon />
            </S.DisconnectButton>
          </S.Button>
        );
      })()}

      <TronWalletsModal />
    </S.Root>
  );
});
