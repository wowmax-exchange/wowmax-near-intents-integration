import { observer } from 'mobx-react-lite';
import { isAddress } from 'viem';

import UpdateIcon from 'assets/icons/loader.svg';
import { Pagination, SearchInput } from 'components';
import { store } from 'store';

import { DatePicker, Password, Transactions } from './components';
import * as S from './CTStatistics.styles';

export const CTStatistics = observer(() => {
  const {
    hasStatsAuth,
    transactionsResponse,
    fetchTransactions,
    traderFilter,
    applyTraderFilter,
    page,
    pageSize,
    pagesCount,
    applyPage,
    applyPageSize,
  } = store.ctStatsStore;

  if (!hasStatsAuth)
    return (
      <S.Root>
        <Password />
      </S.Root>
    );

  return (
    <S.Root>
      <S.Content>
        <S.Controls>
          <S.Title>Copy Trading Statistics</S.Title>
          <S.SearchWrapper>
            <SearchInput
              placeholder="Enter trader wallet: 0x..."
              value={traderFilter}
              onChange={(ev) => applyTraderFilter(ev.target.value)}
              warning={traderFilter && !isAddress(traderFilter) ? 'Invalid address' : null}
            />
          </S.SearchWrapper>
          <DatePicker />
          <S.UpdateButton
            onClick={() => fetchTransactions(true)}
            isLoading={transactionsResponse.isLoading}
          >
            <span>Update</span>
            <UpdateIcon />
          </S.UpdateButton>
        </S.Controls>
        <S.TransactionsWrapper>
          <Transactions />
        </S.TransactionsWrapper>
        <S.Footer>
          <S.PaginationWrapper>
            <Pagination
              page={page}
              onPageChange={applyPage}
              pagesCount={pagesCount}
              pageSize={pageSize}
              onPageSizeChange={applyPageSize}
              pageSizeText="Show transactions"
            />
          </S.PaginationWrapper>
        </S.Footer>
      </S.Content>
    </S.Root>
  );
});
