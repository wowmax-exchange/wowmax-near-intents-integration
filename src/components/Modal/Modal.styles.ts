import styled, { css } from 'styled-components';

import { Card as CardComponent } from 'components/Card/Card';
import { resetButton, withDecoratedScroll } from 'styles/common';

export const Content = styled.div<{ isBottomOnMobile: boolean; isSwipeable: boolean }>`
  ${withDecoratedScroll}
  max-height: calc(100vh - 36px);
  max-height: calc(100svh - 36px);
  max-width: calc(100vw - 16px);
  border-radius: 28px;
  box-shadow: ${(props) => props.theme.colors.modal.shadow};
  overflow: auto;

  @media (max-width: 600px) {
    ${(props) =>
      props.isBottomOnMobile &&
      css`
        width: 100%;
        max-width: none;
        border-radius: 28px 28px 0px 0px;
        box-shadow: ${props.theme.colors.modal.mobileShadow};
      `}

    ${(props) =>
      props.isSwipeable &&
      css`
        &.ReactModal__Content {
          position: relative;
          transition: top 200ms, opacity 200ms;
          top: 50%;
          opacity: 0;
        }

        &.ReactModal__Content--after-open {
          top: 0%;
          opacity: 1;
        }

        &.ReactModal__Content--before-close {
          top: 50%;
          opacity: 0;
        }
      `}
  }
`;

export const Overlay = styled.div<{ isBottomOnMobile?: boolean }>`
  position: fixed;
  z-index: 50;
  inset: -100px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${(props) => props.theme.colors.modal.overlay};

  &.ReactModal__Overlay {
    backdrop-filter: blur(0px);
    transition: backdrop-filter 200ms ease-in-out;
  }

  &.ReactModal__Overlay--after-open {
    backdrop-filter: blur(8px);
  }

  &.ReactModal__Overlay--before-close {
    backdrop-filter: blur(0px);
  }

  @media (max-width: 600px) {
    ${(props) =>
      props.isBottomOnMobile &&
      css`
        align-items: flex-end;
        inset: 0px;
      `}
  }
`;

export const Card = styled(CardComponent)<{
  isBottomOnMobile?: boolean;
  maxWidth?: number;
}>`
  width: fit-content;
  position: relative;
  overflow: hidden;

  ${(props) =>
    props.maxWidth &&
    css`
      width: 100%;
      max-width: ${props.maxWidth}px;
    `}

  @media (max-width: 600px) {
    padding: 16px;

    ${(props) =>
      props.isBottomOnMobile &&
      css`
        width: 100%;
        border-radius: 28px 28px 0px 0px;
        border-top: 1px solid ${(props) => props.theme.colors.border};
        padding: 24px 16px 16px;
      `}
  }
`;

export const CloseButton = styled.button`
  ${resetButton}
  display: flex;
  position: absolute;
  top: 16px;
  right: 16px;
  border-radius: 8px;
  background: transparent;
  transition: 0.2s;
  z-index: 10;

  svg {
    width: 32px;

    path {
      fill: ${(props) => props.theme.colors.text};
      transition: 0.2s;
    }
  }

  :hover {
    background: ${(props) => props.theme.colors.controlHovered};

    svg path {
      fill: ${(props) => props.theme.colors.textHovered};
    }
  }

  @media (max-width: 600px) {
    top: 12px;
    right: 12px;
  }
`;

export const SwipeableZone = styled.div`
  position: absolute;
  height: 42px;
  width: 100%;
  top: 0;
  left: 0;
  z-index: 51;
`;

export const SwipeableLine = styled.div`
  margin: -16px auto 30px;
  width: 82px;
  height: 4px;
  border-radius: 31px;
  background: ${(props) => props.theme.colors.modal.swipeableLine};
`;
