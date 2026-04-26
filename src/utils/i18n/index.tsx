import { Fragment, ReactNode } from 'react';

import { Lang } from 'types';

import { en, ko } from './langs';
import { Locale, LocaleKey } from './types';

const localesMap: { [key in Lang]: Locale } = { en, ko };

const pattern = /\{\{(\w*)\}\}/g;

// source: https://github.com/facebook/react/issues/3386#issuecomment-692412369

const interpolate = (text: string, values: Record<string, ReactNode>) => {
  const matches = text.match(pattern);
  const parts = text.split(pattern);

  if (!matches) {
    return text;
  }

  if (!Object.values(values).some((v) => typeof v !== 'string')) {
    return parts.map((part, i) => (i % 2 === 0 ? part : values[part])).join('');
  }

  return parts.map((part, i) => (
    <Fragment key={part + i}>{i % 2 === 0 ? part : values[part]}</Fragment>
  ));
};

export const getLocaleText = (lang: Lang, key: LocaleKey, values?: Record<string, ReactNode>) => {
  const string = (localesMap[lang] || localesMap.en)[key] || key;

  return values ? interpolate(string, values) : string;
};
