import Link from 'next/link';
import styled, { css } from 'styled-components';

import { Button as BaseButton } from 'components';
import { resetButton, resetInputNumber, withDecoratedScroll } from 'styles/common';

export const Root = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 24px auto 60px;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: relative;
  z-index: 1;

  @media (max-width: 1000px) {
    margin-top: 20px;
    margin-bottom: 40px;
    padding: 0px;
    gap: 12px;
  }

  @media (max-width: 600px) {
    margin-top: 12px;
    margin-bottom: 20px;
    gap: 10px;
  }
`;

/* ===== STATUS HEADER - Styled like Trader Card ===== */
export const StatusHeader = styled.div`
  width: 100%;
  padding: 20px;
  border-radius: 16px;
  background: ${(props) => (props.theme.mode === 'light' ? '#f8fafc' : props.theme.colors.form.bg)};
  box-shadow: ${(props) =>
    props.theme.mode === 'light' ? '0px 1px 8px rgba(5, 75, 255, 0.05)' : 'none'};
  border: 1px solid
    ${(props) => (props.theme.mode === 'light' ? '#e2e8f0' : props.theme.colors.borderLight)};

  @media (max-width: 600px) {
    padding: 16px;
    border-radius: 12px;
  }
`;

export const StatusTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;

  @media (max-width: 600px) {
    height: 42px;
    flex-direction: column;
    flex-wrap: wrap;
    align-content: space-between;
    align-items: flex-start;
  }
`;

export const BotTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

export const StatusBadge = styled.span<{ isOnline: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: 16px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  background: ${(props) =>
    props.isOnline ? 'rgba(28, 207, 88, 0.12)' : 'rgba(213, 70, 70, 0.12)'};
  color: ${(props) => (props.isOnline ? props.theme.colors.green : props.theme.colors.red)};

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${(props) => (props.isOnline ? props.theme.colors.green : props.theme.colors.red)};
  }
`;

export const AddressInfo = styled.div`
  margin-left: auto;
  margin-right: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'Roboto';
  font-size: 14px;
  color: ${(props) => props.theme.colors.text};

  @media (max-width: 600px) {
    margin-left: 0;
    margin-right: 0;
    font-size: 12px;
  }
`;

/* ===== STATUS CARDS - Grid like Trader ===== */
export const StatusCards = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
  margin-bottom: 16px;

  @media (max-width: 800px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 500px) {
    gap: 8px;
  }
`;

export const StatusCard = styled.div<{ dotColor?: string }>`
  padding: 12px 14px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  background: ${(props) => (props.theme.mode === 'light' ? '#fff' : 'rgba(255, 255, 255, 0.05)')};
  border: 1px solid
    ${(props) => (props.theme.mode === 'light' ? '#e2e8f0' : props.theme.colors.borderLight)};
  box-shadow: ${(props) =>
    props.theme.mode === 'light' ? '0 1px 3px rgba(0, 0, 0, 0.04)' : 'none'};

  @media (max-width: 600px) {
    align-items: center;
    padding: 8px 6px;
    border-radius: 10px;
  }
`;

export const StatusCardDot = styled.div<{ color: string }>`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${(props) => props.color};
  flex-shrink: 0;
`;

export const StatusCardLabel = styled.div`
  margin-bottom: 8px;
  font-family: 'Roboto';
  font-size: 12px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.text};
  text-transform: uppercase;
  letter-spacing: 0.3px;
`;

export const StatusCardValue = styled.div<{ color?: 'green' | 'red' | 'default' }>`
  margin-bottom: 2px;
  font-family: 'Roboto';
  font-size: 20px;
  font-weight: 600;
  color: ${(props) => {
    if (props.color === 'green') return props.theme.colors.green;
    if (props.color === 'red') return props.theme.colors.red;
    return props.theme.colors.title;
  }};
  line-height: 1.2;

  @media (max-width: 800px) {
    font-size: 20px;
  }

  @media (max-width: 600px) {
    font-size: 18px;
  }
`;

export const StatusCardSubvalue = styled.div`
  margin-top: 4px;
  font-family: 'Roboto';
  font-size: 12px;
  color: ${(props) => props.theme.colors.text};
`;

export const StatusBottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 12px;
  }
`;

export const StatusButtons = styled.div`
  width: 100%;
  max-width: 320px;
  display: flex;
  gap: 8px;

  > * {
    width: 100%;
  }

  @media (max-width: 600px) {
    width: 100%;
    max-width: none;

    button {
      flex: 1;
    }
  }
`;

export const StatusMeta = styled.div`
  display: flex;
  gap: 16px;
  color: ${(props) => props.theme.colors.text};

  @media (max-width: 600px) {
    gap: 12px;
    flex-wrap: wrap;
    align-self: flex-end;
  }
`;

export const StatusMetaItem = styled.span`
  display: flex;
  align-items: center;
  gap: 4px;
  font-family: 'Roboto';
  font-size: 14px;
  color: ${(props) => props.theme.colors.text};

  strong {
    color: ${(props) => props.theme.colors.title};
    font-weight: 600;
  }

  @media (max-width: 600px) {
    font-size: 12px;
  }
`;

/* ===== TABS - Styled like Trader Periods ===== */
export const TabsContainer = styled.div`
  margin-bottom: 0;
`;

export const Tabs = styled.div`
  display: flex;
  gap: 4px;
  padding: 4px;
  background: ${(props) =>
    props.theme.mode === 'light' ? '#E8F0FF' : props.theme.colors.button.grey.bg};
  border-radius: 12px;
  width: fit-content;

  @media (max-width: 600px) {
    width: 100%;
    gap: 0px;
    padding: 3px;
    border-radius: 10px;
    overflow: auto;
  }
`;

export const Tab = styled.button<{ isActive: boolean }>`
  ${resetButton}
  padding: 8px 16px;
  border-radius: 8px;
  font-family: 'Roboto';
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.15s;
  white-space: nowrap;

  ${(props) =>
    props.isActive
      ? css`
          background: ${props.theme.colors.gradient};
          color: #fff;
          cursor: default;
        `
      : css`
          background: transparent;
          color: ${props.theme.colors.button.grey.text};

          &:hover {
            background: ${props.theme.mode === 'light'
              ? '#D8E5FF'
              : props.theme.colors.button.grey.hovered};
            color: ${props.theme.colors.button.grey.hoveredText};
          }
        `}

  @media (max-width: 600px) {
    padding: 6px 10px;
    font-size: 13px;
    border-radius: 8px;
  }

  @media (max-width: 415px) {
    padding: 6px 10px;
    font-size: 12px;
    border-radius: 8px;
  }
`;

export const TabContent = styled.div`
  min-height: 300px;
`;

export const ConnectWalletWrapper = styled.div`
  margin: 40px auto;
  width: 100%;
  max-width: 320px;

  button {
    svg {
      margin-top: -2px;
      margin-right: 8px;

      path {
        stroke: white;
      }
    }
  }
`;

export const ActivitySection = styled.div`
  position: relative;
  padding: 20px;
  border-radius: 16px;
  background: ${(props) => (props.theme.mode === 'light' ? '#fff' : props.theme.colors.form.bg)};
  box-shadow: ${(props) =>
    props.theme.mode === 'light' ? '0px 2px 16px rgba(5, 75, 255, 0.08)' : 'none'};
  border: 1px solid
    ${(props) => (props.theme.mode === 'light' ? '#e2e8f0' : props.theme.colors.borderLight)};

  table thead {
    background: ${(props) => (props.theme.mode === 'dark' ? 'rgb(19 18 62)' : '#fff')};
  }

  @media (max-width: 600px) {
    padding: 16px 0px;
    border-radius: 12px;

    table td,
    table th {
      border-top-left-radius: 0px !important;
      border-bottom-left-radius: 0px !important;
      border-top-right-radius: 0px !important;
      border-bottom-right-radius: 0px !important;
    }
  }
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;

  @media (max-width: 600px) {
    margin-bottom: 12px;
    padding: 0px 16px;
  }
`;

export const SectionHeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const SectionDot = styled.div<{ color?: string }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${(props) => props.color || '#06B6D4'};
  flex-shrink: 0;
`;

export const SectionTitle = styled.h3`
  margin: 0;
  font-family: 'Roboto';
  font-size: 15px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    font-size: 14px;
  }
`;

/* ===== TABLE STYLES - Like Trader Positions ===== */
export const TableWrapper = styled.div`
  ${withDecoratedScroll}
  max-height: 450px;
  margin-right: -4px;
  margin-top: 0;
  width: calc(100% + 4px);
  padding-right: 4px;
  overflow-y: auto;
  position: relative;

  @media (max-width: 900px) {
    max-height: calc(100vh - 300px);
    max-height: calc(100svh - 300px);
    padding-right: 0;
    margin-right: 0;
    width: 100%;
    overflow-x: auto;
    overflow-y: auto;
    &::-webkit-scrollbar {
      display: none !important;
      width: 0 !important;
    }
    -ms-overflow-style: none !important;
    scrollbar-width: none !important;
  }
`;

export const Table = styled.table<{ isScrolled?: boolean }>`
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;

  /* More visible row backgrounds */
  tbody tr {
    background: ${(props) =>
      props.theme.mode === 'light' ? 'rgba(226, 232, 240, 0.6)' : 'rgba(51, 65, 85, 0.5)'};
  }

  tbody tr:nth-child(2n) {
    background: ${(props) =>
      props.theme.mode === 'light' ? 'rgba(241, 245, 249, 0.8)' : 'rgba(30, 41, 59, 0.6)'};
  }

  tbody tr:hover {
    background: ${(props) =>
      props.theme.mode === 'light' ? 'rgba(203, 213, 225, 0.7)' : 'rgba(71, 85, 105, 0.6)'};
  }

  th,
  td {
    padding: 10px 12px;
    font-family: 'Roboto';
  }

  th {
    padding: 10px 12px 12px;
    font-size: 14px;
    font-weight: 600;
    color: ${(props) => (props.theme.mode === 'light' ? '#1a1a1a' : props.theme.colors.text2)};
    white-space: nowrap;
    text-align: left;
  }

  td {
    font-size: 14px;
    color: ${(props) => props.theme.colors.text2};
    white-space: nowrap;
  }

  th:first-child,
  td:first-child {
    border-top-left-radius: 10px;
    border-bottom-left-radius: 10px;
    padding-left: 14px;
  }

  th:last-child,
  td:last-child {
    border-top-right-radius: 10px;
    border-bottom-right-radius: 10px;
    padding-right: 14px;
  }

  thead {
    position: sticky;
    top: 0;
    z-index: 2;
    background-color: ${(props) =>
      props.theme.mode === 'light' ? '#fff' : props.theme.colors.form.bg};
    transition: box-shadow 0.15s;
  }

  ${(props) =>
    props.isScrolled &&
    css`
      thead {
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
      }
    `}

  @media (max-width: 600px) {
    width: 100%;

    th {
      padding: 8px 6px 10px;
      font-size: 11px;
    }

    td {
      padding: 10px 8px;
      font-size: 12px;
    }

    th:first-child,
    td:first-child {
      padding-left: 10px;
    }

    th:last-child,
    td:last-child {
      padding-right: 10px;
    }
  }
`;

export const Thead = styled.thead``;
export const Tbody = styled.tbody``;
export const Tr = styled.tr``;

export const Cell = styled.div`
  min-height: 34px;
  display: inline-flex;
  align-items: center;

  @media (max-width: 600px) {
    min-height: 28px;
  }
`;

export const Button = styled(BaseButton)``;

export const IconButton = styled.button`
  ${resetButton}
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${(props) => props.theme.colors.button.grey.bg};
  transition: 0.15s;

  &:hover {
    background: ${(props) => props.theme.colors.button.grey.hovered};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  svg {
    width: 16px;
    height: 16px;
    path {
      fill: ${(props) => props.theme.colors.button.grey.text};
    }
  }
`;

/* ===== ACTION BUTTON (Close position, Stop copying) ===== */
export const ActionButton = styled.button<{ variant?: 'danger' | 'warning' | 'default' }>`
  ${resetButton}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 10px;
  height: 26px;
  border-radius: 6px;
  font-family: 'Roboto';
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.15s ease;

  ${(props) => {
    if (props.variant === 'danger') {
      return css`
        background: ${props.theme.mode === 'light' ? '#ef4444' : '#dc2626'};
        color: #fff;

        &:hover {
          background: ${props.theme.mode === 'light' ? '#dc2626' : '#b91c1c'};
        }
      `;
    }
    if (props.variant === 'warning') {
      return css`
        background: ${props.theme.mode === 'light' ? '#f59e0b' : '#d97706'};
        color: #fff;

        &:hover {
          background: ${props.theme.mode === 'light' ? '#d97706' : '#b45309'};
        }
      `;
    }
    return css`
      background: ${props.theme.colors.button.grey.bg};
      color: ${props.theme.colors.title};

      &:hover {
        background: ${props.theme.colors.button.grey.hovered};
      }
    `;
  }}

  @media (max-width: 600px) {
    font-size: 12px;
  }
`;

export const Address = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 600px) {
    gap: 4px;

    > *[aria-label='Address copied'] {
      svg {
        width: 16px;
      }
    }
  }
`;

export const TokenCell = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 600px) {
    gap: 6px;

    > *[aria-label='Address copied'] {
      svg {
        width: 16px;
      }
    }
  }
`;

export const Symbol = styled.span`
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    font-size: 12px;
  }
`;

export const AddressLink = styled(Link)`
  color: ${(props) => props.theme.colors.link};
  text-decoration: none;
  font-size: 14px;

  &:hover {
    text-decoration: underline;
  }

  @media (max-width: 600px) {
    font-size: 12px;
  }
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  padding: 40px 20px;
  color: ${(props) => props.theme.colors.text};
  font-family: 'Roboto';
  font-size: 15px;

  > div:first-child {
    font-size: 30px;
    margin-bottom: 12px;
  }
`;

export const TxLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px;

  svg {
    width: 16px;

    path {
      fill: ${(props) => props.theme.colors.text};
    }
  }

  &:hover svg path {
    fill: ${(props) => props.theme.colors.title};
  }

  @media (max-width: 600px) {
    svg {
      /* width: 14px; */
    }
  }
`;

/* ===== TRADE TYPE BADGE ===== */
export const TradeType = styled.span<{ type: 'BUY' | 'SELL' }>`
  display: inline-flex;
  align-items: center;
  padding: 3px 8px;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.3px;

  ${(props) =>
    props.type === 'BUY'
      ? css`
          background: rgba(28, 207, 88, 0.12);
          color: ${props.theme.colors.green};
        `
      : css`
          background: rgba(213, 70, 70, 0.12);
          color: ${props.theme.colors.red};
        `}
`;

/* ===== COLUMNS BUTTON - Like Trader Positions ===== */
export const ColumnsButton = styled.button`
  ${resetButton}
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 8px;
  font-family: 'Roboto';
  font-size: 12px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.text2};
  background: ${(props) => (props.theme.mode === 'light' ? '#F0F5FF' : 'rgba(18, 63, 181, 0.15)')};
  border: 1px solid ${(props) => (props.theme.mode === 'light' ? '#d8e5ff' : 'transparent')};
  transition: 0.15s;
  cursor: pointer;

  &:hover {
    background: ${(props) =>
      props.theme.mode === 'light' ? '#E0EBFF' : 'rgba(18, 63, 181, 0.25)'};
    color: ${(props) => props.theme.colors.title};
  }

  @media (max-width: 600px) {
    padding: 5px 8px;
    font-size: 11px;
  }
`;

export const ColumnsIcon = styled.div`
  width: 14px;
  height: 14px;
  background: radial-gradient(circle, currentColor 1.5px, transparent 1.5px) 0 0 / 5px 5px,
    radial-gradient(circle, currentColor 1.5px, transparent 1.5px) 5px 0 / 5px 5px,
    radial-gradient(circle, currentColor 1.5px, transparent 1.5px) 10px 0 / 5px 5px,
    radial-gradient(circle, currentColor 1.5px, transparent 1.5px) 0 5px / 5px 5px,
    radial-gradient(circle, currentColor 1.5px, transparent 1.5px) 5px 5px / 5px 5px,
    radial-gradient(circle, currentColor 1.5px, transparent 1.5px) 10px 5px / 5px 5px;
  background-repeat: no-repeat;
`;

export const ChevronIcon = styled.div`
  width: 0;
  height: 0;
  border-left: 3px solid transparent;
  border-right: 3px solid transparent;
  border-top: 4px solid currentColor;
  margin-left: 2px;
`;

/* ===== COLUMNS MODAL ===== */
export const ColumnsModalContent = styled.div`
  width: 100vw;
  max-width: 300px;
  font-family: 'Roboto';
  overflow-x: hidden;

  @media (max-width: 600px) {
    max-width: 100%;
    padding-bottom: 16px;
  }
`;

export const ModalTitle = styled.div`
  margin-bottom: 10px;
  font-family: 'Roboto';
  font-size: 17px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};
`;

export const ColumnsList = styled.div`
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
`;

export const ColumnItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid ${(props) => props.theme.colors.borderLight};

  &:first-child {
    padding-top: 4px;
  }

  &:last-child {
    border-bottom: none;
    padding-bottom: 4px;
  }
`;

export const ColumnName = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.title};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const ToggleWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  margin-left: auto;

  > label {
    flex-shrink: 0;
    > div {
      width: 44px;
      height: 24px;
      padding: 2px;

      > div {
        width: 20px;
        height: 20px;
        &::before {
          display: none;
        }
      }
    }

    input:checked ~ div > div {
      left: calc(100% - 20px) !important;
    }
  }
`;

export const LimitHint = styled.span`
  font-size: 11px;
  color: #ef4444;
  font-weight: 500;
  white-space: nowrap;
`;

export const Message = styled.div`
  padding: 50px 20px;
  font-family: 'Roboto';
  font-size: 15px;
  text-align: center;
  color: ${(props) => props.theme.colors.text};
`;

export const LoadMoreButton = styled.div`
  width: 100%;
  padding: 14px;
  font-family: 'Roboto';
  font-size: 13px;
  text-align: center;
  color: ${(props) => props.theme.colors.accent};
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

/* ===== SETTINGS ===== */
export const SettingsContent = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 28px 32px;
  background: ${(props) => (props.theme.mode === 'light' ? '#fff' : props.theme.colors.form.bg)};
  border-radius: 16px;
  box-shadow: ${(props) =>
    props.theme.mode === 'light'
      ? '0 2px 8px rgba(0, 0, 0, 0.06)'
      : '0 2px 8px rgba(0, 0, 0, 0.2)'};

  @media (max-width: 600px) {
    padding: 16px 16px;
  }
`;

export const SettingsSection = styled.div`
  margin-bottom: 20px;
`;

export const SettingsIntroText = styled.p`
  margin: 0 0 4px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  font-family: 'Roboto';
  font-size: 13px;
  line-height: 1.5;
  color: ${(props) => props.theme.colors.text};

  b {
    color: ${(props) => props.theme.colors.title};
    font-weight: 600;
  }
`;

export const SettingsSectionHeader = styled.div`
  margin: 4px 0 8px;
  font-family: 'Roboto';
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: ${(props) => props.theme.colors.text};
`;

export const SettingsLabelRow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: 'Roboto';
  font-size: 13px;
  color: ${(props) => props.theme.colors.title};
`;

export const SettingsTooltip = styled.span`
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  min-width: 220px;
  max-width: 320px;
  padding: 10px 12px;
  background: ${(props) => (props.theme.mode === 'light' ? '#1f2937' : '#111827')};
  color: #f9fafb;
  border-radius: 8px;
  font-family: 'Roboto';
  font-size: 12px;
  font-weight: 400;
  line-height: 1.5;
  text-align: left;
  text-transform: none;
  letter-spacing: normal;
  white-space: normal;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s, transform 0.15s;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);

  b,
  strong {
    color: inherit !important;
    font-weight: 600;
  }
  a {
    color: inherit !important;
    text-decoration: none;
  }

  &::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 5px solid transparent;
    border-top-color: ${(props) => (props.theme.mode === 'light' ? '#1f2937' : '#111827')};
  }
`;

export const SettingsInfoIcon = styled.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: ${(props) => props.theme.colors.border};
  color: ${(props) => props.theme.colors.text};
  font-family: 'Roboto';
  font-size: 10px;
  font-weight: 600;
  font-style: italic;
  cursor: help;
  user-select: none;

  &:hover ${SettingsTooltip} {
    opacity: 1;
    transform: translateX(-50%) translateY(-2px);
  }
`;

export const SettingsFieldHint = styled.div`
  margin-top: 4px;
  font-family: 'Roboto';
  font-size: 11px;
  line-height: 1.4;
  color: ${(props) => props.theme.colors.text};
  opacity: 0.7;
`;

export const SettingsTitle = styled.h3`
  margin: 0 0 14px;
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};
`;

export const SettingsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px 24px;
  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const SettingsItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const SettingsLabel = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-family: 'Roboto';
  color: ${(props) => props.theme.colors.text};

  b {
    color: ${(props) => props.theme.colors.title};
  }
`;

export const SettingsInput = styled.input<{ isError?: boolean }>`
  ${resetInputNumber}
  width: 100%;
  box-sizing: border-box;
  padding: 10px 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 8px;
  background: ${(props) => props.theme.colors.input.bg};
  color: ${(props) => props.theme.colors.title};
  font-family: 'Roboto';
  font-size: 14px;
  transition: border-color 0.15s;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.accent};
  }

  ${(props) =>
    props.isError &&
    css`
      border-color: ${props.theme.colors.red};
    `}
`;

export const SettingsMinMax = styled.div`
  display: flex;
  align-items: baseline;
  gap: 4px;
  font-size: 14px;
  color: ${(props) => props.theme.colors.link};

  button {
    ${resetButton}
    margin: 0px 4px;
    color: ${(props) => props.theme.colors.link};

    &:hover {
      text-decoration: underline;
    }
  }
`;

export const SettingsRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid ${(props) => props.theme.colors.borderLight};
`;

export const SettingsButtons = styled.div`
  margin-top: 20px;
  width: 100%;
  display: flex;
  gap: 10px;

  > * {
    white-space: nowrap;
  }

  @media (max-width: 600px) {
    margin-top: 8px;
  }

  @media (max-width: 400px) {
    > * {
      font-size: 16px;
    }
  }
`;

export const SettingsSelect = styled.select`
  padding: 10px 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 8px;
  background: ${(props) => props.theme.colors.input.bg};
  color: ${(props) => props.theme.colors.title};
  font-family: 'Roboto';
  font-size: 13px;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.accent};
  }
`;

/* ===== BULK ACTIONS ===== */
export const BulkActionsBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding: 8px 12px;
  background: ${(props) =>
    props.theme.mode === 'light' ? 'rgba(241, 245, 249, 0.8)' : 'rgba(30, 41, 59, 0.5)'};
  border-radius: 10px;
  flex-wrap: wrap;
  gap: 8px;
`;

/* ===== ADD WALLET BAR ===== */
export const AddWalletBar = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 12px;
  padding: 8px 12px;
  background: ${(props) =>
    props.theme.mode === 'light' ? 'rgba(241, 245, 249, 0.8)' : 'rgba(30, 41, 59, 0.5)'};
  border-radius: 10px;
  gap: 12px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const AddWalletLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

export const AddWalletRight = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  max-width: 400px;

  @media (max-width: 600px) {
    max-width: none;
  }
`;

export const AddWalletInput = styled.input`
  flex: 1;
  padding: 8px 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 8px;
  background: ${(props) => (props.theme.mode === 'light' ? '#fff' : props.theme.colors.input.bg)};
  color: ${(props) => props.theme.colors.title};
  font-family: 'Roboto';
  font-size: 13px;
  min-width: 200px;

  &::placeholder {
    color: ${(props) => props.theme.colors.text};
    opacity: 0.6;
  }

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.accent};
  }
`;

export const BulkActionsLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const BulkActionsRight = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

export const SelectedCount = styled.span`
  font-family: 'Roboto';
  font-size: 12px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.title};
`;

export const SelectAllText = styled.span`
  font-family: 'Roboto';
  font-size: 11px;
  color: ${(props) => props.theme.colors.link};
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const BulkActionButton = styled.button<{ variant: 'danger' | 'warning' | 'success' }>`
  ${resetButton}
  height: 30px;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 0 12px;
  border-radius: 6px;
  font-family: 'Roboto';
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
  background: ${(props) => props.theme.colors.button.grey.bg};
  color: ${(props) => props.theme.colors.title};

  &:hover {
    background: ${(props) => props.theme.colors.button.grey.hovered};
  }

  &:disabled {
    pointer-events: none;
    opacity: 0.5;
  }
`;

export const SelectableTr = styled(Tr)<{ isSelected: boolean; isPaused: boolean }>`
  ${(props) =>
    props.isSelected &&
    css`
      background: rgba(116, 151, 251, 0.15) !important;
    `}

  ${(props) =>
    props.isPaused &&
    css`
      opacity: 0.6;
    `}
`;

export const PausedBadge = styled.span`
  margin-left: 6px;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 9px;
  font-weight: 600;
  background: rgba(240, 185, 11, 0.12);
  color: ${(props) => props.theme.colors.yellow};
`;

export const TokensBadge = styled.span`
  padding: 2px 6px;
  background: rgba(28, 207, 88, 0.12);
  border-radius: 4px;
  color: ${(props) => props.theme.colors.green};
  font-size: 13px;
  font-weight: 600;

  @media (max-width: 1000px) {
    font-size: 11px;
  }
`;

export const Spinner = styled.div`
  width: 36px;
  height: 36px;
  border: 3px solid ${(props) => props.theme.colors.borderLight};
  border-top-color: ${(props) => props.theme.colors.accent};
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

export const UsdValue = styled.div<{ isError?: boolean }>`
  margin-top: 4px;
  font-size: 11px;
  text-align: right;
  color: ${(props) => (props.isError ? props.theme.colors.red : props.theme.colors.text)};
`;

export const PositionsHeader = styled.div`
  margin: 0 0 12px;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  background: ${(props) =>
    props.theme.mode === 'light' ? 'rgba(241, 245, 249, 0.8)' : 'rgba(30, 41, 59, 0.5)'};
  border-radius: 10px;
`;

export const PositionsButtons = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
`;

export const PositionsButton1 = styled(BaseButton)`
  background: ${(props) => (props.theme.mode === 'dark' ? '#2a4a9c' : '#6a9cff')};
  white-space: nowrap;

  &:hover {
    background: ${(props) => (props.theme.mode === 'dark' ? '#3a5aac' : '#82adff')};
  }
`;

export const PositionsButton2 = styled(BaseButton)`
  background: ${(props) => (props.theme.mode === 'dark' ? '#027272' : '#07c7c7')};
  white-space: nowrap;

  &:hover {
    background: ${(props) => (props.theme.mode === 'dark' ? '#038a8a' : '#09dfdf')};
  }
`;

export const ToggleSwitch = styled.label`
  position: relative;
  display: inline-block;
  width: 40px;
  height: 22px;
  cursor: pointer;

  input {
    opacity: 0;
    width: 0;
    height: 0;

    &:checked + span {
      background: ${(props) => props.theme.colors.green};
    }

    &:checked + span::before {
      transform: translateX(18px);
    }
  }

  span {
    position: absolute;
    inset: 0;
    background: ${(props) => props.theme.colors.button.grey.bg};
    border-radius: 22px;
    transition: 0.2s;

    &::before {
      content: '';
      position: absolute;
      width: 16px;
      height: 16px;
      left: 3px;
      bottom: 3px;
      background: #fff;
      border-radius: 50%;
      transition: 0.2s;
    }
  }
`;

export const FilterButton = styled.button<{ isActive: boolean }>`
  ${resetButton};
  display: inline-flex;
  padding: 2px;
  margin: -2px;
  position: relative;

  svg {
    width: 14px;

    path {
      fill: ${(props) => props.theme.colors.text};
    }
  }

  &:hover svg path {
    fill: ${(props) => props.theme.colors.title};
  }

  ${(props) =>
    props.isActive &&
    css`
      svg path {
        fill: ${props.theme.colors.accent} !important;
      }
    `}
`;

export const RankBadge = styled.span<{ rank: number }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  font-size: 11px;
  font-weight: bold;

  ${(props) => {
    if (props.rank === 1) {
      return css`
        background: linear-gradient(135deg, #ffd700, #ffb800);
        color: #000;
      `;
    }
    if (props.rank === 2) {
      return css`
        background: linear-gradient(135deg, #c0c0c0, #a0a0a0);
        color: #000;
      `;
    }
    if (props.rank === 3) {
      return css`
        background: linear-gradient(135deg, #cd7f32, #b87333);
        color: #fff;
      `;
    }
    return css`
      background: ${props.theme.colors.button.grey.bg};
      color: ${props.theme.colors.text};
    `;
  }}
`;

/* ===== BLUE BUTTON (like Copy button on trader cards) ===== */
export const BlueButton = styled(BaseButton)`
  background: #1657ff;
  color: #fff;
  padding: 5px 16px 4px;
  min-height: 36px;

  &:hover:not(:disabled) {
    background: #1248d9;
  }

  &:disabled {
    opacity: 0.5;
    background: ${(props) => props.theme.colors.button.grey.bg};
    color: ${(props) => props.theme.colors.text};
    cursor: not-allowed;
    pointer-events: none;
  }

  @media (max-width: 600px) {
    min-height: 0px;
  }
`;

export const SettingsBlueButton = styled(BlueButton)<{ isFullWidth?: boolean }>`
  ${(props) =>
    props.isFullWidth &&
    css`
      width: 100%;
    `}
`;
/* ===== DEPOSIT BANNER — Zero-balance warning shown on Portfolio page ===== */
/* Appears under the StatusHeader when the user has followed leaders but their */
/* proxy wallet USDC balance is zero. Amber color scheme (warm but not alarming). */

export const DepositBanner = styled.div`
  width: 100%;
  padding: 14px 18px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 14px;
  background: ${(props) => (props.theme.mode === 'light' ? '#fff7ed' : 'rgba(251, 146, 60, 0.08)')};
  border: 1px solid
    ${(props) => (props.theme.mode === 'light' ? '#fed7aa' : 'rgba(251, 146, 60, 0.3)')};
  box-shadow: ${(props) =>
    props.theme.mode === 'light' ? '0 1px 3px rgba(251, 146, 60, 0.08)' : 'none'};

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
    padding: 12px 14px;
  }
`;

export const DepositBannerIcon = styled.div`
  font-size: 24px;
  line-height: 1;
  flex-shrink: 0;

  @media (max-width: 600px) {
    font-size: 22px;
  }
`;

export const DepositBannerContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

export const DepositBannerTitle = styled.div`
  font-weight: 600;
  font-size: 14px;
  color: ${(props) => (props.theme.mode === 'light' ? '#9a3412' : '#fb923c')};
`;

export const DepositBannerText = styled.div`
  font-size: 13px;
  line-height: 1.4;
  color: ${(props) => props.theme.colors.text};
`;
