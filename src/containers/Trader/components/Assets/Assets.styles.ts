import styled, { css } from 'styled-components';

import { resetButton, withDecoratedScroll } from 'styles/common';
import { Theme } from 'styles/theme/types';

import { Table as TableComponent, Cell as CellComponent } from '../common.styles';

export const Root = styled.div`
  width: 100%;

  @media (max-width: 600px) {
    padding-top: 16px;
  }
`;

export const Header = styled.div`
  margin-bottom: 24px;
  width: 100%;
  display: flex;

  @media (max-width: 600px) {
    margin-bottom: 12px;
    justify-content: center;
  }
`;

export const Total = styled.div`
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: bold;

  b {
    color: ${(props) => props.theme.colors.title};
  }

  @media (max-width: 600px) {
    font-size: 15px;
  }
`;

export const ChartContainer = styled.div`
  display: flex;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
  }
`;

export const ChartWrapper = styled.div`
  flex-shrink: 0;
  margin-top: 24px;
  margin-right: 40px;
  width: 200px;
  height: 200px;

  @media (max-width: 800px) {
    width: 170px;
    height: 170px;
  }

  @media (max-width: 600px) {
    margin-top: 0;
    margin-right: 0;
    margin-bottom: 24px;
  }

  .recharts-default-tooltip {
    padding: 16px 16px 14px !important;
    border: none !important;
    border-radius: 16px;
    background: ${(props) => props.theme.colors.stats.chart.tooltipBg} !important;
    box-shadow: 0px 10px 32px 0px rgba(61, 87, 154, 0.2) !important;

    @media (max-width: 600px) {
      padding: 10px 10px 6px !important;
    }
  }

  .recharts-tooltip-label {
    margin-bottom: 8px !important;
    font-size: 14px;
    font-family: 'Roboto' !important;

    @media (max-width: 600px) {
      font-size: 12px;
    }
  }

  .recharts-tooltip-item {
    padding: 0px !important;
  }

  .recharts-tooltip-item-value {
    font-size: 24px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.title};
    font-family: 'Roboto' !important;

    @media (max-width: 600px) {
      font-size: 18px;
    }
  }
`;

export const Tooltip = styled.div`
  padding: 16px 16px 14px;
  border: none;
  border-radius: 16px;
  background: ${(props) => props.theme.colors.stats.chart.tooltipBg};
  box-shadow: 0px 10px 32px 0px rgba(61, 87, 154, 0.2);

  @media (max-width: 600px) {
    padding: 10px 10px 6px;
  }
`;

export const TooltipSymbol = styled.div`
  margin-bottom: 4px;
  font-size: 24px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};
  font-family: 'Roboto';

  @media (max-width: 600px) {
    font-size: 18px;
  }
`;

export const TooltipValue = styled.div`
  margin-bottom: 4px;
  font-size: 14px;
  font-family: 'Roboto';

  @media (max-width: 600px) {
    font-size: 12px;
  }
`;

export const Dot = styled.div`
  margin-right: 10px;
  width: 14px;
  height: 14px;
  border-radius: 4px;

  @media (max-width: 600px) {
    margin-right: 8px;
  }
`;

export const Token = styled.div`
  display: flex;
  align-items: center;

  span {
    margin-left: 8px;
    margin-right: 14px;
    min-width: 40px;
    font-weight: bold;
    color: ${(props) => props.theme.colors.text2};
    white-space: nowrap;
  }

  > svg {
    width: 24px;
  }

  @media (max-width: 600px) {
    span {
      margin-left: 6px;
      margin-right: 8px;
    }

    > svg {
      width: 20px;
    }
  }
`;

export const TokenButtons = styled.div`
  display: flex;
  align-items: center;

  > :not(:last-child) {
    margin-right: 4px;
  }

  button,
  a {
    ${resetButton};
    padding: 2px;
    margin: -2px;

    svg {
      width: 18px;

      path {
        fill: ${(props) => props.theme.colors.text};
      }
    }

    &:hover {
      svg path {
        fill: ${(props) => props.theme.colors.title};
      }
    }
  }

  @media (max-width: 600px) {
    > :not(:last-child) {
      margin-right: 4px;
    }

    button,
    a {
      svg {
        width: 16px;
      }
    }
  }
`;

export const TableWrapper = styled.div`
  ${withDecoratedScroll}
  max-height: 320px;
  margin-right: -4px;
  width: calc(100% + 4px);
  padding-right: 4px;
  overflow-y: auto;
  position: relative;

  @media (max-height: 800px) {
    max-height: 276px;
  }

  @media (max-width: 600px) {
    max-height: calc(100vh - 400px);
    max-height: calc(100svh - 400px);
    padding-right: 12px;
  }
`;

export const Cell = styled(CellComponent)``;

const BR = (props: { theme: Theme }) => (props.theme.mode === 'light' ? 0 : 8);
const BRM = 0;

export const Table = styled(TableComponent)<{ isScrolled: boolean }>`
  position: relative;
  border-radius: 16px;

  thead {
    position: sticky;
    top: 0;
    background-color: transparent;
    transition: 0.5s;
    background-color: ${(props) => (props.theme.mode === 'light' ? '#e8f4ff' : 'transparent')};
  }

  th:first-child {
    border-top-left-radius: ${BR}px;
    border-bottom-left-radius: ${BR}px;
  }

  th:last-child {
    border-top-right-radius: ${BR}px;
    border-bottom-right-radius: ${BR}px;
  }

  ${(props) =>
    props.isScrolled &&
    css`
      thead {
        background-color: ${(props) => (props.theme.mode === 'light' ? '#e8f4ff' : '#0b0f28')};
      }
    `}

  @media (max-width: 600px) {
    thead {
      background-color: ${(props) => (props.theme.mode === 'light' ? '#fafaff' : 'rgb(19 18 62)')};
    }

    ${(props) =>
      props.isScrolled &&
      css`
        thead {
          box-shadow: -5px 0px 7px 3px rgba(0, 0, 0, 0.05);
        }
      `}

    th:first-child {
      border-top-left-radius: ${BRM}px;
      border-bottom-left-radius: ${BRM}px;
    }

    th:last-child {
      border-top-right-radius: ${BRM}px;
      border-bottom-right-radius: ${BRM}px;
    }
  }
`;
