import * as S from './Toggle.styles';

type Props = React.InputHTMLAttributes<HTMLInputElement>;

export const Toggle = (props: Props) => {
  return (
    <S.Root>
      <S.Input {...props} type="checkbox" />
      <S.Button>
        <S.RoundWrapper>
          <S.Round />
        </S.RoundWrapper>
      </S.Button>
    </S.Root>
  );
};
