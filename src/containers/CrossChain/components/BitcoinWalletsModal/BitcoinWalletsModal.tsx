import { SatsConnector, useAccount, useConnect } from '@gobob/sats-wagmi';
import { observer } from 'mobx-react-lite';
import { StaticImageData } from 'next/image';
import { useEffect, useMemo, useState } from 'react';

import { CardDivider, Modal } from 'components';
import { Loader } from 'components/Button/Button.styles';
import { store } from 'store';
import { isDefined } from 'utils/helpers';

import binanceImg from './assets/binance.png';
import bitgetImg from './assets/bitget.png';
import leapImg from './assets/leap.png';
import leatherImg from './assets/leather.svg?url';
// import metamaskImg from './assets/metamask.png';
import okxImg from './assets/okx.png';
import unisatImg from './assets/unisat.png';
import xverseImg from './assets/xverse.png';
import * as S from './BitcoinWalletsModal.styles';

export const logos: Record<string, StaticImageData> = {
  unisat: unisatImg,
  leather: leatherImg,
  xverse: xverseImg,
  bitget: bitgetImg,
  binancew3w: binanceImg,
  'OKX Wallet': okxImg,
  leap: leapImg,
  // metamask_snap: metamaskImg, // don't show
};

export const BitcoinWalletsModal = observer(() => {
  const { isWalletsOpen, closeWallets } = store.bitcoinStore;
  const { isMobile, t } = store.commonStore;
  const { connectors, connectAsync } = useConnect();
  const { address } = useAccount();
  const [connectingId, setConnectingId] = useState('');

  const walletsView = useMemo(() => {
    return Object.entries(logos)
      .map(([id, logo]) => {
        const connector = connectors.find((c) => c.id === id);
        if (!connector) return null;
        return {
          ...connector,
          connector,
          logo,
        };
      })
      .filter(isDefined)
      .sort((a, b) => {
        if (a.ready && b.ready) return 0;
        if (a.ready) return -1;
        if (b.ready) return 1;
        return 0;
      });
  }, [connectors]);

  useEffect(() => {
    closeWallets();
  }, [closeWallets, address]);

  const handleSelect = async (connector: SatsConnector) => {
    setConnectingId(connector.id);
    try {
      await connectAsync({ connector });
    } catch (err) {
      console.log('bitcoin connect err', err);
    }
    setConnectingId('');
  };

  return (
    <Modal isOpen={isWalletsOpen} onRequestClose={closeWallets} maxWidth={368}>
      <S.Root>
        <S.Title>{t('Connect')} Bitcoin Wallet</S.Title>
        <CardDivider />
        <S.Wallets>
          {walletsView.map((w) => {
            const isConnecting = w.id === connectingId;
            const isFound = w.connector.ready;
            return (
              <S.Wallet
                key={w.name}
                isConnecting={isConnecting}
                onClick={() => handleSelect(w.connector)}
                disabled={!!connectingId}
              >
                {logos[w.id] ? (
                  <S.Logo src={logos[w.id].src} width={isMobile ? 28 : 32} />
                ) : (
                  <S.MockLogo />
                )}

                <S.Name>{w.name}</S.Name>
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
