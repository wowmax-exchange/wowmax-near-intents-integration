import { en } from './langs';

export type LocaleKey = keyof typeof en;

export type Locale = { [key in LocaleKey]: string };
