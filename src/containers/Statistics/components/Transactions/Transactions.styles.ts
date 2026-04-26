import styled, { css, keyframes } from 'styled-components';

import linkIcon from 'assets/icons/link.svg?url';

export const Root = styled.div`
  width: 100%;
  padding: 24px;
  border-radius: 28px;
  background: ${(props) => props.theme.colors.stats.blockBg};
  box-shadow: ${(props) => props.theme.colors.form.shadow};
  backdrop-filter: blur(8px);

  ${(props) =>
    props.theme.mode === 'dark' &&
    css`
      border: 1px solid ${props.theme.colors.border};
    `}

  @media (max-width: 1000px) {
    padding: 0px;
  }
`;

export const Header = styled.div`
  margin-bottom: 32px;
  padding: 16px 0px;
  display: flex;

  @media (max-width: 1000px) {
    padding: 24px 24px 16px;
  }

  @media (max-width: 600px) {
    margin-bottom: 8px;
    padding: 16px 16px 16px;
  }
`;

export const TitleBlock = styled.div`
  margin-right: auto;
`;

export const Title = styled.h2`
  margin: 0;
  font-size: 36px;

  @media (max-width: 1000px) {
    margin-top: 2px;
    font-size: 28px;
  }

  @media (max-width: 600px) {
    margin-top: 6px;
    font-size: 22px;
  }
`;

export const Message = styled.div`
  max-width: 100%;
  margin-bottom: 40px;
  font-size: 22px;
  font-family: 'Adam', 'Roboto', sans-serif;
  color: ${(props) => props.theme.colors.title};
  white-space: pre-wrap;
  word-wrap: break-word;
  text-align: center;

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

export const DatePickerWrapper = styled.div``;

export const ChainsSelectWrapper = styled.div`
  margin-left: 8px;
`;

const newRow = keyframes`
  from {
    opacity: 0.3;
    background-color: #4cd964;
  }

  to {
    opacity: 1;
  }
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-family: 'Roboto';

  tbody tr {
    &:nth-child(2n - 1) {
      background: ${(props) => props.theme.colors.stats.table.row};
    }

    &[data-new='true'] {
      animation: ${newRow} 1s linear;
    }

    &[data-active='true'] {
      background: ${(props) => props.theme.colors.table.rowHovered};
    }
  }

  th,
  td {
    padding: 12px 4px;
    font-size: 14px;
    font-weight: 400;

    &:first-child {
      padding-left: 16px;
    }

    &:last-child {
      padding-right: 16px;
    }

    &[data-column='Value'] {
      padding-right: 4%;
    }
  }

  th {
    padding-top: 4px;
    color: ${(props) =>
      props.theme.mode === 'light' ? props.theme.colors.text : props.theme.colors.text2};
  }

  td {
    color: ${(props) =>
      props.theme.mode === 'light' ? props.theme.colors.title : props.theme.colors.text2};

    &:first-child {
      border-top-left-radius: 16px;
      border-bottom-left-radius: 16px;
    }

    &:last-child {
      border-top-right-radius: 16px;
      border-bottom-right-radius: 16px;
    }

    &[data-column='Chain'] {
      white-space: nowrap;
    }

    &[data-column='Value'] {
      font-weight: bold;
    }

    &[data-column='From'],
    &[data-column='To'] {
      white-space: nowrap;
    }
  }

  td a {
    color: ${(props) => props.theme.colors.link};
    text-decoration: none;

    ${(props) =>
      props.theme.mode === 'light' &&
      css`
        background: ${(props) => props.theme.colors.gradient};
        background-clip: text;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        color: ${(props) => props.theme.colors.accent};
        position: relative;
      `}
  }

  @media (max-width: 1000px) {
    th,
    td {
      font-size: 12px;

      &:first-child {
        border-top-left-radius: 0px;
        border-bottom-left-radius: 0px;
      }

      &:last-child {
        border-top-right-radius: 0px;
        border-bottom-right-radius: 0px;
      }

      &[data-column='Wallet'],
      &[data-column='Gas'] {
        display: none;
      }
    }
  }

  @media (max-width: 600px) {
    th,
    td {
      font-size: 12px;

      &:first-child {
        padding-left: 8px;
      }

      &:last-child {
        padding-right: 8px;
      }

      &[data-column='From'] {
        text-align: right;
      }

      &[data-column='To'] {
        text-align: left;
      }
    }
  }
`;

export const SymbolLink = styled.a``;

export const Chain = styled.div`
  display: flex;
  align-items: center;

  svg {
    flex-shrink: 0;
    margin-right: 6px;
    height: 16px;
    width: 16px;

    path {
      fill: ${(props) => props.theme.colors.text};
    }
  }

  @media (max-width: 600px) {
    justify-content: center;

    span {
      display: none;
    }

    svg {
      height: 14px;
      width: 14px;
      margin-right: 0;
    }
  }
`;

export const Arrow = styled.div`
  margin: 0px -4px;

  svg {
    width: 10px;

    path {
      fill: ${(props) => props.theme.colors.text};
    }
  }
`;

export const LinkIcon = styled.div`
  display: inline-block;
  margin-bottom: -3px;
  margin-left: 2px;
  height: 14px;
  width: 14px;
  background: ${(props) =>
    props.theme.mode === 'light' ? props.theme.colors.gradient : props.theme.colors.link};
  mask-image: url(${linkIcon.src});
  mask-size: contain;
  background-repeat: no-repeat;
`;
