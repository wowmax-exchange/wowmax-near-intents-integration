import { ChangeEvent, ReactNode } from 'react';

import ResetIcon from 'assets/icons/close-small2.svg';
import SearchIcon from 'assets/icons/search.svg';

import * as S from './SearchInput.styles';

type Props = { warning?: ReactNode | null } & React.InputHTMLAttributes<HTMLInputElement>;

export const SearchInput = (props: Props) => {
  const { warning, ...inputProps } = props;

  return (
    <S.Root>
      <S.InputWrapper disabled={!!props.disabled}>
        <SearchIcon />
        <S.Input {...inputProps} isError={!!warning} />
        <S.ResetButton
          hidden={!inputProps.value}
          onClick={() =>
            inputProps.onChange?.({ target: { value: '' } } as ChangeEvent<HTMLInputElement>)
          }
        >
          <ResetIcon />
        </S.ResetButton>
      </S.InputWrapper>
      {warning && <S.Warning>{warning}</S.Warning>}
    </S.Root>
  );
};
