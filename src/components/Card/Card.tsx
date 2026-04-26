import * as S from './Card.styles';

export type Props = React.HTMLAttributes<HTMLDivElement> & {
  isDecorated?: boolean;
};

export const Card = (props: Props) => {
  const { children, ...rootProps } = props;

  return <S.Root {...rootProps}>{children}</S.Root>;
};

export const CardDivider = S.CardDivider;
