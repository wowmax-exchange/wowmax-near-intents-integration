import styled from 'styled-components';

export const ModalHeader = styled.div`
  padding: 24px 24px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`;

export const ModalTitle = styled.h2`
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: var(--color-text-primary, #fff);
`;

export const ModalBody = styled.div`
  padding: 20px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const InfoText = styled.div`
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-text-secondary, #c9d0e1);

  strong {
    color: var(--color-text-primary, #fff);
    font-weight: 600;
  }
`;

export const LoadingMessage = styled.div`
  padding: 24px 0;
  text-align: center;
  font-size: 14px;
  color: var(--color-text-secondary, #8a94ab);
`;

export const PositionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 260px;
  overflow-y: auto;
  padding: 4px 2px;
`;

export const PositionRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
`;

export const PositionTitle = styled.div`
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-primary, #fff);
  line-height: 1.4;
`;

export const PositionMeta = styled.div`
  display: flex;
  gap: 12px;
  font-size: 11px;
  color: var(--color-text-secondary, #8a94ab);
`;

export const ButtonRow = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 8px;
`;

const BaseButton = styled.button`
  flex: 1;
  padding: 12px 18px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const SecondaryButton = styled(BaseButton)`
  background: rgba(255, 255, 255, 0.08);
  color: var(--color-text-primary, #fff);

  &:hover:not(:disabled) {
    background: rgba(255, 255, 255, 0.12);
  }
`;

export const DangerButton = styled(BaseButton)`
  background: #e04444;
  color: #fff;

  &:hover:not(:disabled) {
    background: #c23939;
  }
`;

export const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 4px;
  overflow: hidden;
`;

export const ProgressFill = styled.div<{ percent: number }>`
  width: ${(p) => Math.max(0, Math.min(100, p.percent))}%;
  height: 100%;
  background: linear-gradient(90deg, #1ccf58 0%, #26d96a 100%);
  transition: width 0.3s ease;
`;

export const ProgressText = styled.div`
  font-size: 12px;
  color: var(--color-text-secondary, #8a94ab);
  text-align: center;
`;

export const AttemptsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 280px;
  overflow-y: auto;
  padding: 4px 2px;
`;

export const AttemptRow = styled.div<{ success: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: 6px;
  background: ${(p) => (p.success ? 'rgba(28, 207, 88, 0.08)' : 'rgba(224, 68, 68, 0.08)')};
  border: 1px solid ${(p) => (p.success ? 'rgba(28, 207, 88, 0.2)' : 'rgba(224, 68, 68, 0.2)')};
  font-size: 12px;
  flex-wrap: wrap;
`;

export const AttemptIcon = styled.div<{ success: boolean }>`
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  background: ${(p) => (p.success ? '#1ccf58' : '#e04444')};
  color: #fff;
`;

export const AttemptTitle = styled.div`
  flex: 1;
  color: var(--color-text-primary, #fff);
  line-height: 1.4;
`;

export const AttemptMeta = styled.div`
  color: #1ccf58;
  font-weight: 600;
  font-size: 12px;
`;

export const AttemptError = styled.div`
  width: 100%;
  margin-left: 28px;
  color: #ff8a8a;
  font-size: 11px;
  font-style: italic;
`;
