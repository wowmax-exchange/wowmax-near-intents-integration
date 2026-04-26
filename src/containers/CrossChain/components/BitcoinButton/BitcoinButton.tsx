import { useAccount, useDisconnect } from '@gobob/sats-wagmi';
import { observer } from 'mobx-react-lite';

import TurnOffIcon from 'assets/icons/turn-off.svg';
import BitcoinLogo from 'assets/images/bitcoin.svg';
import { store } from 'store';
import { cutAnyAddress } from 'utils/helpers';

import * as S from './BitcoinButton.styles';
import { BitcoinWalletsModal } from '..';
import { logos } from '../BitcoinWalletsModal/BitcoinWalletsModal';

export const BitcoinButton = observer(() => {
  const { account, openWallets } = store.bitcoinStore;
  const { t } = store.commonStore;
  const { connector } = useAccount();
  const { disconnect } = useDisconnect();

  return (
    <S.Root>
      {(() => {
        if (!account || !connector) {
          return (
            <S.Button onClick={openWallets}>
              <BitcoinLogo />
              {t('Connect')} Bitcoin Wallet
            </S.Button>
          );
        }

        return (
          <S.Button as="div" isConnected>
            <img src={logos[connector.id].src} alt={connector.name} width={18} />
            <S.Address>{cutAnyAddress(account, 5)}</S.Address>
            <S.DisconnectButton onClick={() => disconnect()}>
              <TurnOffIcon />
            </S.DisconnectButton>
          </S.Button>
        );
      })()}

      <BitcoinWalletsModal />
    </S.Root>
  );
});
