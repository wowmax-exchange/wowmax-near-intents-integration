import { darkTheme, lightTheme, Theme } from '@rainbow-me/rainbowkit';
import merge from 'lodash.merge';

import { theme } from '../theme';
import { ThemeMode } from '../theme/types';

export const getRainbowTheme = (themeMode: ThemeMode) => {
  const t = theme[themeMode];
  const themeFn = themeMode === 'light' ? lightTheme : darkTheme;

  return merge(themeFn(), {
    blurs: {
      modalOverlay: 'blur(8px)',
    },
    colors: {
      accentColor: t.colors.accent,
      actionButtonBorder: 'transparent',
      actionButtonSecondaryBackground: t.colors.controlHovered,
      closeButton: t.colors.text,
      closeButtonBackground: t.colors.controlHovered,
      menuItemBackground: t.colors.controlHovered,
      modalBackdrop: t.colors.modal.overlay,
      modalBackground: t.colors.modal.bg,
      modalBorder: t.colors.border,
      modalTextSecondary: t.colors.text,
      profileForeground: t.colors.modal.bg,
    },
    fonts: {
      body: 'Roboto',
    },
    radii: {
      menuButton: '8px',
    },
    shadows: {
      dialog: t.colors.modal.shadow,
    },
  } as Theme);
};
