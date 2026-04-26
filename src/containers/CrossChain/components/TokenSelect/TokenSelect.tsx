import { observer } from 'mobx-react-lite';

import ArrowIcon from 'assets/icons/arrow-down.svg';
import { store } from 'store';
import { cutTokenSymbol } from 'utils/helpers';

import * as S from './TokenSelect.styles';
import { TokenLogo } from '..';

type Props = {
  field: 'in' | 'out';
};

export const TokenSelect = observer((props: Props) => {
  const { field } = props;
  const { openTokenSelect, assetIn, assetOut, isSwapping, tokens } = store.crossChainStore;
  const { t } = store.commonStore;

  const selectedToken = field === 'in' ? assetIn : assetOut;

  return (
    <S.Root>
      <S.Select
        onClick={() => openTokenSelect(field)}
        isEmpty={!selectedToken}
        disabled={isSwapping || !tokens}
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
