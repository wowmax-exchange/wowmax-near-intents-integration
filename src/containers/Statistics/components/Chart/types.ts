import { RequestState } from 'types';

export type Period = 'day' | 'week' | 'month';

export type Measure = 'volume' | 'users';

export type ChartData = {
  data: {
    time: string;
    value: number;
  }[];
  measure: Measure;
  period: Period;
  rollingValue: number;
};

export type Charts = Record<Period, { state: RequestState<ChartData>; expires: number } | null>;
