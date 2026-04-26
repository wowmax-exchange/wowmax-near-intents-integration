import { observer } from 'mobx-react-lite';
import { StaticImageData } from 'next/image';

import logoSmallSrc from 'assets/images/logo-small.png';
import logoBlackSrc from 'assets/images/logoBlack.png';
import logoWhiteSrc from 'assets/images/logoWhite.png';
import { Beta, ChainSwitcher, LangSelect, ThemeSwitcher, WalletButton } from 'components';
import { store } from 'store';
import { ThemeMode } from 'styles/theme/types';

import * as S from './Header.styles';
import { HeaderMenu } from '../';
import { getMainNav } from '../../nav';

const logoMap: Record<ThemeMode, StaticImageData> = {
  dark: logoWhiteSrc,
  light: logoBlackSrc,
};

export const Header = observer(() => {
  const { chainId: web3ChainId } = store.web3Store;
  const { chainId: ctChainId } = store.copyTradingStore;
  const { tokenInAddress, tokenOutAddress } = store.swapStore;
  const { page, themeMode, t } = store.commonStore;

  const nav = getMainNav({
    swap: { chainId: web3ChainId, tokenInAddress, tokenOutAddress },
    copyTrading: { chainId: ctChainId },
  });

  return (
    <S.Root>
      <S.Logo href="https://wowmax.exchange" target="_blank" className="wowmax-logo_big">
        <img src={logoMap[themeMode].src} alt="WOWMAX logo" height={36} />
      </S.Logo>
      <S.Logo href="https://wowmax.exchange" target="_blank" className="wowmax-logo_small">
        <img src={logoSmallSrc.src} alt="WOWMAX logo" height={36} />
      </S.Logo>
      <S.Nav>
        <ul>
          {nav.map((el) => (
            <li key={el.id + el.href}>
              <S.NavLink
                href={el.href}
                $isActive={el.id === page}
                target={el.isTargetBlank ? '_blank' : undefined}
              >
                {t(el.title)}
              </S.NavLink>
              {el.id === 'copy-trading' && <Beta />}
            </li>
          ))}
        </ul>
      </S.Nav>
      <S.Buttons>
        <S.ChainSwitcherWrapper>
          <ChainSwitcher />
        </S.ChainSwitcherWrapper>
        <S.WalletButtonWrapper>
          <WalletButton />
        </S.WalletButtonWrapper>
        <S.ThemeSwitcherWrapper>
          <ThemeSwitcher />
        </S.ThemeSwitcherWrapper>
        <S.LangWrapper>
          <LangSelect />
        </S.LangWrapper>
        <S.HeaderMenuWrapper>
          <HeaderMenu />
        </S.HeaderMenuWrapper>
      </S.Buttons>
    </S.Root>
  );
});
