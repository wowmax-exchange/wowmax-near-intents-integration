import styled, { css, keyframes } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div`
  margin: 40px auto 20px;
  width: 100%;

  @media (max-width: 1300px) {
    overflow: auto;
  }

  @media (max-width: 600px) {
    margin: 8px auto 16px;
  }
`;

export const Content = styled.div`
  width: 100%;
  min-width: 1200px;
`;

export const Title = styled.h1`
  margin: 0px;
  margin-right: 16px;
  font-size: 24px;
  line-height: 36px;

  @media (max-width: 1300px) {
    display: none;
  }
`;

export const PasswordWrapper = styled.div``;

export const Controls = styled.div`
  margin-bottom: 16px;
  width: 100%;
  padding-bottom: 16px;
  display: flex;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};

  @media (max-width: 600px) {
    padding-bottom: 8px;
  }
`;

const rotate = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

export const UpdateButton = styled.button<{ isLoading: boolean }>`
  ${resetButton};
  margin-left: auto;
  height: 36px;
  padding: 0px 16px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  background: ${(props) => props.theme.colors.button.grey.bg};
  color: ${(props) => props.theme.colors.button.grey.text};
  transition: 0.15s;

  span {
    padding-top: 1px;
  }

  svg {
    margin-left: 8px;
    height: 18px;

    path {
      fill: ${(props) => props.theme.colors.button.grey.text};
    }
  }

  &:hover {
    background: ${(props) => props.theme.colors.button.grey.hovered};
  }

  ${({ isLoading }) =>
    isLoading &&
    css`
      svg {
        animation: ${rotate} 1.2s linear infinite;
      }
    `}

  @media (max-width: 600px) {
    height: 32px;
  }
`;

export const SearchWrapper = styled.div`
  margin-right: 36px;
  width: 100%;
  max-width: 410px;
`;

export const TransactionsWrapper = styled.div``;

export const Footer = styled.div`
  width: 100%;
  margin-top: 16px;
  padding-top: 16px;
  display: flex;
  border-top: 1px solid ${(props) => props.theme.colors.border};
`;

export const PaginationWrapper = styled.div`
  margin-left: auto;
`;
