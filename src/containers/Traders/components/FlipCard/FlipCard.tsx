import { ReactNode } from 'react';

import * as S from './FlipCard.styles';

type Props = {
  isFlipped: boolean;
  onClose: () => void;
  front: ReactNode;
  back: ReactNode;
};

export const FlipCard = (props: Props) => {
  const { isFlipped, onClose, front, back } = props;

  return (
    <>
      <S.Overlay isVisible={isFlipped} onClick={onClose} />
      <S.FlipContainer isFlipped={isFlipped}>
        <S.FlipInner isFlipped={isFlipped}>
          <S.FlipFront>{front}</S.FlipFront>
          <S.FlipBack isFlipped={isFlipped}>{back}</S.FlipBack>
        </S.FlipInner>
      </S.FlipContainer>
    </>
  );
};
