import { CT_CHAINS, PERIODS } from 'consts/copyTrading';
import { Period } from 'types';
import {
  FilterConfig,
  FilterField,
  Filters,
  FiltersByPeriods,
  FiltersMap,
} from 'types/copyTrading';

// Filter configurations - 5 filters total
// trades, winrate, taker: MIN only (track on RIGHT)
// avg_hold, avg_entry: MAX only (track on LEFT)
export const FILTER_CONFIGS: Record<FilterField, FilterConfig> = {
  trades: {
    type: 'min',
    steps: [0, 1, 2, 3, 5, 10, 25, 50, 100],
    label: 'Min. Trades',
    hint: 'filter_hint_trades',
    formatLabel: (v) => String(v),
  },
  winrate: {
    type: 'min',
    steps: [0, 50, 60, 70, 80, 90, 100],
    label: 'Min. WinRate',
    hint: 'filter_hint_winrate',
    formatLabel: (v) => `${v}%`,
  },
  taker: {
    type: 'min',
    steps: [0, 50, 60, 70, 80, 90, 100],
    label: 'Min. Taker',
    hint: 'filter_hint_taker',
    formatLabel: (v) => `${v}%`,
  },
  avg_hold: {
    type: 'max',
    steps: [0.083, 1, 6, 24, 72, 168, 99999],
    label: 'Max. Avg Hold',
    hint: 'filter_hint_avg_hold',
    formatLabel: (v) => {
      if (v >= 99999) return 'OFF';
      if (v < 1) return '5min';
      if (v < 24) return `${v}h`;
      if (v < 48) return '1d';
      return `${Math.round(v / 24)}d`;
    },
  },
  avg_entry: {
    type: 'max',
    steps: [0.05, 0.1, 0.2, 0.5, 99],
    label: 'Max. Avg Entry',
    hint: 'filter_hint_avg_entry',
    formatLabel: (v) => {
      if (v >= 99) return 'OFF';
      return `${Math.round(v * 100)}\u00A2`;
    },
  },
};

export const FILTERS_FIELDS = Object.keys(FILTER_CONFIGS) as FilterField[];

// Get "off" value for a filter (no filtering applied)
export const getFilterOffValue = (field: FilterField): number => {
  const config = FILTER_CONFIGS[field];
  if (config.type === 'min') {
    return config.steps[0]; // 0 for MIN filters
  } else {
    return config.steps[config.steps.length - 1]; // last step for MAX filters (OFF)
  }
};

// Smart filter defaults by period
const SMART_DEFAULTS: Record<Period, Filters> = {
  day: {
    trades: 1,
    winrate: 70,
    taker: 70,
    avg_hold: 99999,
    avg_entry: 99,
  },
  month: {
    trades: 5,
    winrate: 70,
    taker: 70,
    avg_hold: 99999,
    avg_entry: 99,
  },
  quarter: {
    trades: 10,
    winrate: 70,
    taker: 70,
    avg_hold: 99999,
    avg_entry: 99,
  },
  half_year: {
    trades: 15,
    winrate: 70,
    taker: 70,
    avg_hold: 99999,
    avg_entry: 99,
  },
  year: {
    trades: 25,
    winrate: 70,
    taker: 70,
    avg_hold: 99999,
    avg_entry: 99,
  },
};

// Build FILTERS_EXTREMES (all filters at "off" position)
export const FILTERS_EXTREMES = {} as FiltersByPeriods;
PERIODS.forEach((period) => {
  FILTERS_EXTREMES[period] = {} as Filters;
  FILTERS_FIELDS.forEach((field) => {
    FILTERS_EXTREMES[period][field] = getFilterOffValue(field);
  });
});

// Build SMART_FILTERS
export const SMART_FILTERS: FiltersMap = {};
CT_CHAINS.forEach((chainId) => {
  SMART_FILTERS[chainId] = {} as FiltersByPeriods;
  PERIODS.forEach((period) => {
    SMART_FILTERS[chainId][period] = { ...SMART_DEFAULTS[period] };
  });
});

// Legacy compatibility - FILTERS_STEPS (for Slider component)
export const FILTERS_STEPS = {} as Record<Period, Record<FilterField, number[]>>;
PERIODS.forEach((period) => {
  FILTERS_STEPS[period] = {} as Record<FilterField, number[]>;
  FILTERS_FIELDS.forEach((field) => {
    FILTERS_STEPS[period][field] = FILTER_CONFIGS[field].steps;
  });
});
