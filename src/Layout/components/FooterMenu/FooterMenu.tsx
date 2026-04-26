import { observer } from 'mobx-react-lite';
import { StaticImageData } from 'next/image';

import logoBlackSrc from 'assets/images/logoBlack.png';
import logoWhiteSrc from 'assets/images/logoWhite.png';
import { LangSelect, Modal, ThemeSwitcher, Toggle } from 'components';
import { store } from 'store';
import { ThemeMode } from 'styles/theme/types';

import * as S from './FooterMenu.styles';
import { getSecondaryNav } from '../../nav';

const logoMap: Record<ThemeMode, StaticImageData> = {
  dark: logoWhiteSrc,
  light: logoBlackSrc,
};

export const FooterMenu = observer(() => {
  const {
    isFooterMenuOpen,
    closeFooterMenu,
    page,
    themeMode,
    isMarqueeHidden,
    showMarquee,
    hideMarquee,
    t,
  } = store.commonStore;

  const nav = getSecondaryNav();

  return (
    <Modal isOpen={isFooterMenuOpen} onRequestClose={closeFooterMenu} isSwipeable>
      <S.Root>
        <S.Logo href="https://wowmax.exchange" target="_blank" className="wowmax-logo_big">
          <img src={logoMap[themeMode].src} alt="WOWMAX logo" height={36} />
        </S.Logo>

        <S.Nav>
          <ul>
            {nav.map((link) => (
              <li key={link.id}>
                <S.NavLink
                  href={link.href}
                  $isActive={link.id === page}
                  target={link.isTargetBlank ? '_blank' : undefined}
                  onClick={() => setTimeout(closeFooterMenu, 300)}
                >
                  <S.NavIcon data-link-caption={link.title}>{link.Icon}</S.NavIcon>
                  <span>{t(link.title)}</span>
                </S.NavLink>
              </li>
            ))}
          </ul>
        </S.Nav>

        <S.Divider />
        <S.Toggles>
          <div>
            <span>{t('Language')}</span>
            <LangSelect />
          </div>
          <div>
            <span>{t('Light/Dark mode')}</span>
            <ThemeSwitcher />
          </div>
          <div>
            {t('Show live transactions')}{' '}
            <Toggle
              checked={!isMarqueeHidden}
              onChange={isMarqueeHidden ? showMarquee : hideMarquee}
            />
          </div>
        </S.Toggles>
      </S.Root>
    </Modal>
  );
});
