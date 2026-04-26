import { darkTheme } from './darkTheme';
import { lightTheme } from './lightTheme';
import { ThemeMode, Theme } from './types';

export const theme: Record<ThemeMode, Theme> = {
  dark: darkTheme,
  light: lightTheme,
};
