import { SortDirection } from 'types/copyTrading';
import { LocaleKey } from 'utils/i18n/types';

export type Column<DataType> = {
  caption: LocaleKey;
  unit?: string;
  getCaption?: () => React.ReactNode;
  getValue: (data: DataType, isMobile: boolean) => React.ReactNode;
  width?: number;
  align?: 'left' | 'center' | 'right';
  sortField?: keyof DataType;
  initialSortDirection?: SortDirection;
};
