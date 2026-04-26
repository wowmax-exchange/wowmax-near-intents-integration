import styled, { css } from 'styled-components';

import { cardTitle, resetButton, withDecoratedScroll } from 'styles/common';

import { Table as TableComponent, Cell as CellComponent } from '../common.styles';

export const Root = styled.div`
  width: 100%;
`;

export const Cell = styled(CellComponent)``;

export const TabBar = styled.div`
  display: flex;
  gap: 0;
  border-bottom: 1px solid ${(props) => props.theme.colors.borderLight};
  margin-bottom: 4px;
`;

export const TabButton = styled.button<{ isActive: boolean }>`
  ${resetButton}
  padding: 12px 20px;
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  color: ${(props) => (props.isActive ? props.theme.colors.title : props.theme.colors.text2)};
  border-bottom-color: ${(props) => (props.isActive ? props.theme.colors.accent : 'transparent')};
  transition: 0.15s;

  &:hover {
    color: ${(props) => props.theme.colors.title};
  }

  @media (max-width: 600px) {
    padding: 10px 16px;
    font-size: 13px;
  }
`;

export const MarketCell = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
`;

export const MarketInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
`;

export const MarketName = styled.span`
  font-weight: 500;
  color: ${(props) => props.theme.colors.title};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  @media (max-width: 600px) {
    font-size: 13px;
  }
`;

export const MarketMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const SharesLabel = styled.span`
  font-size: 11px;
  color: ${(props) => props.theme.colors.text2};
`;

export const SideBadge = styled.span<{ isYes: boolean }>`
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  color: ${(props) => (props.isYes ? '#10B981' : '#EF4444')};
  background: ${(props) => (props.isYes ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)')};
`;

export const ResultBadge = styled.span<{ isWon: boolean }>`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  margin-left: 8px;
  color: ${(props) => (props.isWon ? '#10B981' : '#EF4444')};
  background: ${(props) => (props.isWon ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)')};
`;

export const CloseTypeBadge = styled.span<{ isResolved: boolean }>`
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  margin-left: 8px;
  color: ${(props) => (props.isResolved ? '#6366F1' : '#F59E0B')};
  background: ${(props) =>
    props.isResolved ? 'rgba(99, 102, 241, 0.1)' : 'rgba(245, 158, 11, 0.1)'};
`;

export const Token = styled.div<{ isVisited: boolean }>`
  display: flex;
  align-items: center;
  position: relative;
  opacity: ${(props) => (props.isVisited ? 0.6 : 1)};
`;

export const TokenName = styled.span`
  margin: 0px 6px 0px 6px;
  display: inline-block;
  min-width: 40px;
  max-width: 100px;
  font-weight: normal;
  color: ${(props) => props.theme.colors.text2};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  @media (max-width: 600px) {
    margin: 0px 4px 0px 5px;
    min-width: 30px;
    max-width: 60px;
  }
`;

export const TableWrapper = styled.div`
  ${withDecoratedScroll}
  max-height: 600px;
  margin-right: -4px;
  margin-top: 8px;
  width: calc(100% + 4px);
  padding-right: 4px;
  overflow: auto;
  position: relative;

  @media (max-height: 800px) {
    max-height: 400px;
  }

  @media (max-width: 1000px) {
    margin-top: 4px;
    max-height: calc(100vh - 280px);
    max-height: calc(100svh - 280px);
    padding-right: 0;
    margin-right: 0;
    width: 100%;
    overflow-y: auto;
  }
`;

export const Table = styled(TableComponent)<{ isScrolled: boolean }>`
  position: relative;
  border-radius: 16px;

  thead {
    position: sticky;
    top: 0;
    z-index: 2;
    background-color: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#0b0f28')};
    transition: box-shadow 0.15s;
  }

  td {
    cursor: pointer;

    > * {
      white-space: nowrap;
    }
  }

  td[align='left'] {
    width: 50%;
  }

  tr:hover td {
    background: ${(props) =>
      props.theme.mode === 'light' ? 'rgba(0,0,0,0.02)' : 'rgba(255,255,255,0.02)'};
  }

  ${(props) =>
    props.isScrolled &&
    css`
      thead {
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
      }
    `}

  @media (max-width: 1000px) {
    width: 100%;

    thead {
      background-color: ${(props) => (props.theme.mode === 'light' ? '#fff' : 'rgb(19 18 62)')};
    }

    th {
      white-space: nowrap;
    }
  }
`;

export const ModalContent = styled.div`
  min-width: 300px;
  max-width: 420px;
  font-family: 'Roboto';

  @media (max-width: 600px) {
    padding-bottom: 24px;
  }
`;

export const ModalTitle = styled.div`
  ${cardTitle}
  margin-bottom: 10px;
  display: flex;
  align-items: center;
`;

export const ModalRow = styled.div`
  margin-bottom: 16px;
  width: 100%;
  display: flex;
  align-items: center;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const ModalCaption = styled.div``;

export const ModalValue = styled.div`
  margin-left: auto;
  color: ${(props) => props.theme.colors.title};

  a {
    color: ${(props) => props.theme.colors.link};
  }
`;

export const InfiniteScrollLoader = styled.div`
  width: 100%;
  padding: 20px 0px;
  font-size: 18px;
  text-align: center;
  position: relative;
  cursor: pointer;
  color: ${(props) => props.theme.colors.accent};

  &:hover {
    text-decoration: underline;
  }
`;

export const Message = styled.div`
  margin: 60px auto;
  font-size: 18px;
  text-align: center;
`;

export const DumpedValue = styled.span<{ isDumped?: boolean }>`
  font-weight: 600;
  color: ${(props) => {
    if (props.isDumped === undefined) return props.theme.colors.text;
    return props.isDumped ? '#EF4444' : '#10B981';
  }};
`;

export const FRoiValue = styled.span`
  font-weight: 500;
  color: #8b5cf6;
`;

export const PlatformIcons = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  svg,
  img {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border-radius: 4px;
  }
`;

export const Header = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 2;

  @media (max-width: 600px) {
    top: 16px;
    right: 16px;
  }
`;

export const SoldPctBadge = styled.span`
  margin-left: 8px;
  color: ${(props) => props.theme.colors.text};
  font-size: 13px;
  font-weight: 500;
`;

export const ColumnsButton = styled.button`
  ${resetButton}
`;
export const ColumnsIcon = styled.div``;
export const ChevronIcon = styled.div``;
export const ColumnsModalContent = styled.div``;
export const ColumnsList = styled.div``;
export const ColumnItem = styled.div``;
export const ColumnName = styled.span``;
export const ToggleWrapper = styled.div``;
export const NewBadge = styled.span``;
export const TokenButtons = styled.div``;
export const Link = styled.a``;
