import dayjs from 'dayjs';
import { observer } from 'mobx-react-lite';
import { useState, useRef } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';

import { DataView, Modal } from 'components';
import { periodsMap } from 'consts/copyTrading';
import { store } from 'store';
import { toShortNumber } from 'utils/helpers';

import * as S from './TraderPnlChart.styles';

const COLORS = {
  trader: '#3b82f6',
};

type ChartDot = {
  pnl: number | null;
  time: string | null;
};

export const TraderPnlChart = observer(() => {
  const { trader, period } = store.traderStore;
  const { t } = store.commonStore;

  const [isOpen, setIsOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement | null>(null);

  const rawData = trader?.profit_loss_chart || null;
  const data = rawData ? [...rawData].reverse() : null;

  const isLastDate = (date: string) => date === data?.[0]?.[1];

  const toXAxisFormat = (value: string) => {
    if (!value) return '';
    if (isLastDate(value)) return t('Now') as string;
    if (period === 'day') return dayjs(value).startOf('hour').format('HH:mm');
    return dayjs(value).format('D.MM');
  };

  const toYAxisFormat = (value: number) => {
    return `$${toShortNumber(value)}`;
  };

  const toLabelFormatter = (value: string) => {
    if (period === 'day') return dayjs(value).format('HH:mm, DD MMM YYYY');
    return dayjs(value).format('DD MMM YYYY HH:mm');
  };

  let chartView: ChartDot[] | undefined;
  let minDot = Infinity;
  let maxDot = -Infinity;

  if (data && data.length > 0) {
    chartView = data
      .map((el) => {
        const pnlVal = el && el[0] !== null ? el[0] : null;

        if (pnlVal !== null) {
          if (pnlVal < minDot) minDot = pnlVal;
          if (pnlVal > maxDot) maxDot = pnlVal;
        }

        return { pnl: pnlVal, time: el?.[1] || null };
      })
      .reverse();
  }

  const minRange = 100;
  const yAxisDomain =
    maxDot !== -Infinity && minDot !== Infinity && maxDot - minDot < minRange
      ? [`dataMin - ${minRange}`, `dataMax + ${minRange}`]
      : ['auto', 'auto'];

  const handleClick = () => {
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  // Calculate axis interval to show ~6 ticks regardless of data size
  const getAxisInterval = (): number | 'preserveStartEnd' => {
    const len = chartView?.length || 0;
    if (len <= 8) return 0;
    return Math.max(1, Math.floor(len / 6));
  };

  return (
    <S.Root ref={anchorRef} onClick={handleClick}>
      {/* Mini Chart */}
      <S.MiniChart>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartView}
            margin={{
              top: 16,
              right: 8,
              left: 8,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient id="pnlGradientTrader" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={COLORS.trader} stopOpacity={0.3} />
                <stop offset="100%" stopColor={COLORS.trader} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              tickFormatter={toXAxisFormat}
              axisLine={false}
              tickLine={false}
              tickMargin={4}
              interval={getAxisInterval()}
              fontSize={12}
              fontWeight={500}
            />
            <YAxis
              domain={yAxisDomain}
              tickFormatter={toYAxisFormat}
              axisLine={false}
              tickLine={false}
              tickMargin={4}
              fontSize={12}
              fontWeight={500}
              width={40}
            />
            <ReferenceLine y={0} strokeWidth={1} />
            <Area
              type="linear"
              dataKey="pnl"
              stroke={COLORS.trader}
              strokeWidth={2}
              fill="url(#pnlGradientTrader)"
              connectNulls
            />
          </AreaChart>
        </ResponsiveContainer>
      </S.MiniChart>

      {/* Full Chart Modal */}
      <Modal isOpen={isOpen} onRequestClose={() => setIsOpen(false)} maxWidth={800}>
        <S.BigChartWrapper>
          <S.ChartCaption>
            {t("Trader's PnL")} — {t(periodsMap[period].caption).toString().toUpperCase()}
          </S.ChartCaption>
          <S.BigChart>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartView}
                margin={{
                  top: 16,
                  right: 16,
                  left: 0,
                  bottom: 0,
                }}
              >
                <defs>
                  <linearGradient id="pnlGradientBig" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.trader} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={COLORS.trader} stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  className="chart-vertical-dots"
                />
                <XAxis
                  dataKey="time"
                  tickFormatter={toXAxisFormat}
                  axisLine={false}
                  tickLine={false}
                  tickMargin={8}
                  interval={getAxisInterval()}
                  fontSize={12}
                  fontWeight={500}
                />
                <YAxis
                  tickFormatter={toYAxisFormat}
                  domain={yAxisDomain}
                  axisLine={false}
                  tickLine={false}
                  tickMargin={8}
                  fontSize={12}
                  fontWeight={500}
                  width={55}
                />
                <ReferenceLine y={0} strokeWidth={1} />
                <Tooltip
                  formatter={(value: number) => [
                    <DataView key="pnl" value={value} type="dollars" toFixed={0} />,
                    t("Trader's PnL"),
                  ]}
                  labelFormatter={toLabelFormatter}
                  cursor={{ stroke: COLORS.trader, strokeDasharray: '4 4' }}
                />
                <Area
                  type="linear"
                  dataKey="pnl"
                  name="pnl"
                  stroke={COLORS.trader}
                  strokeWidth={2}
                  fill="url(#pnlGradientBig)"
                  connectNulls
                />
              </AreaChart>
            </ResponsiveContainer>
          </S.BigChart>
          <S.ChartStats>
            <S.ChartStatItem>
              <S.ChartStatLabel>{t('Current PnL')}</S.ChartStatLabel>
              <S.ChartStatValue>
                {trader && <DataView value={trader.profit_loss} type="dollars" hasColor />}
              </S.ChartStatValue>
            </S.ChartStatItem>
            <S.ChartStatItem>
              <S.ChartStatLabel>{t('Peak')}</S.ChartStatLabel>
              <S.ChartStatValue>
                <DataView value={maxDot !== -Infinity ? maxDot : null} type="dollars" />
              </S.ChartStatValue>
            </S.ChartStatItem>
            <S.ChartStatItem>
              <S.ChartStatLabel>{t('Low')}</S.ChartStatLabel>
              <S.ChartStatValue>
                <DataView value={minDot !== Infinity ? minDot : null} type="dollars" />
              </S.ChartStatValue>
            </S.ChartStatItem>
          </S.ChartStats>
        </S.BigChartWrapper>
      </Modal>
    </S.Root>
  );
});
