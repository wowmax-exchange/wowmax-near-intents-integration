import { AdapterName, WalletReadyState } from '@tronweb3/tronwallet-abstract-adapter';
import { useWallet } from '@tronweb3/tronwallet-adapter-react-hooks';
import { observer } from 'mobx-react-lite';
import { useEffect } from 'react';

import { CardDivider, Modal } from 'components';
import { Loader } from 'components/Button/Button.styles';
import { store } from 'store';

import * as S from './TronWalletsModal.styles';

export const TronWalletsModal = observer(() => {
  const { isWalletsOpen, closeWallets } = store.tronStore;
  const { isMobile, t } = store.commonStore;
  const { wallets, wallet, connecting, connected, select, connect } = useWallet();

  const walletsView = wallets.sort(({ adapter: a }, { adapter: b }) => {
    if (a.readyState === 'Found' && b.readyState === 'Found') return 0;
    if (a.readyState === 'Found') return -1;
    if (b.readyState === 'Found') return 1;
    return 0;
  });

  useEffect(() => {
    closeWallets();
  }, [closeWallets, connected]);

  const handleSelect = (adapterName: AdapterName) => {
    if (wallet?.adapter.name === adapterName) {
      connect().catch(console.log);
    } else {
      select(adapterName);
    }
  };

  useEffect(() => {
    if (isWalletsOpen) {
      connect().catch(console.log);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wallet]);

  return (
    <Modal isOpen={isWalletsOpen} onRequestClose={closeWallets} maxWidth={368}>
      <S.Root>
        <S.Title>{t('Connect')} Tron Wallet</S.Title>
        <CardDivider />
        <S.Wallets>
          {walletsView.map((w) => {
            const isConnecting = w.adapter.name === wallet?.adapter.name && connecting;
            const isFound = w.adapter.readyState === WalletReadyState.Found;
            return (
              <S.Wallet
                key={w.adapter.name}
                isConnecting={isConnecting}
                onClick={() => handleSelect(w.adapter.name)}
                disabled={connecting}
              >
                <S.Icon src={w.adapter.icon} width={isMobile ? 28 : 32} />
                <S.Name>{w.adapter.name}</S.Name>
                <S.Loader>
                  <Loader />
                </S.Loader>
                {isFound && !isConnecting && <S.Found>{t('Detected')}</S.Found>}
              </S.Wallet>
            );
          })}
        </S.Wallets>
      </S.Root>
    </Modal>
  );
});
