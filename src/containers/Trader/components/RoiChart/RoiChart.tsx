import dayjs from 'dayjs';
import { observer } from 'mobx-react-lite';
import { useState, useRef } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ReferenceLine,
} from 'recharts';

import { Modal } from 'components';
import { periodsMap } from 'consts/copyTrading';
import { store } from 'store';

import * as S from './RoiChart.styles';

const COLORS = {
  trader: '#3b82f6',
  followers: '#8b5cf6',
};

type ChartDot = {
  traderRoi: number | null;
  followersRoi: number | null;
  time: string;
};

/**
 * Extract date part from ISO string for comparison (YYYY-MM-DD)
 */
const getDateKey = (isoString: string): string => {
  return isoString.split('T')[0];
};

export const RoiChart = observer(() => {
  const { trader, period } = store.traderStore;
  const { t } = store.commonStore;

  const [isOpen, setIsOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement | null>(null);

  // Get ROI chart data for trader and followers
  const rawTraderRoiData = trader?.roi_chart || null;
  const rawFollowersRoiData = trader?.f_roi_chart || null;

  const toXAxisFormat = (value: string) => {
    if (!value) return '';
    if (period === 'day') return dayjs(value).startOf('hour').format('HH:mm');
    return dayjs(value).format('D.MM');
  };

  const toYAxisFormat = (value: number) => {
    return `${value}%`;
  };

  const toLabelFormatter = (value: string) => {
    if (period === 'day') return dayjs(value).format('HH:mm, DD MMM YYYY');
    return dayjs(value).format('DD MMM YYYY HH:mm');
  };

  let chartView: ChartDot[] | undefined;

  if (rawTraderRoiData && rawTraderRoiData.length > 0) {
    // Create a map of followers data by date/time for quick lookup
    const followersMap = new Map<string, number>();
    if (rawFollowersRoiData) {
      rawFollowersRoiData.forEach(([value, time]) => {
        if (time) {
          // For 24h period, use full time; for others, use date part
          const key = period === 'day' ? time : getDateKey(time);
          followersMap.set(key, value);
        }
      });
    }

    // Build chart data using trader data as base, matching followers
    // Backend already provides starting point at 0
    chartView = rawTraderRoiData.map(([traderValue, time]) => {
      const key = period === 'day' ? time : getDateKey(time);
      const followersValue = followersMap.get(key);

      return {
        traderRoi: traderValue !== null ? Math.round(traderValue) : null,
        followersRoi: followersValue !== undefined ? Math.round(followersValue) : null,
        time,
      };
    });
  }

  // Calculate axis interval to show ~6 ticks regardless of data size
  const getAxisInterval = (): number | 'preserveStartEnd' => {
    const len = chartView?.length || 0;
    if (len <= 8) return 0;
    return Math.max(1, Math.floor(len / 6));
  };

  const handleClick = () => {
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  const renderLegend = () => (
    <S.ChartLegend>
      <S.LegendItem>
        <S.LegendColor color={COLORS.followers} />
        <S.LegendLabel color={COLORS.followers}>{t('Followers')}</S.LegendLabel>
      </S.LegendItem>
      <S.LegendItem>
        <S.LegendColor color={COLORS.trader} />
        <S.LegendLabel color={COLORS.trader}>{t('Trader')}</S.LegendLabel>
      </S.LegendItem>
    </S.ChartLegend>
  );

  return (
    <S.Root ref={anchorRef} onClick={handleClick}>
      {/* Mini Chart */}
      {renderLegend()}
      <S.ChartWrapper>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartView}
            margin={{
              top: 16,
              right: 8,
              left: 8,
              bottom: 0,
            }}
          >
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
              tickFormatter={toYAxisFormat}
              domain={['auto', 'auto']}
              axisLine={false}
              tickLine={false}
              tickMargin={4}
              fontSize={12}
              fontWeight={500}
              width={40}
            />
            <ReferenceLine y={0} strokeWidth={1} />
            <Line
              type="linear"
              dataKey="traderRoi"
              stroke={COLORS.trader}
              strokeWidth={2}
              dot={false}
              connectNulls
            />
            <Line
              type="linear"
              dataKey="followersRoi"
              stroke={COLORS.followers}
              strokeWidth={2}
              dot={false}
              connectNulls
            />
          </LineChart>
        </ResponsiveContainer>
      </S.ChartWrapper>

      {/* Full Chart Modal */}
      <Modal isOpen={isOpen} onRequestClose={() => setIsOpen(false)} maxWidth={800}>
        <S.BigChartWrapper>
          <S.ChartCaption>
            {t('ROI: Trader vs Followers')} —{' '}
            {t(periodsMap[period].caption).toString().toUpperCase()}
          </S.ChartCaption>
          <S.BigChart>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartView}
                margin={{
                  top: 16,
                  right: 16,
                  left: 0,
                  bottom: 0,
                }}
              >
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
                  domain={['auto', 'auto']}
                  axisLine={false}
                  tickLine={false}
                  tickMargin={8}
                  fontSize={12}
                  fontWeight={500}
                  width={45}
                />
                <ReferenceLine y={0} strokeWidth={1} />
                <Tooltip
                  formatter={(value: number, name: string) => {
                    const label = name === 'traderRoi' ? t('Trader') : t('Followers');
                    return [`${value}%`, label];
                  }}
                  labelFormatter={toLabelFormatter}
                  cursor={{ stroke: COLORS.trader, strokeDasharray: '4 4' }}
                />
                <Legend content={() => renderLegend()} />
                <Line
                  type="linear"
                  dataKey="traderRoi"
                  name="traderRoi"
                  stroke={COLORS.trader}
                  strokeWidth={2}
                  dot={false}
                  connectNulls
                />
                <Line
                  type="linear"
                  dataKey="followersRoi"
                  name="followersRoi"
                  stroke={COLORS.followers}
                  strokeWidth={2}
                  dot={false}
                  connectNulls
                />
              </LineChart>
            </ResponsiveContainer>
          </S.BigChart>
          <S.ChartStats>
            <S.ChartStatItem>
              <S.ChartStatLabel>{t('Trader ROI')}</S.ChartStatLabel>
              <S.ChartStatValue style={{ color: COLORS.trader }}>
                {trader?.roi !== null && trader?.roi !== undefined
                  ? `${Math.round(trader.roi)}%`
                  : '—'}
              </S.ChartStatValue>
            </S.ChartStatItem>
            <S.ChartStatItem>
              <S.ChartStatLabel>{t('Followers ROI')}</S.ChartStatLabel>
              <S.ChartStatValue style={{ color: COLORS.followers }}>
                {trader?.fRoi !== null && trader?.fRoi !== undefined
                  ? `${Math.round(trader.fRoi)}%`
                  : '—'}
              </S.ChartStatValue>
            </S.ChartStatItem>
          </S.ChartStats>
        </S.BigChartWrapper>
      </Modal>
    </S.Root>
  );
});
