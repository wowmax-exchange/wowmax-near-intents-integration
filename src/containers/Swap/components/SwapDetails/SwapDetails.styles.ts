import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div`
  width: 100%;
  padding: 15px;
  border-radius: 16px;
  border: 1px solid ${(props) => props.theme.colors.details.border};
  background: ${(props) => props.theme.colors.details.bg};
`;

export const MainBlock = styled.div`
  display: flex;
  align-items: center;
`;

export const ExpandableBlock = styled.div<{ isOpen: boolean }>`
  ${(props) =>
    !props.isOpen &&
    css`
      display: none;
    `}
`;

export const ArrowDown = styled.div`
  display: flex;
  align-items: center;

  svg {
    height: 16px;
    width: 16px;

    path {
      stroke: ${(props) => props.theme.colors.text};
      transition: 0.15s;
    }
  }
`;

export const ExpandButton = styled.button<{ isOpen: boolean }>`
  ${resetButton};
  padding: 8px;
  margin: -8px;

  &:hover {
    ${ArrowDown} svg path {
      stroke: ${(props) => props.theme.colors.textHovered};
    }
  }

  ${(props) =>
    props.isOpen &&
    css`
      ${ArrowDown} {
        transform: rotate(180deg);
      }
    `}

  @media (max-width: 600px) {
    margin: -8px -16px -8px -2px;
  }
`;

const DEFAULT_FONT_SIZE = 16;
const DEFAULT_FONT_SIZE_MOBILE = 15;

const getPriceFontSize = (width: number, symbolsNumber: number, isMobile: boolean) => {
  const defaultFontSize = isMobile ? DEFAULT_FONT_SIZE_MOBILE : DEFAULT_FONT_SIZE;
  if (symbolsNumber === 0) return defaultFontSize;
  const fontSize = Math.floor((width / symbolsNumber) * 2);
  return Math.min(fontSize, defaultFontSize);
};

export const Price = styled.div<{ width: number; symbolsNumber: number }>`
  width: 100%;
  display: flex;
  align-items: center;
  font-size: ${(props) =>
    getPriceFontSize(
      props.width - 6 - 6 - 16, // width - 2 margin-right - flip-icon width
      props.symbolsNumber,
      false
    )}px;

  @media (max-width: 600px) {
    font-size: ${(props) =>
      getPriceFontSize(
        props.width - 6 - 16, // width - margin-right - flip-icon width
        props.symbolsNumber,
        true
      )}px;
  }
`;

export const PriceTokens = styled.span`
  margin-right: 6px;
  font-family: 'Roboto';
  color: ${(props) => props.theme.colors.title};
`;

export const PriceDollars = styled.span`
  margin-right: 6px;
`;

export const PriceFlipButton = styled.button`
  ${resetButton};
  padding: 8px;
  margin: -8px;

  svg path {
    stroke: ${(props) => props.theme.colors.text};
    transition: 0.15s;
  }

  &:hover {
    svg path {
      stroke: ${(props) => props.theme.colors.textHovered};
    }
  }
`;

export const Gas = styled.div`
  margin-right: 2px;
  padding-left: 16px;
  display: flex;
  align-items: center;

  span {
    padding-top: 2px;
  }

  svg {
    margin-right: 6px;
  }

  svg path {
    fill: ${(props) => props.theme.colors.text};
  }

  @media (max-width: 600px) {
    svg {
      margin-right: 4px;
    }
  }
`;

export const Divider = styled.div<{ isFirst?: boolean }>`
  margin: 12px 0px;
  width: 100%;
  height: 1px;
  background: ${(props) => props.theme.colors.details.divider};

  ${(props) =>
    props.isFirst &&
    css`
      margin: 16px 0px;
    `}
`;

export const Line = styled.div`
  margin: 12px 0px;
  display: flex;
  justify-content: space-between;

  &:last-child {
    margin-bottom: 0px;
  }
`;

export const Caption = styled.div``;

export const Value = styled.div`
  max-width: calc(100% - 145px);
  padding-left: 16px;
  flex-shrink: 0;
  color: ${(props) => props.theme.colors.title};
  text-align: right;

  @media (max-width: 600px) {
    max-width: calc(100% - 135px);
  }
`;

export const RoutingTokens = styled.div`
  display: flex;
  align-items: center;

  svg path {
    stroke: ${(props) => props.theme.colors.text};
    transition: 0.15s;
  }
`;

export const RoutingToken = styled.div`
  margin: 0px 6px;
  padding-top: 1px;
  color: ${(props) => props.theme.colors.title};
`;

export const RoutingIconWrapper = styled.div`
  display: flex;
  align-items: center;

  svg path {
    fill: ${(props) => props.theme.colors.text};
    transition: 0.15s;
  }
`;

export const RoutingButton = styled.button`
  ${resetButton};
  padding: 8px;
  margin: -8px;
  display: flex;
  align-items: center;

  &:hover {
    ${RoutingTokens} {
      svg path {
        stroke: ${(props) => props.theme.colors.textHovered};
      }
    }

    ${RoutingIconWrapper} {
      svg path {
        fill: ${(props) => props.theme.colors.textHovered};
      }
    }
  }
`;
