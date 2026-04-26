import { observer } from 'mobx-react-lite';

import MenuIcon from 'assets/icons/menu.svg';
import { NoSsr } from 'components';
import { getMainNav } from 'Layout/nav';
import { store } from 'store';

import * as S from './Footer.styles';

export const Footer = observer(() => {
  const { chainId: web3ChainId } = store.web3Store;
  const { chainId: ctChainId } = store.copyTradingStore;
  const { tokenInAddress, tokenOutAddress } = store.swapStore;
  const { page, openFooterMenu, t } = store.commonStore;

  const nav = getMainNav({
    swap: { chainId: web3ChainId, tokenInAddress, tokenOutAddress },
    copyTrading: { chainId: ctChainId },
  });

  return (
    <S.Root>
      <NoSsr>
        <S.Nav>
          <ul>
            {nav.map(({ Icon, ...el }) => (
              <li key={el.id} data-nav-caption={el.title}>
                <S.NavLink
                  href={el.href}
                  $isActive={el.id === page}
                  target={el.isTargetBlank ? '_blank' : undefined}
                >
                  <S.NavIcon data-link-caption={el.title}>{Icon}</S.NavIcon>
                  {t(el.title)}
                </S.NavLink>
              </li>
            ))}
            <li>
              <S.NavLink as="button" onClick={openFooterMenu}>
                <S.NavIcon>
                  <MenuIcon />
                </S.NavIcon>
                {t('Menu')}
              </S.NavLink>
            </li>
          </ul>
        </S.Nav>
      </NoSsr>
    </S.Root>
  );
});
