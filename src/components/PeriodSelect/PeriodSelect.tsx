import { observer } from 'mobx-react-lite';
import { useRef, useState } from 'react';

import ArrowDown from 'assets/icons/arrow-down.svg';
import { Popover } from 'components';
import { periodsMap, periods } from 'consts/copyTrading';
import { store } from 'store';
import { Period } from 'types';

import * as S from './PeriodSelect.styles';

type Props = {
  period: Period;
  onSelect: (period: Period) => void;
};

export const PeriodSelect = observer((props: Props) => {
  const { period, onSelect } = props;
  const { t } = store.commonStore;
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const handleSelect = (period: Period) => {
    onSelect(period);
    setIsOpen(false);
  };

  return (
    <S.Root ref={rootRef}>
      <S.Select isOpen={isOpen} onClick={() => setIsOpen(!isOpen)}>
        <span>{t(periodsMap[period].caption)}</span>
        <ArrowDown />
      </S.Select>
      <Popover open={isOpen} onClose={() => setIsOpen(false)} anchorEl={rootRef.current}>
        <S.List>
          {periods.map((p) => (
            <S.Item key={p.value} isSelected={p.id === period} onClick={() => handleSelect(p.id)}>
              <span>{t(periodsMap[p.id].caption)}</span>
              <S.SelectedIcon />
            </S.Item>
          ))}
        </S.List>
      </Popover>
    </S.Root>
  );
});
