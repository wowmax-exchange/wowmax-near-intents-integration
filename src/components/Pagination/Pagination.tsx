import PaginationComponent from '@mui/material/Pagination';
import { useEffect, useState } from 'react';

import { useDebounce } from 'hooks';
import { store } from 'store';

import { PageSizeSelect } from './PageSizeSelect/PageSizeSelect';
import * as S from './Pagination.styles';

type Props = {
  page: number;
  onPageChange: (page: number) => void;
  pagesCount: number;
  pageSize: number;
  onPageSizeChange: (pageSize: number) => void;
  pageSizeText: React.ReactNode;
};

export const Pagination = (props: Props) => {
  const { page, onPageChange, pagesCount, pageSize, onPageSizeChange, pageSizeText } = props;
  const { t } = store.commonStore;
  const [value, setValue] = useState('');
  const debouncedValue = useDebounce(value);
  const isIncorrect = !!value && (+value < 1 || +value > pagesCount || +value % 1 !== 0);

  useEffect(() => {
    if (page === +value) return;
    setValue('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  useEffect(() => {
    if (!value || isIncorrect) return;
    onPageChange(+debouncedValue);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValue]);

  return (
    <S.Root>
      <S.PageSize>
        <span>{pageSizeText}</span>
        <PageSizeSelect pageSize={pageSize} onChange={onPageSizeChange} />
      </S.PageSize>
      <PaginationComponent
        count={pagesCount}
        page={page}
        onChange={(_ev, page) => onPageChange(page)}
        shape="rounded"
      />
      <S.Page isError={isIncorrect}>
        <input
          type="number"
          placeholder={t('Page') as string}
          value={value}
          onChange={(ev) => setValue(ev.target.value)}
          step="1"
        />
      </S.Page>
    </S.Root>
  );
};
