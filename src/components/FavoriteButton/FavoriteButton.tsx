import { Address } from 'viem';

import StarIcon from 'assets/icons/star.svg';
import { store } from 'store';

import * as S from './FavoriteButton.styles';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  isActive: boolean;
  trader: Address | null | undefined;
};

export const FavoriteButton = (props: Props) => {
  const { isActive, trader, ...buttonProps } = props;
  const { toggleFavorite } = store.copyTradingStore;

  return (
    <S.Button
      {...buttonProps}
      isActive={isActive}
      onClick={(ev) => {
        if (!trader) return;
        ev.stopPropagation();
        toggleFavorite(trader, isActive);
        if (buttonProps.onClick) {
          buttonProps.onClick(ev);
        }
      }}
    >
      <StarIcon />
    </S.Button>
  );
};
