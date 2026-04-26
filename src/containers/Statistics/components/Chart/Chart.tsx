import axios from 'axios';
import dayjs from 'dayjs';
import { observer } from 'mobx-react-lite';
import { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useTheme } from 'styled-components';

import { initialRequestState, WOWMAX_API_URL } from 'consts';
import { store } from 'store';
import { RequestState } from 'types';
import { addSeparators, toShortNumber } from 'utils/helpers';
import { LocaleKey } from 'utils/i18n/types';

import * as S from './Chart.styles';
import { ChartData, Charts, Measure, Period } from './types';

const EXPIRES_MS = 10 * 1000; // 10 sec

const CHECK_UPDATE_MS = EXPIRES_MS / 3;

const barPeriods = ['day', 'week', 'month'] as const;

const periodSwitcher: Record<Period, LocaleKey> = {
  day: '24H',
  week: '1W',
  month: '1M',
};

const periodName: Record<Period, LocaleKey> = {
  day: 'Daily',
  week: 'Weekly',
  month: 'Monthly',
};

const periodRollingName: Record<Period, LocaleKey> = {
  day: '24 hours',
  week: '7 days',
  month: '30 days',
};

const measureMap: Record<Measure, LocaleKey> = {
  volume: 'volume',
  users: 'users',
};

const initialCharts = {
  day: null,
  week: null,
  month: null,
};

type Props = {
  measure: Measure;
  initialPeriod?: Period;
};

export const Chart = observer((props: Props) => {
  const { measure, initialPeriod = 'day' } = props;
  const { isMobile, t } = store.commonStore;
  const theme = useTheme();

  const [barPeriod, setBarPeriod] = useState<Period>(initialPeriod);
  const [charts, setCharts] = useState<Charts>(initialCharts);

  const fetch = async () => {
    if (charts[barPeriod]?.state.isLoading) return;

    const setState = (state: Partial<RequestState<ChartData>>) => {
      const prevState = charts[barPeriod]?.state || initialRequestState;
      const newState = { ...prevState, ...state };
      setCharts({ ...charts, [barPeriod]: { state: newState, expires: Date.now() + EXPIRES_MS } });
    };

    try {
      setState({ isLoading: true });
      const response = await axios.get<ChartData>(
        `${WOWMAX_API_URL}/statistics/plot?measure=${measure}&period=${barPeriod}`
      );
      setState({ isLoading: false, isError: false, data: response.data });
    } catch (err) {
      console.log(err);
      setState({ isLoading: false, isError: true, data: null });
    }
  };

  const fetchIfNeeded = () => {
    const hasData = !!charts[barPeriod]?.state.data;
    const isExpired = (charts[barPeriod]?.expires || 0) < Date.now();

    if (!hasData || isExpired) {
      fetch();
    }
  };

  useEffect(() => {
    fetchIfNeeded();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [barPeriod]);

  useEffect(() => {
    const timer = setTimeout(fetchIfNeeded, CHECK_UPDATE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [charts[barPeriod]?.state.data]);

  const toFormat = (value: number) => {
    if (measure === 'volume') return `$${addSeparators(value.toFixed(), ',')}`;
    return addSeparators(value, ',');
  };

  const toXAxisFormat = (value: string) => {
    if (barPeriod === 'day') return dayjs.utc(value).format('D');
    if (barPeriod === 'week') return dayjs.utc(value).format('DD.MM');
    return dayjs.utc(value).format('MMM');
  };

  const toLabelFormatter = (value: string) => {
    if (barPeriod === 'day') return dayjs.utc(value).format('ddd, DD MMM YYYY');
    if (barPeriod === 'week') {
      let endTime = dayjs.utc(value).add(1, 'week').subtract(1, 'day');
      if (endTime.isAfter(dayjs())) endTime = dayjs();
      return `${dayjs.utc(value).format('DD MMM YYYY')} - ${endTime.format('DD MMM YYYY')}`;
    }
    if (barPeriod === 'month') {
      let endTime = dayjs.utc(value).add(1, 'month').subtract(1, 'day');
      if (endTime.isAfter(dayjs())) endTime = dayjs();
      return `${dayjs.utc(value).format('DD MMM YYYY')} - ${endTime.format('DD MMM YYYY')}`;
    }
  };

  const state = charts[barPeriod]?.state;

  return (
    <S.Root>
      <S.Header>
        <S.HeaderInfo>
          <S.Title>
            {t(periodName[barPeriod])} {t(measureMap[measure])}
          </S.Title>
          <S.StatsItem>
            <S.StatsCaption>
              {measure === 'volume' ? t('Trading Volume') : t('Users')}{' '}
              <span>{t('last {{period}}', { period: t(periodRollingName[barPeriod]) })}</span>:
            </S.StatsCaption>
            <S.StatsValue>
              {state?.data?.rollingValue && toFormat(state.data.rollingValue)}
            </S.StatsValue>
          </S.StatsItem>
        </S.HeaderInfo>
        {/* <S.Controls>
          {barPeriods.map((period) => (
            <S.PeriodLabel key={period}>
              <S.PeriodRadio
                type="radio"
                checked={period === barPeriod}
                onChange={() => setBarPeriod(period)}
              />
              <S.PeriodValue>{t(periodSwitcher[period])}</S.PeriodValue>
            </S.PeriodLabel>
          ))}
        </S.Controls> */}
      </S.Header>

      <S.ChartWrapper>
        {(() => {
          if (!state) return null;

          if (state.isLoading && !state.data) {
            return <S.Message>...{t('Loading')}</S.Message>;
          }

          if (state.isError) {
            return <S.Message>{t('An error has occurred.')}</S.Message>;
          }

          const data = state?.data;
          if (data) {
            return (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data.data}
                  margin={{
                    top: 0,
                    right: 0,
                    left: 0,
                    bottom: 0,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="1 3"
                    vertical={false}
                    stroke={theme.colors.stats.chart.dots}
                  />
                  <XAxis
                    dataKey="time"
                    tickFormatter={toXAxisFormat}
                    axisLine={false}
                    tickLine={false}
                    tickMargin={5}
                    interval={barPeriod === 'day' ? 1 : 0}
                    angle={isMobile && barPeriod !== 'day' ? -45 : 0}
                  />
                  <YAxis
                    tickFormatter={toShortNumber}
                    domain={[0, (dataMax: number) => dataMax]}
                    axisLine={false}
                    tickLine={false}
                    tickMargin={5}
                  />
                  <Tooltip
                    formatter={(value) => [toFormat(+value), '']}
                    separator=""
                    labelFormatter={toLabelFormatter}
                    cursor={false}
                  />
                  <Bar
                    dataKey="value"
                    fill={theme.colors.stats.chart.bar}
                    activeBar={<Rectangle fill={theme.colors.stats.chart.barHovered} />}
                    radius={100}
                  />
                </BarChart>
              </ResponsiveContainer>
            );
          }
        })()}
      </S.ChartWrapper>
    </S.Root>
  );
});
