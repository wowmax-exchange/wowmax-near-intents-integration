import { observer } from 'mobx-react-lite';

import ArrowIcon from 'assets/icons/arrow-down.svg';
import { TokenLogo } from 'components';
import { store } from 'store';
import { cutTokenSymbol } from 'utils/helpers';

import * as S from './TokenSelect.styles';

type Props = {
  field: 'in' | 'out';
};

export const TokenSelect = observer((props: Props) => {
  const { field } = props;
  const { openTokenSelect, tokenIn, tokenOut, isSwapping } = store.swapStore;
  const { t } = store.commonStore;

  const selectedToken = field === 'in' ? tokenIn : tokenOut;

  return (
    <S.Root>
      <S.Select
        onClick={() => openTokenSelect(field)}
        isEmpty={!selectedToken}
        disabled={isSwapping}
      >
        {selectedToken ? (
          <>
            <TokenLogo token={selectedToken} />
            <S.SelectSymbol>{cutTokenSymbol(selectedToken.symbol)}</S.SelectSymbol>
          </>
        ) : (
          <S.SelectEmptyText>{t('Select token')}</S.SelectEmptyText>
        )}
        <ArrowIcon />
      </S.Select>
    </S.Root>
  );
});
