import styled, { css } from 'styled-components';

import { resetButton, withDecoratedScroll } from 'styles/common';

export const Root = styled.div`
  ${withDecoratedScroll}
  width: calc(100% + 32px);
  margin: 0px -16px;
  padding: 0px 16px;
  height: calc(100vh - 280px);
  height: calc(100svh - 280px);
  max-height: 640px;
  min-height: 400px;
  overflow-y: scroll;
`;

export const Wallet = styled.div`
  display: flex;
  align-items: center;

  > :first-child {
    margin-right: 12px;
  }

  > a {
    display: inline-block;
    min-width: 84px;
    color: ${(props) =>
      props.theme.mode === 'light' ? props.theme.colors.link : props.theme.colors.text};

    &:visited {
      color: ${(props) =>
        props.theme.mode === 'light' ? props.theme.colors.linkVisited : '#c49cef'};
    }
  }
`;

const COLOR = {
  buy: 'green',
  sell: 'red',
} as const;

export const Cell = styled.div`
  /* min-height: 34px; */
  display: inline;
  align-items: center;
`;

export const BuySell = styled.div<{ type: 'buy' | 'sell' }>`
  height: 22px;
  width: 22px;
  padding: 2px 6px 0px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  /* background: ${(props) => props.theme.colors[COLOR[props.type]]}; */
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: bold;
  /* color: #fff; */
  color: ${(props) => props.theme.colors[COLOR[props.type]]};
`;

export const Token = styled.a`
  display: flex;
  width: fit-content;
  align-items: center;
  text-decoration: none;

  span {
    /* margin: 0px 14px 0px 8px; */
    margin-left: 8px;
    display: inline-block;
    /* min-width: 46px; */
    font-weight: bold;
    color: ${(props) => props.theme.colors.text2};

    &.token_mock {
      font-weight: normal;
    }
  }
`;

export const FilterButton = styled.button<{ isActive: boolean }>`
  ${(props) =>
    props.isActive &&
    css`
      svg path {
        fill: ${props.theme.colors.accent} !important;
      }
    `}
`;

export const TokenButtons = styled.div`
  display: flex;
  align-items: center;

  > :not(:last-child) {
    margin-right: 4px;
  }

  button {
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
`;

export const Link = styled.a`
  padding: 2px;
  margin: -2px;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  svg {
    /* width: 20px; */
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
`;

export const TrMessage = styled.div`
  width: 100%;
  text-align: left;
`;

export const StatusHeader = styled.div`
  display: flex;
  align-items: center;

  > :last-child {
    margin: -10px 0px -10px 4px;
  }
`;

export const Status = styled.div<{ status: string }>`
  color: ${({ status, theme }) =>
    status === 'Success'
      ? theme.colors.green
      : status === 'Ignored'
      ? theme.colors.text
      : theme.colors.red};
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;

  thead {
    position: sticky;
    top: 0;
    z-index: 1;

    &:after {
      content: '';
      display: block;
      background: ${(props) =>
        props.theme.mode === 'light' ? props.theme.colors.bg : 'rgb(7 11 26)'};
      height: 100%;
      width: 100%;
      position: absolute;
      top: 0;
      left: 0;
      border-radius: 16px;
      /* border-bottom-left-radius: 16px; */
      /* border-bottom-right-radius: 16px; */
      z-index: -1;
    }
  }

  tbody tr:not(.tr_odd) {
    background: ${(props) => props.theme.colors.table.row};
  }

  th,
  td {
    padding: 6px 16px;
    vertical-align: middle;
    font-family: 'Roboto';
  }

  th {
    padding: 12px 16px;
    font-size: 14px;
    font-weight: normal;
    color: ${(props) =>
      props.theme.mode === 'light' ? props.theme.colors.text : props.theme.colors.text2};
    white-space: nowrap;
  }

  td {
    font-size: 15px;
    color: ${(props) => props.theme.colors.text2};
    transition: background-color 0.1s;
  }

  th[data-transaction-type='source'] {
    background: ${(props) =>
      props.theme.mode === 'light' ? 'rgb(218 166 239 / 20%)' : 'rgb(218 166 239 / 20%)'};
  }
  th[data-transaction-type='copy'] {
    background: ${(props) =>
      props.theme.mode === 'light' ? 'rgb(121 211 255 / 20%)' : 'rgb(121 211 255 / 20%)'};
  }

  th[data-transaction-type='source'][data-column='Trade'] {
    border-top-left-radius: 16px;
    border-bottom-left-radius: 16px;
  }
  th[data-transaction-type='copy'][data-column='TX'] {
    border-top-right-radius: 16px;
    border-bottom-right-radius: 16px;
  }

  th[data-transaction-type='source'][data-column='TX'] {
    border-top-right-radius: 8px;
    border-bottom-right-radius: 8px;
  }
  th[data-column='Status'] {
    border-top-left-radius: 8px;
    border-bottom-left-radius: 8px;
  }

  .tr_first td:first-child {
    border-top-left-radius: 16px;
  }
  .tr_last td:first-child {
    border-bottom-left-radius: 16px;
  }
  .tr_first td:last-child {
    border-top-right-radius: 16px;
  }
  .tr_last td:last-child {
    border-bottom-right-radius: 16px;
  }

  .tr_first td {
    padding-top: 12px;
  }
  .tr_last td {
    padding-bottom: 12px;
  }

  th:first-child,
  td:first-child {
    padding-left: 16px;
  }

  th:last-child,
  td:last-child {
    padding-right: 16px;
  }

  td.td_row-span {
    padding-top: 12px;
    vertical-align: top;
    line-height: 1.5;
  }

  th[data-column='Value'],
  td[data-column='Value'] {
    padding-right: 20px;
  }

  th[data-column='Divider'],
  td[data-column='Divider'] {
    padding: 0px 4px;
  }

  @media (max-width: 1400px) {
    th,
    td {
      padding-right: 8px;
      padding-left: 8px;
    }
  }
`;

export const Message = styled.div`
  max-width: 100%;
  padding: 100px 0px 100px;
  font-size: 22px;
  font-family: 'Adam', 'Roboto', sans-serif;
  color: ${(props) => props.theme.colors.title};
  text-align: center;
  white-space: pre-wrap;
  word-wrap: break-word;
`;
