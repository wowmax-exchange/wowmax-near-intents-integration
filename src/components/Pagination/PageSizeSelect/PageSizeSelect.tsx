import { useRef, useState } from 'react';

import ArrowDown from 'assets/icons/arrow-down.svg';
import { Popover } from 'components';

import * as S from './PageSizeSelect.styles';

const values = [6, 24, 48, 96];

type Props = {
  pageSize: number;
  onChange: (pageSize: number) => void;
};

export const PageSizeSelect = (props: Props) => {
  const { pageSize, onChange } = props;
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const handleSelect = (value: number) => {
    onChange(value);
    setIsOpen(false);
  };

  return (
    <S.Root ref={rootRef}>
      <S.Select isOpen={isOpen} onClick={() => setIsOpen(!isOpen)}>
        <span>{pageSize}</span>
        <ArrowDown />
      </S.Select>
      <Popover open={isOpen} onClose={() => setIsOpen(false)} anchorEl={rootRef.current}>
        <S.List>
          {values.map((value) => (
            <S.Item key={value} isSelected={value === pageSize} onClick={() => handleSelect(value)}>
              <span>{value}</span>
              <S.SelectedIcon />
            </S.Item>
          ))}
        </S.List>
      </Popover>
    </S.Root>
  );
};
