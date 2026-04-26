import styled, { css, keyframes } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div<{ isPaused: boolean }>`
  width: 100%;
  height: 32px;
  background: #1b1a4d;
  position: relative;
  font-family: 'Roboto';
  font-size: 12px;

  > a {
    text-decoration: none;
  }

  ${(props) =>
    props.isPaused &&
    css`
      height: 0;
      overflow: hidden;
    `}
`;

export const Left = styled.div`
  position: absolute;
  z-index: 2;
  left: 0;
  height: 100%;
  padding: 0px 16px;
  display: flex;
  align-items: center;
  background: #242f68;

  @media (max-width: 600px) {
    padding: 0px 8px;
  }
`;

const pulse = keyframes`
  from {
    opacity: 0.6;
  }

  to {
    transform: scale(3.3);
    opacity: 0;
  }
`;

const DURATION_MS = 3_000;

export const Dot = styled.div`
  width: 20px;
  height: 20px;
  position: relative;

  &:after,
  span {
    content: '';
    position: absolute;
    width: 6px;
    height: 6px;
    top: 7px;
    left: 7px;
    border-radius: 100px;
    background: #7cffc8;
  }

  span {
    animation: ${pulse} ${DURATION_MS}ms linear infinite;
  }

  span:nth-child(2) {
    animation-delay: ${DURATION_MS * 1.5}ms;
  }
`;

export const LeftText = styled.div`
  margin-left: 6px;
  padding-top: 2px;
  color: #fff;

  @media (max-width: 600px) {
    display: none;
  }
`;

export const Transaction = styled.div<{ isEmpty: boolean }>`
  min-width: 320px;
  padding-top: 2px;
  padding-left: 10px;
  height: 32px;
  display: flex;
  align-items: center;

  ${(props) =>
    !props.isEmpty &&
    css`
      &:after {
        content: '';
        height: 16px;
        width: 1px;
        margin-left: 16px;
        margin-left: auto;
        margin-right: auto;
        background: #2d4279;
      }
    `}
`;

export const ChainLogo = styled.div<{ makeWhite: boolean }>`
  margin-right: 8px;

  svg {
    height: 16px;
    width: 16px;
  }

  ${(props) =>
    props.makeWhite &&
    css`
      path {
        fill: #fff;
      }
    `}
`;

export const Value = styled.div`
  margin-right: 8px;
  font-weight: bold;
  color: white;
`;

export const Symbols = styled.div`
  margin-right: 8px;
  color: white;
`;

export const HashLink = styled.a`
  margin-right: 8px;
  color: #49e7a5;
`;

export const Time = styled.div`
  padding-right: 10px;
  color: #beccf6;
`;

export const HideButton = styled.button`
  ${resetButton};
  position: absolute;
  z-index: 2;
  right: 0;
  bottom: 0;
  height: 100%;
  padding: 0px 8px;
  display: flex;
  align-items: center;
  background: #242f68;

  svg path {
    fill: #beccf6;
    transition: 0.15s;
  }

  &:hover {
    svg path {
      fill: #fff;
    }
  }

  @media (max-width: 600px) {
    padding: 0px 4px;
  }
`;
