import { observer } from 'mobx-react-lite';
import React, { useEffect, useRef, useState } from 'react';

import { CopyButton, DataView, Modal, Toggle } from 'components';
import { store } from 'store';
import { cutAddress } from 'utils/helpers';

import * as S from '../../Portfolio.styles';

type Column = {
  id: string;
  caption: string;
  captionAlign?: 'left' | 'center' | 'right';
  getValue: (trade: any) => React.ReactNode;
  width?: number;
  align?: 'left' | 'center' | 'right';
};

const MAX_MOBILE_COLUMNS = 5;

export const Activity = observer(() => {
  const { trades, tradesResponse, fetchMoreTrades } = store.portfolioStore;
  const { isMobile, t } = store.commonStore;

  const tableWrapperRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isColumnsModalOpen, setIsColumnsModalOpen] = useState(false);
  const [limitHintColumn, setLimitHintColumn] = useState<string | null>(null);

  const [visibleColumns, setVisibleColumns] = useState<string[]>(() => {
    if (typeof window === 'undefined') {
      return ['market', 'leader', 'initial', 'pnl', 'roi'];
    }
    const saved = localStorage.getItem('portfolio-activity-columns');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return ['market', 'leader', 'initial', 'pnl', 'roi'];
      }
    }
    return ['market', 'leader', 'initial', 'pnl', 'roi'];
  });

  const isLoading = tradesResponse.isLoading;
  const isInitialLoading = isLoading && trades.length === 0;
  const pagination = tradesResponse.data?.pagination;
  const hasMore = !!pagination && pagination.page < pagination.totalPages;

  const columns: Column[] = [
    {
      id: 'market',
      caption: 'Market',
      align: 'left',
      getValue: (trade) => (
        <div>
          <S.TokenCell>
            <S.Symbol>{trade.title}</S.Symbol>
          </S.TokenCell>
          <div style={{ fontSize: '12px', color: '#7497FB', marginTop: '2px' }}>
            {trade.outcome}
          </div>
        </div>
      ),
    },
    {
      id: 'leader',
      caption: 'Leader',
      width: 120,
      align: 'left',
      getValue: (trade) => (
        <S.Address>
          <S.AddressLink
            href={`https://polygonscan.com/address/${trade.leader}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {trade.leaderName || cutAddress(trade.leader)}
          </S.AddressLink>
          <CopyButton copyText={trade.leader} />
        </S.Address>
      ),
    },
    {
      id: 'initial',
      caption: 'Invested',
      captionAlign: 'right',
      width: 90,
      align: 'right',
      getValue: (trade) => <DataView value={trade.initialValue} type="dollars" toFixed={2} />,
    },
    {
      id: 'pnl',
      caption: 'PnL',
      captionAlign: 'right',
      width: 80,
      align: 'right',
      getValue: (trade) => (
        <DataView value={trade.totalPnl} hasSign hasColor type="dollars" toFixed={2} />
      ),
    },
    {
      id: 'roi',
      caption: 'ROI',
      captionAlign: 'right',
      width: 70,
      align: 'right',
      getValue: (trade) => (
        <DataView value={trade.roi} hasSign hasColor type="percent" toFixed={1} />
      ),
    },
  ];

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('portfolio-activity-columns', JSON.stringify(visibleColumns));
    }
  }, [visibleColumns]);

  useEffect(() => {
    const table = tableWrapperRef.current;
    if (!table) return;
    const handleScroll = () => {
      setIsScrolled(table.scrollTop > 0);
    };
    table.addEventListener('scroll', handleScroll);
    return () => table.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleColumn = (columnId: string) => {
    setVisibleColumns((prev) => {
      if (prev.includes(columnId)) {
        return prev.filter((id) => id !== columnId);
      }
      return [...prev, columnId];
    });
  };

  const filteredColumns = columns.filter((col) => visibleColumns.includes(col.id));

  if (isInitialLoading) {
    return (
      <S.ActivitySection>
        <S.SectionHeader>
          <S.SectionHeaderLeft>
            <S.SectionDot color="#F59E0B" />
            <S.SectionTitle>{t('Closed Positions')}</S.SectionTitle>
          </S.SectionHeaderLeft>
        </S.SectionHeader>
        <S.EmptyState>
          <div>⏳</div>
          <div>Loading closed positions...</div>
        </S.EmptyState>
      </S.ActivitySection>
    );
  }

  return (
    <S.ActivitySection>
      <S.SectionHeader>
        <S.SectionHeaderLeft>
          <S.SectionDot color="#F59E0B" />
          <S.SectionTitle>{t('Closed Positions')}</S.SectionTitle>
        </S.SectionHeaderLeft>
        <S.ColumnsButton onClick={() => setIsColumnsModalOpen(true)}>
          <S.ColumnsIcon />
          {t('Columns')}
          <S.ChevronIcon />
        </S.ColumnsButton>
      </S.SectionHeader>

      <S.TableWrapper ref={tableWrapperRef}>
        <S.Table isScrolled={isScrolled} hidden={trades.length === 0}>
          <thead>
            <tr>
              {filteredColumns.map((c) => (
                <th
                  key={c.id}
                  style={{ width: c.width, textAlign: c.captionAlign || c.align || 'left' }}
                >
                  {t(c.caption)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {trades.map((trade) => (
              <tr key={trade.id}>
                {filteredColumns.map((c) => (
                  <td key={c.id} style={{ textAlign: c.align || 'left' }}>
                    <S.Cell
                      style={{ justifyContent: c.align === 'right' ? 'flex-end' : 'flex-start' }}
                    >
                      {c.getValue(trade)}
                    </S.Cell>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </S.Table>

        {hasMore && (
          <S.LoadMoreButton onClick={!isLoading ? fetchMoreTrades : undefined}>
            {isLoading
              ? 'Loading...'
              : `${t('Load more')} (${trades.length} / ${pagination?.total || trades.length})`}
          </S.LoadMoreButton>
        )}

        {trades.length === 0 && (
          <S.EmptyState>
            <div>📭</div>
            <div>No closed positions yet</div>
          </S.EmptyState>
        )}
      </S.TableWrapper>

      {/* Columns Modal */}
      <Modal
        isOpen={isColumnsModalOpen}
        onRequestClose={() => setIsColumnsModalOpen(false)}
        isSwipeable
        closeTimeoutMS={0}
      >
        <S.ColumnsModalContent>
          <S.ModalTitle>{t('Columns')}</S.ModalTitle>
          <S.ColumnsList>
            {columns.map((col) => {
              const isChecked = visibleColumns.includes(col.id);
              const wouldExceedLimit =
                isMobile && !isChecked && visibleColumns.length >= MAX_MOBILE_COLUMNS;
              const showLimitHint = limitHintColumn === col.id;

              const handleToggle = () => {
                if (wouldExceedLimit) {
                  setLimitHintColumn(col.id);
                  setTimeout(() => setLimitHintColumn(null), 1500);
                  return;
                }
                toggleColumn(col.id);
              };

              return (
                <S.ColumnItem key={col.id}>
                  <S.ColumnName>{t(col.caption)}</S.ColumnName>
                  <S.ToggleWrapper>
                    {showLimitHint && (
                      <S.LimitHint>{t('Max {{count}}', { count: MAX_MOBILE_COLUMNS })}</S.LimitHint>
                    )}
                    <Toggle checked={isChecked} onChange={handleToggle} />
                  </S.ToggleWrapper>
                </S.ColumnItem>
              );
            })}
          </S.ColumnsList>
        </S.ColumnsModalContent>
      </Modal>
    </S.ActivitySection>
  );
});
