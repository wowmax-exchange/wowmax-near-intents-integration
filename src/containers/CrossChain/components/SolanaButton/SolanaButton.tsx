import { UiWallet, useDisconnect } from '@wallet-standard/react';
import { observer } from 'mobx-react-lite';

import TurnOffIcon from 'assets/icons/turn-off.svg';
import SolanaLogo from 'assets/near/chains/solana.svg';
import { useSolanaContext } from 'core/crossChain/solana/SolanaProvider';
import { store } from 'store';
import { cutAnyAddress } from 'utils/helpers';

import * as S from './SolanaButton.styles';
import { SolanaWalletsModal } from '..';

const AccountButton = (props: { wallet: UiWallet; account: string }) => {
  const { wallet, account } = props;
  const { setAccount, setSelectedWallet } = store.solanaStore;
  const [, disconnect] = useDisconnect(wallet);

  const handleDisconnect = async () => {
    try {
      await disconnect();
      setAccount(null);
      setSelectedWallet(null);
    } catch (err) {
      console.error('disconnect solana error', err);
    }
  };

  return (
    <S.Button as="div" isConnected>
      <img src={wallet.icon} alt={wallet.name} width={18} />
      <S.Address>{cutAnyAddress(account, 5)}</S.Address>
      <S.DisconnectButton onClick={handleDisconnect}>
        <TurnOffIcon />
      </S.DisconnectButton>
    </S.Button>
  );
};

export const SolanaButton = observer(() => {
  const { account, selectedWallet, openWallets } = store.solanaStore;
  const { t } = store.commonStore;
  const { wallet } = useSolanaContext();

  return (
    <S.Root>
      {(() => {
        if (selectedWallet && !account) {
          return (
            <S.Button as="div">
              <SolanaLogo />
              ...{t('Connecting')}
            </S.Button>
          );
        }

        if (!account || !wallet) {
          return (
            <S.Button onClick={openWallets}>
              <SolanaLogo />
              {t('Connect')} Solana Wallet
            </S.Button>
          );
        }

        return <AccountButton wallet={wallet} account={account} />;
      })()}

      <SolanaWalletsModal />
    </S.Root>
  );
});
