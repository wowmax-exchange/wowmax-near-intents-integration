import { Tooltip } from '@mui/material';
import { observer } from 'mobx-react-lite';

import { store } from 'store';
import { SortField } from 'types/copyTrading';
import { googleEvent } from 'utils/helpers';

import * as S from './SortSelect.styles';

type SortOption = {
  field: SortField;
  emoji: string;
  label: string;
  tooltipKey: string;
};

// 3 sort options: Profit (f_roi), Earners (profit_loss), Hot (stars_24h)
const sortOptions: SortOption[] = [
  { field: 'f_roi', emoji: '💰', label: 'Profit', tooltipKey: 'sort_tooltip_froi' },
  { field: 'profit_loss', emoji: '📈', label: 'Earners', tooltipKey: 'sort_tooltip_pnl' },
  { field: 'stars_24h', emoji: '🔥', label: 'Hot', tooltipKey: 'sort_tooltip_hot' },
];

export const SortSelect = observer(() => {
  const { sortField, sortDirection, setSortField, setSortDirection } = store.tradersStore;
  const { t } = store.commonStore;

  const handleSortClick = (option: SortOption) => {
    if (option.field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(option.field);
      setSortDirection('desc');
    }
    googleEvent(`sort-${option.field}`);
  };

  return (
    <S.Root>
      {sortOptions.map((option) => {
        const isActive = option.field === sortField;
        return (
          <Tooltip title={t(option.tooltipKey)} key={option.field}>
            <S.SortButton isActive={isActive} onClick={() => handleSortClick(option)}>
              <S.ButtonContent>
                <S.Emoji>{option.emoji}</S.Emoji>
              </S.ButtonContent>
            </S.SortButton>
          </Tooltip>
        );
      })}
    </S.Root>
  );
});
