import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import isToday from 'dayjs/plugin/isToday';
import relativeTime from 'dayjs/plugin/relativeTime';
import updateLocale from 'dayjs/plugin/updateLocale';
import utc from 'dayjs/plugin/utc';

import 'dayjs/locale/ko';

import { LOCALES } from 'consts';

dayjs.extend(utc);
dayjs.extend(duration);
dayjs.extend(updateLocale);
dayjs.extend(isToday);

const strictThresholds = [
  { l: 's', r: 1 },
  { l: 'ss', r: 59, d: 'second' },
  { l: 'm', r: 1 },
  { l: 'mm', r: 59, d: 'minute' },
  { l: 'h', r: 1 },
  { l: 'hh', r: 23, d: 'hour' },
  { l: 'd', r: 1 },
  { l: 'dd', r: 365, d: 'day' }, // to show days ago instead of months, years
  { l: 'M', r: 1 },
  { l: 'MM', r: 11, d: 'month' },
  { l: 'y', r: 1 },
  { l: 'yy', r: Infinity, d: 'year' },
];

dayjs.extend(relativeTime, { thresholds: strictThresholds, rounding: Math.floor });

// INFO: error v is not a function https://github.com/iamkun/dayjs/issues/1545

LOCALES.forEach((lang) => {
  dayjs.updateLocale(lang, {
    relativeTime: {
      ...dayjs.Ls[lang].relativeTime,
      ss: dayjs.Ls[lang].relativeTime.s, // a few seconds ago
    },
  });
});

// not working
// console.log('dayjs bug', dayjs(Date.now() - 40_000).fromNow());

export const fromNowAgo = (date: dayjs.ConfigType, withoutSuffix = false) => {
  const minuteAgo = Date.now() - 60_000;
  const paramDate = dayjs(date).valueOf();
  const rightDate = Math.min(minuteAgo, paramDate);
  return dayjs(rightDate).fromNow(withoutSuffix);
};
