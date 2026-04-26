import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div`
  margin: -4px 0px 16px;
  width: 100%;
  display: flex;
  justify-content: flex-start;
  align-items: center;

  @media (max-width: 600px) {
    margin-left: -4px;
  }
`;

export const Address = styled.div`
  margin-right: 16px;

  @media (max-width: 600px) {
    margin-right: 12px;
    font-size: 14px;
  }
`;

export const DisconnectButton = styled.button`
  ${resetButton};
  margin-left: auto;
  height: 100%;
  padding: 0px 8px;
  display: flex;
  align-items: center;
  border-left: 1px solid ${(props) => props.theme.colors.borderLight};
  transition: 0.15s;

  svg {
    transition: 0.15s;

    path {
      fill: ${(props) => props.theme.colors.text};
    }
  }

  &:hover {
    background: ${(props) => (props.theme.mode === 'dark' ? '#b5680c' : '#f6f7ff')};

    svg path {
      fill: ${(props) => props.theme.colors.title};
    }
  }

  @media (max-width: 600px) {
    padding: 0px 6px;
  }
`;

export const Button = styled.button<{ isConnected?: boolean }>`
  ${resetButton};
  padding: 0px 24px 0px 8px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  font-family: 'Roboto';
  transition: 0.15s;
  overflow: hidden;

  img {
    margin-right: 16px;
    border-radius: 4px;
  }

  > svg:first-child {
    margin-right: 12px;
    width: 16px;
    transform: rotate(14deg);

    path {
      fill: #fff;
    }
  }

  ${(props) =>
    !props.isConnected &&
    css`
      background: ${(props) => (props.theme.mode === 'dark' ? '#965302' : '#EF8E19')};
      font-family: 'Roboto';
      color: #fff;

      &:hover {
        background: ${(props) => (props.theme.mode === 'dark' ? '#b5680c' : '#f99d2c')};
      }
    `}

  ${(props) =>
    props.isConnected &&
    css`
      padding: 0px 0px 0px 8px;
      background: ${(props) => (props.theme.mode === 'dark' ? '#965302' : '#fff')};
      color: ${(props) => props.theme.colors.title};
      cursor: default;
    `}

  @media (max-width: 600px) {
    padding: 0px 12px 0px 4px;
    height: 28px;

    img {
      margin-right: 8px;
    }

    > svg:first-child {
      margin-right: 8px;
      width: 14px;
    }

    ${(props) =>
      props.isConnected &&
      css`
        padding: 0px 0px 0px 6px;
      `}
  }
`;
