import { Skeleton } from '@mui/material';
import dayjs from 'dayjs';
import { observer } from 'mobx-react-lite';
import Link from 'next/link';
import React, { useEffect, useRef } from 'react';
import { Address } from 'viem';

import FilterFilledIcon from 'assets/icons/filter-filled.svg';
import FilterIcon from 'assets/icons/filter.svg';
import LinkIcon from 'assets/icons/link2.svg';
import { TokenLogo, DataView, CopyButton } from 'components';
import { TOKEN_BY_ADDRESS } from 'consts';
import { store } from 'store';
import { Transaction, Transfer as RawTransfer } from 'types/ctStats';
import { bn } from 'utils/BigNumber';
import { cutAddress, getScanUrl } from 'utils/helpers';
import { LocaleKey } from 'utils/i18n/types';

import * as S from './Transactions.styles';
import { StatusFilter } from '..';

const EMPTY_TRANSACTION = '0x0000000000000000000000000000000000000000000000000000000000000000';
const NATIVE_TOKEN = '0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee';

type Transfer = RawTransfer & { token: Address };

type RowView = Transaction & {
  index: number;
  isFilterActive: boolean;
  toggleFilter: (tokenAddress: Address) => void;
  sourceTransfer: Transfer | null;
  copyTransfer: Transfer | null;
};

const TraderCell = (props: { tr: RowView }) => {
  const { tr } = props;
  const { chainId } = store.copyTradingStore;
  const { t } = store.commonStore;

  const handleFilterClick = (ev: React.MouseEvent) => {
    ev.stopPropagation();
    tr.toggleFilter(tr.leader);
  };

  return (
    <S.Wallet>
      <Link href={`/copy-trading/${chainId}/${tr.leader}`}>{cutAddress(tr.leader)}</Link>
      <S.TokenButtons>
        <CopyButton copyText={tr.leader} successText={t('Address copied') as string} />
        <S.Link
          href={getScanUrl(`/address/${tr.leader}`, chainId)}
          target="_blank"
          rel="noreferrer noopener"
        >
          <LinkIcon />
        </S.Link>
        <S.FilterButton isActive={tr.isFilterActive} onClick={handleFilterClick}>
          {tr.isFilterActive ? <FilterFilledIcon /> : <FilterIcon />}
        </S.FilterButton>
      </S.TokenButtons>
    </S.Wallet>
  );
};

type Column = {
  caption?: LocaleKey;
  textCaption?: string;
  getCaption?: () => React.ReactNode;
  unit?: string;
  width?: number;
  align?: 'left' | 'center' | 'right';
  getValue: (tr: RowView, isMobile: boolean) => React.ReactNode;
  geSkeleton?: () => React.ReactNode;
  skeletonWidth?: number | '0';
  isTransfer?: boolean;
  transactionType?: 'source' | 'copy';
};

const getTransferColumns = (type: 'source' | 'copy'): Column[] => {
  const key = type === 'source' ? 'sourceTransfer' : 'copyTransfer';

  const transferColumns: Column[] = [
    {
      caption: 'Trade',
      // width: 1,
      getValue: (tr) => {
        if (tr.status !== 'Success' && type === 'copy') {
          // return <S.TrMessage>{tr.message}</S.TrMessage>;
          return null;
        }

        const transfer = tr[key];
        if (!transfer) return null;
        const trade = transfer.amount < 0 ? 'sell' : 'buy';

        return (
          <S.BuySell type={trade}>
            <span>{trade[0].toUpperCase()}</span>
          </S.BuySell>
        );
      },
      skeletonWidth: type === 'source' ? 22 : '0',
    },
    {
      caption: 'Token',
      // width: 100,
      align: 'left',
      getValue: (tr, isMobile) => {
        const transfer = tr[key];
        if (!transfer) return null;
        const address = transfer.token;
        const token = TOKEN_BY_ADDRESS[tr.chainId][address] || null;

        return (
          <S.Token
            href={getScanUrl(`/token/${address}`, tr.chainId)}
            target="_blank"
            rel="noreferrer noopener"
          >
            <TokenLogo token={token} size={isMobile ? 20 : 24} />
            <span className={!token ? 'token_mock' : ''}>
              {token ? token.symbol : cutAddress(address, 2)}
            </span>

            {/* <S.TokenButtons>
              <CopyButton
                copyText={address}
                successText={store.commonStore.t('Address copied') as string}
              />
              <S.Link
                href={getScanUrl(`/token/${address}`, tr.chainId)}
                target="_blank"
                rel="noreferrer noopener"
              >
                <LinkIcon />
              </S.Link>
            </S.TokenButtons> */}
          </S.Token>
        );
      },
      skeletonWidth: type === 'source' ? 76 : '0',
    },
    {
      caption: 'Value',
      // unit: '$',
      // width: 100,
      align: 'right',
      getValue: (tr) => {
        const transfer = tr[key];
        if (!transfer) return null;
        const { amount, price, decimals } = transfer;
        const value = bn(amount)
          .abs()
          .fromDecimals(decimals)
          .mul(price)
          .toSignificant(0, { signs: 3 });

        return <DataView value={+value} type="dollars" />;
      },
      skeletonWidth: type === 'source' ? 60 : '0',
    },
  ];

  return transferColumns.map((c) => ({
    ...c,
    isTransfer: true,
    transactionType: type,
  }));
};

const columns: Column[] = [
  {
    textCaption: 'Index',
    getCaption: () => '#',
    width: 1,
    getValue: (tr) => tr.index,
    skeletonWidth: 20,
  },
  {
    caption: 'Wallet',
    width: 200,
    getValue: (tr) => <TraderCell tr={tr} />,
    skeletonWidth: 160,
  },
  ...getTransferColumns('source'),
  {
    caption: 'Age',
    width: 160,
    getValue: (tr) => {
      const time = 'blockTime' in tr.sourceTx ? dayjs(tr.sourceTx.blockTime) : null;
      if (!time) return null;
      return (
        <span style={{ whiteSpace: 'nowrap' }}>
          {time.format('HH:mm')}
          <br />
          {!time.isToday() && time.format('DD MMM')}
        </span>
      );
    },
    skeletonWidth: 40,
    transactionType: 'source',
  },
  {
    caption: 'TX',
    width: 1,
    getValue: (tr) => {
      const tx = 'transaction' in tr.sourceTx ? tr.sourceTx.transaction : tr.sourceTx.tx;
      return (
        <S.Link
          href={getScanUrl(`/tx/${tx}`, tr.chainId)}
          target="_blank"
          rel="noreferrer noopener"
        >
          <LinkIcon />
        </S.Link>
      );
    },
    skeletonWidth: 20,
    transactionType: 'source',
  },
  {
    textCaption: 'Divider',
    getCaption: () => null,
    width: 1,
    getValue: (tr) => null,
    geSkeleton: () => null,
  },
  {
    caption: 'Status',
    getCaption: () => (
      <S.StatusHeader>
        Status <StatusFilter />
      </S.StatusHeader>
    ),
    // width: 50,
    // align: 'left',
    getValue: (tr) => (
      <>
        <S.Status status={tr.status}>{tr.status}</S.Status>
        {/* <span>{tr.message}</span> */}
      </>
    ),
    transactionType: 'copy',
  },
  {
    caption: 'Message',
    width: 380,
    getValue: (tr) => tr.message,
    skeletonWidth: 180,
    transactionType: 'copy',
  },
  ...getTransferColumns('copy'),
  {
    caption: 'Delay',
    // width: 1,
    getValue: (tr) =>
      'blockTime' in tr.sourceTx
        ? `${dayjs(tr.timestamp).diff(tr.sourceTx.blockTime, 's')}s`
        : null,
    skeletonWidth: 20,
    transactionType: 'copy',
  },
  {
    caption: 'TX',
    width: 1,
    align: 'right',
    getValue: (tr) => {
      if (!tr.copyTx || tr.copyTx.transaction === EMPTY_TRANSACTION) return null;

      return (
        <S.Link
          href={getScanUrl(`/tx/${tr.copyTx.transaction}`, tr.chainId)}
          target="_blank"
          rel="noreferrer noopener"
        >
          <LinkIcon />
        </S.Link>
      );
    },
    skeletonWidth: 20,
    transactionType: 'copy',
  },
];

const spanColumns = ['Message', 'Age'];
const MOCK_TRANSFERS = 2;

const sortTransfers = (a: Transfer, b: Transfer) => {
  if (a.amount > 0 && b.amount < 0) return -1;
  if (a.amount < 0 && b.amount > 0) return 1;
  return a.token.toLowerCase() > b.token.toLowerCase() ? 1 : -1;
};

export const Transactions = observer(() => {
  const { transactionsResponse, traderFilter, applyTraderFilter } = store.ctStatsStore;
  const { isMobile } = store.commonStore;
  const rootRef = useRef<HTMLDivElement>(null);

  const { isLoading, isError, data } = transactionsResponse;
  const { page = 1, pageSize = 0 } = data || {};
  const transactions: (Transaction | null)[] = isLoading
    ? new Array(10).fill(null)
    : data?.values || [];

  useEffect(() => {
    if (isLoading) {
      rootRef.current?.scrollTo(0, 0);
    }
  }, [rootRef, isLoading]);

  return (
    <S.Root ref={rootRef}>
      <S.Table>
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th
                key={i}
                data-column={c.textCaption || c.caption}
                data-transaction-type={c.transactionType}
                align={c.align || 'center'}
              >
                {c.getCaption ? c.getCaption() : c.caption + (c.unit ? `, ${c.unit}` : '')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {transactions?.map((tr, i) => {
            const sourceTransfers =
              tr && 'transfers' in tr.sourceTx
                ? (
                    Object.entries(tr.sourceTx.transfers).map(([token, tr]) => ({
                      token,
                      ...tr,
                    })) as Transfer[]
                  )
                    .filter((tr) => tr.token !== NATIVE_TOKEN)
                    .sort(sortTransfers)
                : [];
            const copyTransfers =
              tr?.copyTx?.transfers && tr.status === 'Success'
                ? (
                    Object.entries(tr.copyTx.transfers).map(([token, tr]) => ({
                      token,
                      ...tr,
                    })) as Transfer[]
                  ).sort(sortTransfers)
                : [];
            const maxTransfers = tr
              ? Math.max(sourceTransfers.length, copyTransfers.length)
              : MOCK_TRANSFERS;
            const rowsAmount = maxTransfers || 1;

            return Array(rowsAmount)
              .fill(null)
              .map((_, j) => {
                const sourceTransfer = sourceTransfers[j] || null;
                const copyTransfer = copyTransfers[j] || null;
                const isFirstRow = j === 0;
                const rowClasses = [
                  i % 2 === 0 && 'tr_odd',
                  j === 0 && 'tr_first',
                  j === rowsAmount - 1 && 'tr_last',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <tr key={`${i}${j}`} className={rowClasses}>
                    {columns.map((c, n) => {
                      const isEmptyTransfer =
                        tr?.status !== 'Success' && c.isTransfer && c.transactionType === 'copy';

                      const isColSpan = isEmptyTransfer && c.caption === 'Trade';
                      const isRowSpan = (c.caption && spanColumns.includes(c.caption)) || isColSpan;

                      if (!isFirstRow && isRowSpan) return null;
                      if (isEmptyTransfer && c.isTransfer && !isColSpan) return null;

                      return (
                        <td
                          key={n}
                          data-column={c.textCaption || c.caption}
                          data-transaction-type={c.transactionType}
                          align={c.align || 'center'}
                          width={c.width}
                          rowSpan={isRowSpan ? rowsAmount : undefined}
                          colSpan={isColSpan ? 3 : undefined}
                          className={isRowSpan ? 'td_row-span' : ''}
                        >
                          {(isFirstRow || !!c.isTransfer) && (
                            <S.Cell
                              data-column={c.textCaption || c.caption}
                              data-transaction-type={c.transactionType}
                            >
                              {tr &&
                                c.getValue(
                                  {
                                    ...tr,
                                    index: (+page - 1) * +pageSize + i + 1,
                                    isFilterActive: tr.leader === traderFilter,
                                    toggleFilter: () =>
                                      applyTraderFilter(
                                        tr.leader === traderFilter ? '' : tr.leader
                                      ),
                                    sourceTransfer,
                                    copyTransfer,
                                  },
                                  isMobile
                                )}

                              {isLoading &&
                                !tr &&
                                (c.geSkeleton ? (
                                  c.geSkeleton()
                                ) : (
                                  <Skeleton width={c.skeletonWidth || 60} />
                                ))}
                            </S.Cell>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              });
          })}
        </tbody>
      </S.Table>
      {!isLoading && isError && <S.Message>An error has occurred.</S.Message>}
      {!isLoading && transactionsResponse.data?.values.length === 0 && (
        <S.Message>No transactions with such parameters were found.</S.Message>
      )}
    </S.Root>
  );
});
