import { observer } from 'mobx-react-lite';
import { useState, useRef } from 'react';

import ArrowDown from 'assets/icons/arrow-down.svg';
import MenuIcon from 'assets/icons/menu.svg';
import { Popover, Toggle } from 'components';
import { store } from 'store';

import * as S from './HeaderMenu.styles';
import { getSecondaryNav } from '../../nav';

export const HeaderMenu = observer(() => {
  const { page, isMarqueeHidden, showMarquee, hideMarquee, t } = store.commonStore;
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const nav = getSecondaryNav();

  return (
    <S.Root ref={rootRef}>
      <S.Select isOpen={isOpen} onClick={() => setIsOpen(!isOpen)}>
        <MenuIcon />
        <ArrowDown />
      </S.Select>
      <Popover
        open={isOpen}
        onClose={() => setIsOpen(false)}
        anchorEl={rootRef.current}
        align="right"
      >
        <S.Menu>
          <S.Nav>
            <S.List>
              {nav.map((link) => (
                <S.Item key={link.id}>
                  <S.NavLink
                    href={link.href}
                    $isActive={link.id === page}
                    target={link.isTargetBlank ? '_blank' : undefined}
                    onClick={() => setTimeout(() => setIsOpen(false), 0)}
                  >
                    <S.NavIcon data-link-caption={link.title}>{link.Icon}</S.NavIcon>
                    <span>{t(link.title)}</span>
                    {/* <S.SelectedIcon /> */}
                  </S.NavLink>
                </S.Item>
              ))}
            </S.List>
          </S.Nav>
          <S.Divider />
          <S.Marquee>
            <span>{t('Show live transactions')}</span>
            <Toggle
              checked={!isMarqueeHidden}
              onChange={isMarqueeHidden ? showMarquee : hideMarquee}
            />
          </S.Marquee>
        </S.Menu>
      </Popover>
    </S.Root>
  );
});
