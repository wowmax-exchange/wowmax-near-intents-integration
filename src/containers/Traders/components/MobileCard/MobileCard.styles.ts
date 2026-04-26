import styled, { css } from 'styled-components';

import { Button, FavoriteButton as FavoriteButtonComponent } from 'components';
import { resetButton } from 'styles/common';

const CARD_RADIUS = 24;

export const Root = styled.div<{ disabled: boolean }>`
  width: 400px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  border-radius: ${CARD_RADIUS}px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#020B2A')};
  text-decoration: none;
  color: inherit;

  &:visited {
    color: inherit;
  }

  ${(props) =>
    props.disabled &&
    css`
      pointer-events: none;

      svg {
        filter: grayscale(90%);
      }
    `}

  @media (max-width: 600px) {
    width: 100%;
    max-width: 400px;
    box-shadow: 0px 4px 25px 0px rgba(5, 75, 255, 0.1);
  }

  @media (max-width: 416px) {
    max-width: calc(100vw - 16px);
  }
`;

export const TopLine = styled.div`
  margin-bottom: 16px;
  display: flex;
  align-items: center;
`;

export const Avatar = styled.div`
  margin-right: 16px;
`;

export const TopLineTexts = styled.div`
  flex: 1;
  min-width: 0;
  overflow: hidden;
`;

export const Wallet = styled.div`
  margin-bottom: 8px;
  display: flex;
  align-items: center;
`;

export const WalletAddress = styled.div`
  margin-right: 12px;
  font-family: 'Roboto';
  font-size: 14px;
  color: ${(props) => props.theme.colors.title};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 200px;
`;

const button = css`
  margin-right: 8px;
  display: flex;
`;

const buttonSvg = css`
  svg {
    width: 18px;
    height: 18px;
    path {
      fill: ${(props) => props.theme.colors.iconButton};
    }
  }
`;

export const CopyAddressWrapper = styled.div`
  button {
    ${resetButton}
    ${button}
    ${buttonSvg}
  }
`;

export const ScanLink = styled.a`
  ${button}
  ${buttonSvg}
`;

export const Period = styled.div`
  display: flex;
  align-items: center;
  font-family: 'Roboto';
  font-size: 12px;

  span {
    margin-right: 8px;
    color: ${(props) => props.theme.colors.title};
  }
`;

export const FavoriteButton2 = styled(FavoriteButtonComponent)`
  margin-left: 12px;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  align-self: flex-start;
  position: relative;
  top: -4px;
  right: -4px;
  background: ${(props) => props.theme.colors.button.grey.bg};

  &:disabled {
    opacity: 0.8;
    pointer-events: none;
  }

  ${(props) =>
    props.isActive &&
    css`
      background: transparent;
      border: 1px solid ${(props) => props.theme.colors.borderLight};
    `}
`;

/* ========== Stats Section ========== */

export const StatsSection = styled.div`
  margin: 0 -16px 10px -16px;
  padding: 12px 16px;
  background: ${(props) => (props.theme.mode === 'light' ? '#e8f5e9' : '#4e1c8278')};
`;

export const Stats = styled.div`
  display: flex;
  align-items: stretch;
  margin: 0 -4px;
`;

export const StatsItem = styled.div`
  margin: 0px 4px;
  flex: 1;
  display: flex;
  flex-direction: column;
`;

/* F.ROI item - same style as other stats, no special background */
export const StatsItemFollowers = styled(StatsItem)``;

export const StatsDivider = styled.div`
  width: 1px;
  background: ${(props) => (props.theme.mode === 'light' ? '#c8e6c9' : '#2d5a2d')};
  margin: -4px 8px;
`;

export const StatsCaption = styled.div`
  margin-bottom: 6px;
  font-family: 'Roboto';
  font-size: 12px;
  color: ${(props) => props.theme.colors.text};
  white-space: nowrap;

  sup {
    font-size: 8px;
  }
`;

export const StatsValue = styled.div`
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: bold;
  color: ${(props) => props.theme.colors.title};
`;

/* ========== Positions Section ========== */

export const PositionsSection = styled.div`
  min-height: 85px;
  width: calc(100% + 32px);
  margin: 0 -16px 8px;
  padding: 0px;
  overflow: hidden;
`;

export const PositionsScroll = styled.div<{ isDraggable: boolean }>`
  display: flex;
  overflow-x: auto;
  width: 100%;
  gap: 12px;

  scrollbar-width: none;
  -ms-overflow-style: none;
  user-select: none;

  &::-webkit-scrollbar {
    display: none;
  }

  ${(props) =>
    props.isDraggable &&
    css`
      cursor: grab;

      &:active {
        cursor: grabbing;
      }
    `}
`;

export const PositionItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-basis: 70px;
  flex-shrink: 0;

  .MuiSkeleton-root {
    margin: 20px 0px 17px;
    border-radius: 12px;
  }
`;

export const PositionPnL = styled.div<{ isPositive: boolean }>`
  font-family: 'Roboto';
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 5px;
  color: ${(props) => (props.isPositive ? '#22c55e' : '#ef4444')};
`;

export const PositionLogo = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  object-fit: cover;
  margin-bottom: 5px;
  background: ${(props) =>
    props.theme.mode === 'light' ? 'rgba(0, 0, 0, 0.11)' : 'rgba(255, 255, 255, 0.15)'};
  border: 2px solid ${(props) => (props.theme.mode === 'light' ? '#e0e0e0' : '#333')};
  user-drag: none;
`;

export const PositionTime = styled.div`
  font-family: 'Roboto';
  font-size: 10px;
  color: ${(props) => props.theme.colors.text};
  white-space: nowrap;
`;

/* ========== Footer ========== */

export const Footer = styled.div`
  margin: 0px -17px -18px -17px;
  width: calc(100% + 34px);
  padding: 8px 16px;
  border-bottom-left-radius: ${CARD_RADIUS}px;
  border-bottom-right-radius: ${CARD_RADIUS}px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: ${(props) => (props.theme.mode === 'light' ? '#1b1a4d' : '#281C82')};
`;

export const FollowersProfit = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'Roboto';
  font-size: 14px;
  color: #fff;

  .MuiSkeleton-root {
    background-color: rgb(120 107 107 / 40%);
  }
`;

export const FollowersProfitValue = styled.span`
  color: #7cffc8;
  font-weight: 600;
`;

export const CopyButton = styled(Button)<{ isCopying: boolean; isInCart?: boolean }>`
  max-width: 134px;
  margin-left: 16px;
  background: ${(props) => {
    if (props.isCopying) return '#05AB3D';
    if (props.isInCart) return '#6366f1';
    return '#1657ff';
  }};

  &:disabled {
    opacity: 0.6;
    background: ${(props) => {
      if (props.isCopying) return '#05AB3D';
      if (props.isInCart) return '#6366f1';
      return '#1657ff';
    }};
    color: #fff;
  }
`;
