import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div`
  margin: 40px auto 20px;
  width: 100%;
  max-width: 1400px;
  padding: 0 16px;

  @media (max-width: 600px) {
    margin: 8px auto 16px;
    padding: 0 8px;
  }
`;

export const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
  flex-wrap: wrap;
`;

export const TitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 24px;
  line-height: 32px;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    font-size: 20px;
    line-height: 28px;
  }
`;

export const Subtitle = styled.div`
  font-size: 13px;
  line-height: 18px;
  color: ${(props) => props.theme.colors.text};
  opacity: 0.7;
  max-width: 560px;
`;

export const StatsBar = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  align-items: center;
`;

export const Stat = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 90px;
`;

export const StatLabel = styled.div`
  font-size: 11px;
  text-transform: uppercase;
  color: ${(props) => props.theme.colors.text};
  opacity: 0.6;
  letter-spacing: 0.04em;
`;

export const StatValue = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};
`;

export const UpdatedAt = styled.div`
  font-size: 12px;
  color: ${(props) => props.theme.colors.text};
  opacity: 0.6;
`;

export const Controls = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
  flex-wrap: wrap;
  align-items: center;
`;

export const CategoryRow = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
`;

export const CategoryChip = styled.button<{ isActive: boolean }>`
  ${resetButton};
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  background: ${(props) => props.theme.colors.button.grey.bg};
  color: ${(props) => props.theme.colors.button.grey.text};
  transition: 0.15s;

  &:hover {
    background: ${(props) => props.theme.colors.button.grey.hovered};
  }

  ${({ isActive, theme }) =>
    isActive &&
    css`
      background: ${theme.colors.accent};
      color: #ffffff;

      &:hover {
        background: ${theme.colors.accent};
        opacity: 0.9;
      }
    `}
`;

export const SortToggle = styled.div`
  display: flex;
  gap: 4px;
  padding: 2px;
  border-radius: 8px;
  background: ${(props) => props.theme.colors.button.grey.bg};
`;

export const AddAllButton = styled.button<{ disabled?: boolean }>`
  ${resetButton};
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  background: ${(props) => props.theme.colors.accent};
  color: #ffffff;
  transition: 0.15s;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    opacity: 0.9;
  }

  ${({ disabled }) =>
    disabled &&
    css`
      opacity: 0.4;
      cursor: not-allowed;
      &:hover {
        opacity: 0.4;
      }
    `}
`;

export const ControlsRight = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
`;

export const SortBtn = styled.button<{ isActive: boolean }>`
  ${resetButton};
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.button.grey.text};
  transition: 0.15s;

  ${({ isActive, theme }) =>
    isActive &&
    css`
      background: ${theme.colors.bg};
      color: ${theme.colors.title};
    `}
`;

export const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: 12px;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 1100px;
`;

export const Th = styled.th<{ align?: 'left' | 'right' | 'center' }>`
  padding: 12px 10px;
  text-align: ${({ align }) => align || 'left'};
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: ${(props) => props.theme.colors.text};
  opacity: 0.7;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => props.theme.colors.table.row};
  position: sticky;
  top: 0;
`;

export const Tr = styled.tr`
  cursor: pointer;
  transition: 0.12s;

  &:hover {
    background: ${(props) => props.theme.colors.controlHovered};
  }
`;

export const Td = styled.td<{ align?: 'left' | 'right' | 'center' }>`
  padding: 12px 10px;
  font-size: 13px;
  line-height: 18px;
  text-align: ${({ align }) => align || 'left'};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  color: ${(props) => props.theme.colors.text};
  white-space: nowrap;
`;

export const RankBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 22px;
  padding: 0 6px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  background: ${(props) => props.theme.colors.button.grey.bg};
  color: ${(props) => props.theme.colors.title};
`;

export const TraderCell = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const TraderName = styled.div`
  font-size: 13px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.title};
`;

export const TraderAddress = styled.div`
  font-size: 11px;
  color: ${(props) => props.theme.colors.text};
  opacity: 0.6;
  font-family: monospace;
`;

export const PnlValue = styled.span<{ negative?: boolean }>`
  font-weight: 600;
  color: ${({ theme, negative }) => (negative ? theme.colors.red : theme.colors.green)};
`;

export const CategoryPill = styled.span`
  display: inline-block;
  padding: 3px 8px;
  border-radius: 10px;
  font-size: 11px;
  background: ${(props) => props.theme.colors.button.grey.bg};
  color: ${(props) => props.theme.colors.button.grey.text};
`;

export const MetricChip = styled.span`
  display: inline-block;
  font-size: 11px;
  color: ${(props) => props.theme.colors.text};
  opacity: 0.8;
`;

export const Message = styled.div`
  padding: 60px 16px;
  text-align: center;
  color: ${(props) => props.theme.colors.text};
  opacity: 0.7;
  font-size: 14px;
`;

export const Skeleton = styled.div`
  width: 100%;
  padding: 40px;
  text-align: center;
  color: ${(props) => props.theme.colors.text};
  opacity: 0.6;
`;
