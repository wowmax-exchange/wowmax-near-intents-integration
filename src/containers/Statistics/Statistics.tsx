import { observer } from 'mobx-react-lite';

import BackIcon from 'assets/icons/arrow-back.svg';
import { HAS_COPY_TRADING } from 'consts';
import { store } from 'store';

import { Chart, Totals, Transactions } from './components';
import * as S from './Statistics.styles';

export const Statistics = observer(() => {
  const { chainId } = store.web3Store;
  const { t } = store.commonStore;

  return (
    <S.Root>
      <S.TitleBlock>
        <S.TitleBlockLeft>
          <S.ToSwapLink href={`/swap/${chainId}`} shallow={true} hidden={HAS_COPY_TRADING}>
            <BackIcon /> <span>{t('Swap Page')}</span>
          </S.ToSwapLink>
        </S.TitleBlockLeft>
        <S.Title>{t('Statistics')}</S.Title>
        <S.TitleBlockRight />
      </S.TitleBlock>

      <S.TotalsWrapper>
        <Totals />
      </S.TotalsWrapper>

      <S.ChartsWrapper>
        <Chart key="volume" measure="volume" />
        <S.ChartDivider />
        <Chart key="users" measure="users" />
      </S.ChartsWrapper>

      <S.TransactionsWrapper id="transactions">
        <Transactions />
      </S.TransactionsWrapper>
    </S.Root>
  );
});
