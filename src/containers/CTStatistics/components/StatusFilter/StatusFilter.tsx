import { observer } from 'mobx-react-lite';
import { useRef, useState } from 'react';

import FilterFilledIcon from 'assets/icons/filter-filled.svg';
import FilterIcon from 'assets/icons/filter.svg';
import { Popover } from 'components';
import { store } from 'store';

import * as S from './StatusFilter.styles';

const values = ['Not set', 'Success', 'Ignored', 'Error'] as const;

export const StatusFilter = observer(() => {
  const { statusFilter, applyStatusFilter } = store.ctStatsStore;
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const handleSelect = (value: (typeof values)[number]) => {
    applyStatusFilter(value === 'Not set' ? null : value);
    setIsOpen(false);
  };

  return (
    <S.Root ref={rootRef}>
      <S.Select isOpen={isOpen} onClick={() => setIsOpen(!isOpen)}>
        {statusFilter ? <FilterFilledIcon /> : <FilterIcon />}
      </S.Select>
      <Popover
        open={isOpen}
        onClose={() => setIsOpen(false)}
        anchorEl={rootRef.current}
        align="center"
      >
        <S.List>
          {values.map((value) => (
            <S.Item
              key={value}
              isSelected={value === (statusFilter || 'Not set')}
              onClick={() => handleSelect(value)}
            >
              <span>{value}</span>
              <S.SelectedIcon />
            </S.Item>
          ))}
        </S.List>
      </Popover>
    </S.Root>
  );
});
