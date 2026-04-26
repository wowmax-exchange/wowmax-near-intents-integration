import styled, { css } from 'styled-components';

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

export const ModalContent = styled.div`
  background: ${(props) => props.theme.colors.modal.bgFlat};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 16px;
  padding: 24px;
  width: 100%;
  max-width: 420px;
  max-height: 90vh;
  overflow-y: auto;
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

export const ModalTitle = styled.h2`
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
