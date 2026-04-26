import styled, { css } from 'styled-components';

import { Button } from 'components';

export const Root = styled.div`
  width: 100vw;
  max-width: 100%;
  max-height: 70vh;
  display: flex;
  flex-direction: column;
`;

export const Header = styled.div`
  padding: 0 24px 16px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
`;

export const Title = styled.h2`
  margin: 0 0 4px;
  font-family: 'Roboto', sans-serif;
  font-size: 20px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};
`;

export const Subtitle = styled.p`
  margin: 0;
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
  color: ${(props) => props.theme.colors.text};
`;

export const List = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 8px 0;
  max-height: 400px;

  @media (max-width: 600px) {
    max-height: 50vh;
  }
`;

export const EmptyState = styled.div`
  padding: 40px 24px;
  text-align: center;
  color: ${(props) => props.theme.colors.text};
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
`;

export const TraderItem = styled.div`
  display: flex;
  align-items: center;
  padding: 12px 24px;
  gap: 12px;
  transition: background 0.2s ease;

  &:hover {
    background: ${(props) =>
      props.theme.mode === 'light' ? 'rgba(0, 0, 0, 0.03)' : 'rgba(255, 255, 255, 0.03)'};
  }
`;

export const TraderInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

export const TraderAddress = styled.div`
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.title};
  margin-bottom: 4px;
`;

export const TraderStats = styled.div`
  display: flex;
  gap: 16px;
  font-family: 'Roboto', sans-serif;
  font-size: 12px;
  color: ${(props) => props.theme.colors.text};
`;

export const Stat = styled.span<{ isPositive?: boolean; isNegative?: boolean }>`
  ${(props) =>
    props.isPositive &&
    css`
      color: #22c55e;
    `}

  ${(props) =>
    props.isNegative &&
    css`
      color: #ef4444;
    `}
`;

export const RemoveButton = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 6px;
  border: none;
  background: ${(props) =>
    props.theme.mode === 'light' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.2)'};
  color: #ef4444;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
  flex-shrink: 0;

  svg {
    width: 16px;
    height: 16px;

    path {
      fill: ${(props) => props.theme.colors.text};
    }
  }

  &:hover {
    background: rgba(239, 68, 68, 0.4);

    svg path {
      fill: ${(props) => props.theme.colors.title};
    }
  }
`;

export const Footer = styled.div`
  padding: 16px 24px 0;
  border-top: 1px solid ${(props) => props.theme.colors.border};
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const Summary = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: 'Roboto', sans-serif;
`;

export const SummaryLabel = styled.span`
  font-size: 14px;
  color: ${(props) => props.theme.colors.text};
`;

export const SummaryValue = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};
`;

export const Actions = styled.div`
  display: flex;
  gap: 12px;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

export const ClearButton = styled(Button)`
  flex: 1;
`;

export const ConfirmButton = styled(Button)`
  flex: 2;
  background: linear-gradient(135deg, #1657ff 0%, #054bff 100%);
  white-space: nowrap;

  &:disabled {
    opacity: 0.6;
  }
`;

export const ViewTraderLink = styled.a`
  display: flex;
  align-items: center;
  gap: 4px;
  font-family: 'Roboto', sans-serif;
  font-size: 12px;
  color: ${(props) => props.theme.colors.accent};
  text-decoration: none;
  opacity: 0.8;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 1;
  }

  svg {
    width: 12px;
    height: 12px;
  }
`;
