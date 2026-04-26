import { UiWallet, useConnect } from '@wallet-standard/react';
import { toJS } from 'mobx';
import { observer } from 'mobx-react-lite';
import { useEffect } from 'react';

import { CardDivider, Modal } from 'components';
import { Loader } from 'components/Button/Button.styles';
import { useSolanaContext } from 'core/crossChain/solana/SolanaProvider';
import { store } from 'store';

import { defaultWallets } from './consts';
import * as S from './SolanaWalletsModal.styles';

type WalletView = {
  name: string;
  icon: string;
  wallet: UiWallet | null;
  url?: string;
};

const DetectedWallet = observer((props: WalletView & { wallet: UiWallet }) => {
  const { wallet, ...w } = props;
  const { selectedWallet, setSelectedWallet, setAccount } = store.solanaStore;
  const { isMobile, t } = store.commonStore;

  const [isConnecting, connect] = useConnect(toJS(wallet));

  const handleSelect = async () => {
    try {
      setSelectedWallet(wallet.name);
      const accounts = await connect();

      if (accounts && accounts.length > 0) {
        const account = accounts[0];
        if (account) {
          setAccount(account.address);
        } else {
          setSelectedWallet(null);
        }
      }
    } catch (err) {
      console.log('connect solana error', err);
      setSelectedWallet(null);
    }
  };

  return (
    <S.Wallet
      key={w.name}
      isConnecting={isConnecting}
      onClick={handleSelect}
      disabled={!!selectedWallet}
    >
      <S.Icon src={w.icon} width={isMobile ? 28 : 32} />
      <S.Name>{w.name}</S.Name>
      <S.Loader>
        <Loader />
      </S.Loader>
      {!isConnecting && <S.Found>{t('Detected')}</S.Found>}
    </S.Wallet>
  );
});

const UndetectedWallet = observer((w: WalletView) => {
  if (!w.url) return null;
  const { selectedWallet } = store.solanaStore;
  const { isMobile } = store.commonStore;

  return (
    <S.Wallet
      key={w.name}
      isConnecting={false}
      as="a"
      style={selectedWallet ? { pointerEvents: 'none' } : undefined}
      href={w.url}
      target="_blank"
      rel="noreferrer noopener"
    >
      <S.Icon src={w.icon} width={isMobile ? 28 : 32} />
      <S.Name>{w.name}</S.Name>
    </S.Wallet>
  );
});

export const SolanaWalletsModal = observer(() => {
  const { isWalletsOpen, closeWallets } = store.solanaStore;
  const { t } = store.commonStore;
  const { wallets, wallet } = useSolanaContext();

  const walletsView: WalletView[] = wallets.map((wallet) => ({
    name: wallet.name,
    icon: wallet.icon,
    wallet,
  }));

  Object.entries(defaultWallets).forEach(([name, info]) => {
    if (walletsView.find((w) => w.name === name)) return;
    walletsView.push({ name, ...info, wallet: null });
  });

  useEffect(() => {
    closeWallets();
  }, [closeWallets, wallet]);

  return (
    <Modal isOpen={isWalletsOpen} onRequestClose={closeWallets} maxWidth={368}>
      <S.Root>
        <S.Title>{t('Connect')} Solana Wallet</S.Title>
        <CardDivider />
        <S.Wallets>
          {walletsView.map((w) => {
            const wallet = w.wallet;
            if (wallet) {
              return <DetectedWallet key={w.name} {...w} wallet={wallet} />;
            } else {
              return <UndetectedWallet key={w.name} {...w} />;
            }
          })}
        </S.Wallets>
      </S.Root>
    </Modal>
  );
});
