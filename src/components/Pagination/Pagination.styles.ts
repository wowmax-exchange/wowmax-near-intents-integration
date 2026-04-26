import styled, { css } from 'styled-components';

import { resetInputNumber } from 'styles/common';

export const Root = styled.div`
  margin: 0px -2px;
  display: flex;
  align-items: center;

  .MuiPaginationItem-root {
    margin: 0 2px;
    height: 28px;
    min-width: 28px;
    border-radius: 8px;
    background-color: transparent;
    font-family: 'Roboto';
    font-size: 14px;
    line-height: 28px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.text};
    transition: 0.15s;

    svg path {
      fill: ${(props) => props.theme.colors.text};
      transition: 0.15s;
    }

    &.Mui-selected {
      background: ${(props) => props.theme.colors.button.grey.bg};
      color: ${(props) => props.theme.colors.title};
      pointer-events: none;
    }

    &.MuiButtonBase-root:hover {
      background: ${(props) => props.theme.colors.button.grey.hovered};
      color: ${(props) => props.theme.colors.title};

      svg path {
        fill: ${(props) => props.theme.colors.title};
      }
    }
  }

  @media (max-width: 1000px) {
    flex-direction: column;
    gap: 12px;
  }
`;

export const PageSize = styled.div`
  margin-right: 16px;
  display: flex;
  align-items: center;

  span {
    margin-right: 8px;
    font-family: 'Roboto';
    font-size: 15px;
    color: ${(props) => props.theme.colors.text2};
  }
`;

export const Page = styled.div<{ isError: boolean }>`
  margin-left: 8px;

  span {
    margin-right: 8px;
    color: ${(props) => props.theme.colors.title};
  }

  input {
    ${resetInputNumber}
    width: 60px;
    height: 28px;
    padding: 2px 10px;
    border-radius: 8px;
    border: none;
    outline: 1px solid ${(props) => props.theme.colors.border};
    outline-offset: -1px;
    background: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#000')};
    font-family: 'Roboto';
    font-size: 14px;
    color: ${(props) => props.theme.colors.title};
    // Safari
    -webkit-text-fill-color: ${(props) => props.theme.colors.title};

    ::placeholder {
      color: ${(props) => props.theme.colors.text};
      -webkit-text-fill-color: ${(props) => props.theme.colors.text};
    }

    :focus {
      outline-color: #6570f6;
    }

    ${(props) =>
      props.isError &&
      css`
        color: ${(props) => props.theme.colors.red};
        // Safari
        -webkit-text-fill-color: ${(props) => props.theme.colors.red};
      `}
  }
`;
