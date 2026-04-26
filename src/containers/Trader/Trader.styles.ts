import Link from 'next/link';
import styled, { css } from 'styled-components';

import { Button, FavoriteButton as FavoriteButtonComponent } from 'components';
import { resetButton } from 'styles/common';

/* ===== COLORS ===== */
const COLORS = {
  trader: '#3b82f6',
  followers: '#8b5cf6',
  positive: '#22c55e',
  negative: '#ef4444',
};

/* ===== ROOT ===== */
export const Root = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 32px auto 80px;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: relative;
  z-index: 1;

  @media (max-width: 1000px) {
    margin-top: 20px;
    margin-bottom: 40px;
    gap: 12px;
  }

  @media (max-width: 600px) {
    margin-top: 12px;
    margin-bottom: 70px;
    padding: 0px;
    gap: 10px;
  }
`;

export const Message = styled.div`
  max-width: 100%;
  margin: 100px auto 40px;
  font-size: 22px;
  font-family: 'Adam', 'Roboto', sans-serif;
  color: ${(props) => props.theme.colors.title};
  white-space: pre-wrap;
  word-wrap: break-word;
  text-align: center;

  @media (max-width: 600px) {
    margin: 40px auto;
    font-size: 16px;
  }
`;

/* ===== HEADER ===== */
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 8px;

  @media (max-width: 700px) {
    gap: 12px;
  }
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: 600px) {
    gap: 6px;
  }
`;

export const AvatarWrapper = styled.div`
  flex-shrink: 0;
`;

export const HeaderInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  @media (max-width: 600px) {
    gap: 2px;
  }
`;

export const AddressLine = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const Address = styled.div`
  font-family: 'Roboto';
  font-size: 20px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};
  cursor: pointer;

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

const iconButton = css`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${(props) => props.theme.colors.button.grey.bg};
  transition: 0.15s;

  &:hover {
    background: ${(props) => props.theme.colors.button.grey.hovered};
  }

  svg {
    width: 18px;
    height: 18px;
    path {
      fill: ${(props) => props.theme.colors.button.grey.text};
    }
  }

  @media (max-width: 600px) {
    width: 28px;
    height: 28px;
    svg {
      width: 16px;
      height: 16px;
    }
  }
`;

export const ScanLink = styled(Link)`
  display: flex;
  justify-content: center;
  align-items: center;
  background: transparent;
  transition: 0.15s;

  svg {
    width: 18px;
    height: 18px;

    path {
      fill: ${(props) => props.theme.colors.text};
    }
  }

  &:hover {
    svg path {
      fill: ${(props) => props.theme.colors.title};
    }
  }
`;

export const FavoriteButton = styled(FavoriteButtonComponent)`
  ${iconButton}

  ${(props) =>
    props.isActive &&
    css`
      background: transparent;
      border: 1px solid ${props.theme.colors.borderLight};
    `}
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: 600px) {
    gap: 8px;
  }
`;

export const HeaderFavoriteButton = styled(FavoriteButtonComponent)`
  height: 40px;
  width: 40px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${(props) => props.theme.colors.button.grey.bg};
  transition: 0.15s;

  &:hover {
    background: ${(props) => props.theme.colors.button.grey.hovered};
  }

  svg {
    width: 20px;
    height: 20px;
  }

  ${(props) =>
    props.isActive &&
    css`
      background: transparent;
      border: 1px solid ${props.theme.colors.borderLight};

      svg path {
        fill: ${props.theme.colors.yellow};
      }
    `}

  @media (max-width: 600px) {
    height: 30px;
    width: 30px;
    margin-left: 4px;

    svg {
      width: 18px;
      height: 18px;
    }
  }
`;

export const SearchInputWrapper = styled.div`
  width: 280px;
  flex-shrink: 0;

  @media (max-width: 900px) {
    display: none;
  }
`;

export const MobileSearchButton = styled.button`
  ${resetButton}
  display: none;
  height: 40px;
  width: 40px;
  border-radius: 8px;
  justify-content: center;
  align-items: center;
  background: ${(props) => props.theme.colors.button.grey.bg};
  transition: 0.15s;

  &:hover {
    background: ${(props) => props.theme.colors.button.grey.hovered};
  }

  svg {
    width: 20px;
    height: 20px;

    path {
      fill: ${(props) => props.theme.colors.button.grey.text};
    }
  }
`;

export const MobileSearchRow = styled.div`
  display: none;
  margin-top: 12px;
  width: 100%;

  input {
    background: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#000')};
  }
`;

export const HeaderText = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'Roboto';
  font-size: 13px;
  color: ${(props) => props.theme.colors.text2};

  @media (max-width: 600px) {
    font-size: 11px;
  }
`;

export const ActivityDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
`;

export const HeaderCopyButton = styled(Button)`
  height: 40px;
  padding: 0 24px;
  white-space: nowrap;

  @media (max-width: 768px) {
    display: none;
  }
`;

/* ===== PERIOD SELECTOR ===== */
export const Periods = styled.div`
  display: flex;
  gap: 4px;
  padding: 4px;
  background: ${(props) =>
    props.theme.mode === 'light' ? '#E8F0FF' : props.theme.colors.button.grey.bg};
  border-radius: 12px;

  @media (max-width: 600px) {
    gap: 2px;
    padding: 3px;
    border-radius: 10px;
  }
`;

export const PeriodLabel = styled.label`
  cursor: pointer;
`;

export const PeriodValue = styled.div`
  padding: 8px 12px;
  min-width: 48px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  font-family: 'Roboto';
  font-size: 13px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.button.grey.text};
  white-space: nowrap;
  transition: 0.15s;

  &:hover {
    background: ${(props) =>
      props.theme.mode === 'light' ? '#D8E5FF' : props.theme.colors.button.grey.hovered};
    color: ${(props) => props.theme.colors.button.grey.hoveredText};
  }

  @media (max-width: 600px) {
    padding: 6px 8px;
    font-size: 11px;
    min-width: 38px;
  }
`;

export const PeriodRadio = styled.input`
  position: absolute;
  opacity: 0;
  z-index: -1;

  &:checked ~ ${PeriodValue} {
    background: ${(props) => props.theme.colors.gradient};
    color: #fff;
    cursor: default;

    &:hover {
      background: ${(props) => props.theme.colors.gradient};
    }
  }

  @media (max-width: 600px) {
    &:checked ~ ${PeriodValue} {
      background: ${(props) =>
        props.theme.mode === 'light'
          ? props.theme.colors.accent
          : props.theme.colors.button.gradient.bg};
    }
  }
`;

/* ===== CARDS GRID - ROW 1 (4 columns desktop, 2 columns mobile) ===== */
export const CardsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
`;

/* ===== CARDS GRID - ROW 2 (2 columns for charts) ===== */
export const ChartsRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  align-items: stretch;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

/* ===== CARD ===== */
export const Card = styled.div`
  padding: 16px;
  border-radius: 12px;
  background: ${(props) => (props.theme.mode === 'light' ? '#f8fafc' : props.theme.colors.form.bg)};
  box-shadow: ${(props) =>
    props.theme.mode === 'light' ? '0px 1px 8px rgba(5, 75, 255, 0.05)' : 'none'};
  border: 1px solid
    ${(props) => (props.theme.mode === 'light' ? '#e2e8f0' : props.theme.colors.borderLight)};

  &.chart-card {
    display: flex;
    flex-direction: column;
    min-height: 220px;
  }

  @media (max-width: 600px) {
    padding: 12px 8px;
    border-radius: 12px;

    &.chart-card {
      min-height: 160px;
    }
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;

  @media (max-width: 600px) {
    margin-bottom: 10px;
  }
`;

const dotColors: Record<string, string> = {
  blue: '#6066F3',
  violet: '#8B5CF6',
  amber: '#F59E0B',
  green: '#10B981',
  pink: '#EC4899',
  cyan: '#06B6D4',
  positive: '#22c55e',
  trader: '#3b82f6',
};

export const CardDot = styled.div<{ color: string }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${(props) => dotColors[props.color] || props.color};
  flex-shrink: 0;
`;

export const CardTitle = styled.h3`
  margin: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'Roboto';
  font-size: 15px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};

  svg {
    width: 16px;
    height: 16px;
    margin-right: 2px;
  }

  @media (max-width: 600px) {
    font-size: 14px;
    svg {
      width: 14px;
      height: 14px;
    }
  }
`;

export const CardPeriod = styled.span`
  margin-left: auto;
  font-family: 'Roboto';
  font-size: 11px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.text};
  opacity: 0.7;
  letter-spacing: 0.5px;
`;

export const CardPnL = styled.div<{ isPositive?: boolean }>`
  margin-left: 16px;
  font-family: 'Roboto';
  font-size: 20px;
  font-weight: 600;

  @media (max-width: 600px) {
    font-size: 18px;
  }
`;

/* ===== COMPARISON CARD (ROI / Win Rate) ===== */
export const ComparisonContent = styled.div`
  display: flex;
  justify-content: space-between;
  padding-top: 4px;
`;

export const ComparisonColumn = styled.div<{ align?: 'left' | 'right' }>`
  text-align: ${(props) => props.align || 'left'};
`;

export const ComparisonLabel = styled.div<{ variant?: 'trader' | 'followers' }>`
  font-family: 'Roboto';
  font-size: 12px;
  font-weight: 500;
  margin-bottom: 8px;
  color: ${(props) => {
    if (props.variant === 'trader') return COLORS.trader;
    if (props.variant === 'followers') return COLORS.followers;
    return props.theme.colors.text;
  }};

  @media (max-width: 600px) {
    font-size: 11px;
    margin-bottom: 6px;
  }
`;

export const ComparisonValue = styled.div<{ hasColor?: boolean; isPositive?: boolean }>`
  font-family: 'Roboto';
  font-size: 24px;
  font-weight: 600;
  color: ${(props) => {
    if (props.hasColor) {
      return props.isPositive ? COLORS.positive : COLORS.negative;
    }
    return props.theme.colors.title;
  }};

  @media (max-width: 600px) {
    font-size: 20px;
  }
`;

/* ===== PATTERNS CARD (3 columns) ===== */
export const PatternsContent = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  padding-top: 4px;
`;

export const PatternItem = styled.div`
  text-align: center;
`;

export const PatternLabel = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Roboto';
  font-size: 12px;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 8px;

  .followers-card & {
    font-size: 14px;
  }

  @media (max-width: 600px) {
    font-size: 11px;
    margin-bottom: 6px;
  }
`;

export const PatternValue = styled.div<{ color: 'green' | 'red' | 'title' }>`
  font-family: 'Roboto';
  font-size: 20px;
  font-weight: 600;
  color: ${(props) => props.theme.colors[props.color]};

  @media (max-width: 600px) {
    font-size: 18px;
  }
`;

/* ===== ACTIVITY CARD (2 columns) ===== */
export const ActivityContent = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  padding-top: 4px;
`;

export const ActivityItem = styled.div`
  text-align: center;
`;

export const ActivityLabel = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Roboto';
  font-size: 12px;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 8px;

  @media (max-width: 600px) {
    font-size: 11px;
    margin-bottom: 6px;
  }
`;

export const ActivityValue = styled.div`
  font-family: 'Roboto';
  font-size: 20px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};

  .followers-card & {
    font-size: 28px;
  }

  @media (max-width: 600px) {
    font-size: 18px;

    .followers-card & {
      font-size: 22px;
    }
  }
`;

/* ===== CHART CARD ===== */
export const ChartWrapper = styled.div`
  height: 180px;

  @media (max-width: 600px) {
    height: 140px;
  }
`;

export const ChartLegend = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-bottom: 8px;
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'Roboto';
  font-size: 10px;
  font-weight: 500;
`;

export const LegendColor = styled.div<{ color?: string }>`
  width: 10px;
  height: 3px;
  border-radius: 2px;
  background: ${(props) => props.color || '#ccc'};
`;

export const LegendLabel = styled.span<{ color?: string }>`
  color: ${(props) => props.color || props.theme.colors.text};
`;

/* ===== PNL CHART CARD ===== */
export const PnlValue = styled.div<{ isPositive?: boolean }>`
  font-family: 'Roboto';
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 8px;
  color: ${(props) => (props.isPositive ? COLORS.positive : COLORS.negative)};

  @media (max-width: 600px) {
    font-size: 20px;
    margin-bottom: 4px;
  }
`;

/* ===== TRADES SECTION ===== */
export const TradesSection = styled.div`
  position: relative;
  padding: 20px;
  border-radius: 16px;
  background: ${(props) => (props.theme.mode === 'light' ? '#fff' : props.theme.colors.form.bg)};
  box-shadow: ${(props) =>
    props.theme.mode === 'light' ? '0px 2px 16px rgba(5, 75, 255, 0.08)' : 'none'};
  border: 1px solid
    ${(props) => (props.theme.mode === 'light' ? '#d8e5ff' : props.theme.colors.borderLight)};

  @media (max-width: 600px) {
    padding: 16px 8px;
    border-radius: 12px;
  }
`;

/* ===== FOOTER ===== */
export const FooterCopyButton = styled(Button)`
  display: none;
  position: fixed;
  bottom: 70px;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 24px);
  max-width: 600px;
  z-index: 100;

  @media (max-width: 768px) {
    display: flex;
    ${(props) => props.theme.mode === 'light' && `background: ${props.theme.colors.accent};`};
  }
`;
