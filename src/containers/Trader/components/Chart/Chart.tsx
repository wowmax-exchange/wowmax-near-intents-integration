import dayjs from 'dayjs';
import merge from 'lodash.merge';
import { observer } from 'mobx-react-lite';
import { useRef, useState } from 'react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  LabelList,
  LabelProps,
} from 'recharts';

import CloseIcon from 'assets/icons/close.svg';
import { DataView, NoSsr, Popover } from 'components';
import { store } from 'store';
import { Period } from 'types';
import { googleEvent, toShortNumber } from 'utils/helpers';

import * as S from './Chart.styles';

const DOTS: Record<Period, number> = {
  day: 25,
  month: 31,
  quarter: 91,
  half_year: 183,
  year: 366,
};

// const SMALL_DOTS = 7;

const HOUR = 1000 * 60 * 60;
const DAY = HOUR * 24;

const config = {
  profit_loss: {
    caption: 'PnL',
    unit: '$',
    dataViewProps: { type: 'dollars', toFixed: 0 },
  },
  roi: {
    caption: 'ROI',
    unit: '%',
    dataViewProps: { type: 'percent', toFixed: 1 },
  },
} as const;

const dataViewProps = {
  profit_loss: { type: 'dollars', toFixed: 0 },
  roi: { type: 'percent', toFixed: 1 },
} as const;

const renderDot = (props: LabelProps & { dotsAmount: number; id: keyof typeof dataViewProps }) => {
  const { x = 0, y = 0, value = 0, index, dotsAmount, id } = props;
  if (index === undefined || index < dotsAmount - 1) return null;

  const { isMobile } = store.commonStore;

  return (
    <g className="recharts-label" key={value}>
      <svg width="36" height="36" viewBox="0 0 36 36" x={+x - 18} y={+y - 18}>
        <circle cx="18" cy="18" r="7.5" fill="#6570F6" />
        <circle opacity="0.3" cx="18" cy="18" r="12" fill="#6570F6" />
        <circle opacity="0.1" cx="18" cy="18" r="18" fill="#6570F6" />
      </svg>
      <text x={x} y={+y - (isMobile ? 18 : 22)} textAnchor="middle">
        <tspan>
          <DataView value={+value} asTag="tspan" {...dataViewProps[id]} />
        </tspan>
      </text>
    </g>
  );
};

type Dot = {
  value: number | null;
  time: string | null;
};

type Props = {
  id: 'profit_loss' | 'roi';
};

export const Chart = observer((props: Props) => {
  const { id } = props;
  const { period, trader } = store.traderStore;
  const { isMobile, t } = store.commonStore;
  const { caption, unit, dataViewProps } = config[id];

  const [isOpen, setIsOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement | null>(null);

  const data = trader ? [...trader[`${id}_chart`]].reverse() : null;

  const isLastDate = (date: string) => date === data?.[0]?.[1];

  const toXAxisFormat = (value: string, i: number) => {
    if (!value) return '';
    if (isLastDate(value)) return t('Now') as string;
    if (period === 'day') return dayjs(value).format('H:00'); // h:mm A
    return dayjs(value).format('D.MM');
  };

  const toYAxisFormat = (value: string) => {
    if (id === 'profit_loss') return `${toShortNumber(+value)}`;
    if (id === 'roi') return `${+(+value).toFixed(1)}%`;
    return '';
  };

  const toLabelFormatter = (value: string, payload: any) => {
    if (isLastDate(payload[0]?.payload?.time)) return t('Now');
    if (period === 'day') return dayjs(value).format('HH:mm, DD MMM YYYY');
    return dayjs(value).format('DD MMM YYYY');
  };

  let chartView: Dot[] | undefined;
  let minDot = Infinity;
  let maxDot = -Infinity;

  if (data) {
    const lastCeilDot = data[1] ? dayjs(data[1][1]).valueOf() : null;
    const lastDot = dayjs(data[0]?.[1]).valueOf();
    const timeTick = period === 'day' ? HOUR : DAY;

    const dots = merge(Array(DOTS[period]).fill(null), [...data]);

    chartView = dots
      .map((el, i) => {
        if (!el) {
          return {
            value: null,
            time: lastCeilDot ? lastCeilDot - timeTick * (i - 1) : lastDot - timeTick * i,
          };
        } else {
          if (el[0] < minDot) minDot = el[0];
          if (el[0] > maxDot) maxDot = el[0];

          return {
            value: el[0],
            time: el[1],
          };
        }
      })
      .reverse();
  }

  const dataType = config[id].dataViewProps.type;
  const minRange = dataType === 'dollars' ? 100 : dataType === 'percent' ? 1 : 0;
  const yAxisDomain =
    maxDot - minDot < minRange
      ? [`dataMin - ${minRange}`, `dataMax + ${minRange}`]
      : ['auto', 'auto'];

  return (
    <S.Root
      ref={anchorRef}
      onClick={
        !isOpen
          ? () => {
              setIsOpen(true);
              googleEvent(`address-graph`);
            }
          : undefined
      }
    >
      <NoSsr>
        <S.SmallChart>
          {/* TODO: extra chart warnings, remove fixed height, 100% instead */}
          <ResponsiveContainer width="100%" height={isMobile ? 36 : 40}>
            <LineChart
              data={chartView}
              margin={{
                top: 8,
                right: 8,
                left: 8,
                bottom: 8,
              }}
            >
              <Line dataKey="value" stroke="#6066F3" dot={false} />
              <YAxis domain={yAxisDomain} hide />
            </LineChart>
          </ResponsiveContainer>
        </S.SmallChart>
      </NoSsr>

      <Popover
        open={isOpen}
        onClose={() => setIsOpen(false)}
        {...(isMobile
          ? {
              anchorOrigin: {
                vertical: 'center',
                horizontal: 'center',
              },
              transformOrigin: {
                vertical: 'center',
                horizontal: 'center',
              },
            }
          : {
              anchorEl: anchorRef.current,
              align: 'right',
            })}
      >
        <S.BigChartWrapper>
          <S.Caption>{t(caption) + `, ${unit}`}</S.Caption>
          <S.BigChart>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartView}
                margin={{
                  top: 0,
                  right: 0,
                  left: 0,
                  bottom: 0,
                }}
              >
                <defs>
                  <linearGradient id={`trader-chart`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6066F3" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#8AAAFF" stopOpacity={0.1} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="1 3"
                  vertical={false}
                  className="chart-vertical-dots"
                />
                <XAxis
                  dataKey="time"
                  tickFormatter={toXAxisFormat}
                  axisLine={false}
                  tickLine={false}
                  tickMargin={5}
                  interval={Math.floor(DOTS[period] / 10)}
                  angle={isMobile ? -45 : 0}
                />
                <YAxis
                  tickFormatter={toYAxisFormat}
                  domain={yAxisDomain}
                  axisLine={false}
                  tickLine={false}
                  tickMargin={5}
                />
                <Tooltip
                  formatter={(value, i) => [
                    <DataView key={i} value={+value} {...dataViewProps} />,
                    '',
                  ]}
                  separator=""
                  labelFormatter={toLabelFormatter}
                  cursor={{ stroke: '#6570F6', strokeDasharray: 2 }}
                />
                <Area dataKey="value" stroke="#6066F3" fillOpacity={1} fill={`url(#trader-chart)`}>
                  <LabelList
                    dataKey="value"
                    position="top"
                    content={(props) =>
                      renderDot({ ...props, dotsAmount: chartView?.length || 0, id })
                    }
                  />
                </Area>
              </AreaChart>
            </ResponsiveContainer>
          </S.BigChart>
        </S.BigChartWrapper>
        <S.CloseButton onClick={() => setIsOpen(false)}>
          <CloseIcon />
        </S.CloseButton>
      </Popover>
    </S.Root>
  );
});
