import { observer } from 'mobx-react-lite';

import MoonSmallIcon from 'assets/icons/moon-small.svg';
import MoonIcon from 'assets/icons/moon.svg';
import SunSmallIcon from 'assets/icons/sun-small.svg';
import SunIcon from 'assets/icons/sun.svg';
import { store } from 'store';

import * as S from './ThemeSwitcher.styles';

export const ThemeSwitcher = observer(() => {
  const { themeMode, setThemeMode } = store.commonStore;
  const toggleMode = () => setThemeMode(themeMode === 'dark' ? 'light' : 'dark');

  return (
    <S.Root onClick={toggleMode}>
      <S.IconWrapper>
        <SunIcon data-desktop-only />
        <SunSmallIcon data-mobile-only />
      </S.IconWrapper>
      <S.IconWrapper>
        <MoonIcon data-desktop-only />
        <MoonSmallIcon data-mobile-only />
      </S.IconWrapper>
      <S.RoundWrapper>
        <S.Round>
          {themeMode === 'light' && (
            <>
              <SunIcon data-desktop-only />
              <SunSmallIcon data-mobile-only />
            </>
          )}
          {themeMode === 'dark' && (
            <>
              <MoonIcon data-desktop-only />
              <MoonSmallIcon data-mobile-only />
            </>
          )}
        </S.Round>
      </S.RoundWrapper>
    </S.Root>
  );
});
