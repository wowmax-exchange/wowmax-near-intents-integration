import styled, { css } from 'styled-components';

import WalletSVG from 'assets/icons/wallet.svg';
import { Button as ButtonComponent } from 'components';

// TODO: delete extra styles

export const AddressInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #beccf6;

  a {
    color: #7497fb;
  }

  @media (max-width: 600px) {
    font-size: 12px;
  }
`;

export const Tr = styled.tr`
  background: ${(props) => props.theme.colors.table.row};
  transition: background 0.2s ease;

  &:hover {
    background: ${(props) => props.theme.colors.table.rowHovered};
  }

  td {
    padding: 16px;
    color: ${(props) => props.theme.colors.table.text};

    &:first-child {
      border-top-left-radius: 12px;
      border-bottom-left-radius: 12px;
    }

    &:last-child {
      border-top-right-radius: 12px;
      border-bottom-right-radius: 12px;
    }
  }
`;

export const IconButton = styled.button`
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 8px;
  background: rgba(45, 66, 121, 0.5);
  color: ${(props) => props.theme.colors.text};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(45, 66, 121, 0.8);
    color: ${(props) => props.theme.colors.title};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  svg {
    width: 18px;
    height: 18px;
  }
`;

export const AddressLink = styled.a`
  color: ${(props) => props.theme.colors.link};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

export const ModalTitle = styled.h2`
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};
`;

export const ModalClose = styled.button`
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 8px;
  background: rgba(45, 66, 121, 0.5);
  color: ${(props) => props.theme.colors.text};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  transition: all 0.2s;

  &:hover {
    background: rgba(45, 66, 121, 0.8);
    color: ${(props) => props.theme.colors.title};
  }
`;

export const ModalBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ModalInfo = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px;
  background: rgba(45, 66, 121, 0.2);
  border-radius: 8px;
  font-size: 14px;

  span:first-child {
    color: ${(props) => props.theme.colors.text};
  }

  span:last-child {
    color: ${(props) => props.theme.colors.title};
    font-weight: 500;
  }
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const InputLabel = styled.label`
  font-size: 14px;
  color: ${(props) => props.theme.colors.text};
`;

export const InputWrapper = styled.div<{ hasError?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px 10px;
  background: ${(props) => props.theme.colors.input.bg};
  border: 1px solid
    ${(props) => (props.hasError ? props.theme.colors.red : props.theme.colors.border)};
  border-radius: 8px;
  transition: border-color 0.2s;

  input {
    flex: 1;
    border: none;
    background: transparent;
    color: ${(props) => props.theme.colors.title};
    font-size: 20px;
    font-weight: 500;
    text-align: right;
    line-height: 1.2;

    &:focus {
      outline: none;
    }

    &::placeholder {
      color: ${(props) => props.theme.colors.text};
      opacity: 0.5;
    }
  }

  span {
    font-size: 14px;
    color: ${(props) => props.theme.colors.text};
  }
`;

export const MaxButton = styled.button`
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  background: ${(props) => props.theme.colors.gradient};
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;

// Bulk Actions Bar
export const BulkActionsBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding: 12px 16px;
  background: rgba(45, 66, 121, 0.2);
  border-radius: 12px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
  }
`;

export const BulkActionsLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const BulkActionsRight = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 768px) {
    flex-wrap: wrap;
    justify-content: flex-end;
  }
`;

export const SelectedCount = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.title};
`;

export const SelectAllText = styled.span`
  font-size: 13px;
  color: ${(props) => props.theme.colors.link};
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const BulkActionButton = styled.button<{ variant: 'danger' | 'warning' | 'success' }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  ${(props) => {
    switch (props.variant) {
      case 'danger':
        return css`
          background: rgba(213, 70, 70, 0.15);
          color: ${props.theme.colors.red};

          &:hover {
            background: rgba(213, 70, 70, 0.25);
          }
        `;
      case 'warning':
        return css`
          background: rgba(240, 185, 11, 0.15);
          color: ${props.theme.colors.yellow};

          &:hover {
            background: rgba(240, 185, 11, 0.25);
          }
        `;
      case 'success':
        return css`
          background: rgba(28, 207, 88, 0.15);
          color: ${props.theme.colors.green};

          &:hover {
            background: rgba(28, 207, 88, 0.25);
          }
        `;
    }
  }}
`;

// Selectable row
export const SelectableTr = styled(Tr)<{ isSelected: boolean; isPaused: boolean }>`
  ${(props) =>
    props.isSelected &&
    css`
      background: rgba(116, 151, 251, 0.15);

      &:hover {
        background: rgba(116, 151, 251, 0.2);
      }
    `}

  ${(props) =>
    props.isPaused &&
    css`
      opacity: 0.6;
    `}
`;

// Paused badge
export const PausedBadge = styled.span`
  margin-left: 8px;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  background: rgba(240, 185, 11, 0.15);
  color: ${(props) => props.theme.colors.yellow};
`;

// Tokens badge
export const TokensBadge = styled.span`
  padding: 2px 8px;
  background: rgba(28, 207, 88, 0.2);
  border-radius: 4px;
  color: ${(props) => props.theme.colors.green};
  font-size: 12px;
`;

// Transaction Modal styles
export const TxStatusContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px;
  text-align: center;
`;

export const TxStatusIcon = styled.div<{ status: string }>`
  font-size: 48px;
  margin-bottom: 16px;

  ${(props) =>
    props.status === 'processing' &&
    css`
      font-size: 0;
    `}
`;

export const TxStatusText = styled.div<{ status: string }>`
  font-size: 16px;
  font-weight: 500;
  color: ${(props) => {
    switch (props.status) {
      case 'success':
        return props.theme.colors.green;
      case 'error':
        return props.theme.colors.red;
      default:
        return props.theme.colors.title;
    }
  }};
`;

export const TxDetails = styled.div`
  padding: 16px;
  background: rgba(45, 66, 121, 0.15);
  border-radius: 12px;
  margin-bottom: 16px;
`;

export const TxDetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 14px;
  border-bottom: 1px solid rgba(45, 66, 121, 0.2);

  &:last-child {
    border-bottom: none;
  }

  span:first-child {
    color: ${(props) => props.theme.colors.text};
  }

  span:last-child {
    color: ${(props) => props.theme.colors.title};
    font-weight: 500;
  }
`;

export const TxErrorMessage = styled.div`
  margin-top: 12px;
  padding: 12px;
  background: rgba(213, 70, 70, 0.1);
  border-radius: 8px;
  color: ${(props) => props.theme.colors.red};
  font-size: 13px;
  word-break: break-word;
`;

// Spinner
export const Spinner = styled.div`
  width: 48px;
  height: 48px;
  border: 3px solid rgba(116, 151, 251, 0.2);
  border-top-color: ${(props) => props.theme.colors.accent};
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

// Deposit Modal enhanced styles
export const InputLabelRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const BalanceRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: ${(props) => props.theme.colors.text};
`;

export const MaxLink = styled.span`
  color: ${(props) => props.theme.colors.link};
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.8;
    text-decoration: underline;
  }
`;

export const UsdValue = styled.div<{ isError?: boolean }>`
  font-size: 14px;
  text-align: right;
  color: ${(props) => (props.isError ? props.theme.colors.red : props.theme.colors.text)};
`;

export const PresetButtonsRow = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

export const PresetButton = styled.button`
  flex: 1;
  min-width: 60px;
  padding: 10px 12px;
  border: none;
  border-radius: 20px;
  background: rgba(45, 66, 121, 0.3);
  color: ${(props) => props.theme.colors.title};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(45, 66, 121, 0.5);
  }

  &:active {
    transform: scale(0.98);
  }
`;

export const ModalHint = styled.div`
  font-size: 12px;
  color: ${(props) => props.theme.colors.link};
  text-align: center;
`;

export const Button = styled(ButtonComponent).attrs({
  isFullWidth: true,
})``;

export const WalletIcon = styled(WalletSVG)`
  margin-top: -2px;
  margin-right: 8px;

  path {
    stroke: white;
  }
`;

export const WalletsToCopy = styled.div`
  border-top: 1px solid ${(props) => props.theme.colors.border};
  padding-top: 16px;
`;
