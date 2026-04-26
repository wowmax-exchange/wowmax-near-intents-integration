import styled, { css } from 'styled-components';

import { cardTitle, resetButton, withDecoratedScroll } from 'styles/common';

export const Root = styled.div`
  width: 100vw;
  max-width: 100%;
`;

export const Title = styled.h2`
  ${cardTitle}
`;

export const WalletsOLD = styled.div`
  ${withDecoratedScroll}
  height: calc(100vh - 80px);
  height: calc(100svh - 80px);
  max-height: 432px;
  width: calc(100% + 20px);
  margin-right: -20px;
  padding-right: 10px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;

  @media (max-width: 600px) {
    width: 100%;
    margin-right: 0;
    padding-right: 0;
  }
`;

export const Wallets = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
`;

export const Logo = styled.img`
  margin-right: 16px;
  border-radius: 4px;
`;

export const MockLogo = styled.img`
  margin-right: 16px;
  height: 28px;
`;

export const Name = styled.div`
  margin-right: auto;
  font-family: 'Roboto';
  font-size: 18px;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

export const Found = styled.div`
  font-size: 13px;
  font-family: 'Roboto';

  @media (max-width: 600px) {
    font-size: 12px;
  }
`;

export const Loader = styled.div`
  margin-right: 8px;
  display: none;
`;

export const Wallet = styled.button<{ isConnecting: boolean }>`
  ${resetButton}
  width: 100%;
  display: flex;
  align-items: center;
  margin-bottom: 4px;
  padding: 6px 8px 6px 6px;
  border-radius: 8px;
  background: transparent;
  transition: 0.15s;

  &:last-child {
    margin-bottom: 0;
  }

  &:hover {
    background: ${(props) => props.theme.colors.button.grey.bg};
  }

  ${(props) =>
    props.isConnecting &&
    css`
      background: ${(props) => props.theme.colors.button.grey.bg};

      ${Loader} {
        display: block;
      }
    `}

  @media (max-width: 600px) {
    padding: 8px 10px 8px 6px;
  }
`;
