import { observer } from 'mobx-react-lite';
import { StaticImageData } from 'next/image';
import styled from 'styled-components';

import WalletIcon from 'assets/icons/wallet.svg';
import baseAccountImg from 'assets/images/wallets/baseAccount.svg?url';
import bitgetImg from 'assets/images/wallets/bitget.png';
import burritoImg from 'assets/images/wallets/burrito.png';
import coinbaseImg from 'assets/images/wallets/coinbase.png';
import gateioImg from 'assets/images/wallets/gateio.png';
import metamaskImg from 'assets/images/wallets/metamask.png';
import okxBlackImg from 'assets/images/wallets/okxBlack.png';
import okxWhiteImg from 'assets/images/wallets/okxWhite.png';
import walletConnectImg from 'assets/images/wallets/walletConnect.png';
import walletDarkImg from 'assets/images/wallets/walletDark.png';
import walletLightImg from 'assets/images/wallets/walletLight.png';
import { store } from 'store';
import { ThemeMode } from 'styles/theme/types';
import { WalletId } from 'types';

type Logo = ({ img: StaticImageData } | { imgByTheme: Record<ThemeMode, StaticImageData> }) & {
  alt: string;
  width?: number;
};

const DefaultWallet = styled.div`
  margin-right: 2px;
  display: flex;
  align-items: center;
  transition: 0.15s;

  svg {
    path {
      stroke: ${(props) => props.theme.colors.text};
    }
  }
`;

const logos: Record<WalletId | 'default', Logo | null> = {
  default: null,
  injected: null,
  metaMask: {
    img: metamaskImg,
    alt: 'Metamask',
  },
  walletConnect: {
    img: walletConnectImg,
    alt: 'WalletConnect',
  },
  coinbase: {
    img: coinbaseImg,
    alt: 'Coinbase',
  },
  binance: {
    imgByTheme: {
      dark: walletLightImg,
      light: walletDarkImg,
    },
    alt: 'Binance Wallet',
  },
  burrito: {
    img: burritoImg,
    alt: 'Burrito',
  },
  okx: {
    imgByTheme: {
      dark: okxWhiteImg,
      light: okxBlackImg,
    },
    alt: 'OKX',
  },
  bitget: {
    img: bitgetImg,
    alt: 'Bitget Wallet',
  },
  gate: {
    img: gateioImg,
    alt: 'Gate Wallet',
    width: 20,
  },
  baseAccount: {
    img: baseAccountImg,
    alt: 'BaseAccount',
    width: 14,
  },
};

const DEFAULT_LOGO_WIDTH = 24;

type Props = { walletId: WalletId | undefined };

export const WalletLogo = observer((props: Props) => {
  const { walletId } = props;
  const { themeMode } = store.commonStore;
  const logo = logos[walletId || 'default'];

  if (!logo) {
    return (
      <DefaultWallet>
        <WalletIcon />
      </DefaultWallet>
    );
  }

  const img = 'img' in logo ? logo.img : logo.imgByTheme[themeMode];
  const width = logo.width || DEFAULT_LOGO_WIDTH;

  return <img src={img.src} alt={logo.alt} width={width} />;
});
