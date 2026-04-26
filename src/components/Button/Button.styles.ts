import styled, { css, FlattenSimpleInterpolation, keyframes } from 'styled-components';

import { Color, Size, Variant } from './Button';

const SIZE_STYLES: Record<Size, FlattenSimpleInterpolation> = {
  small: css`
    padding: 5px 16px 4px;
    min-height: 36px;

    @media (max-width: 600px) {
      min-height: 34px;
    }
  `,
  medium: css`
    padding: 8px 24px 6px;
    min-height: 50px;
    font-size: 18px;

    @media (max-width: 600px) {
      min-height: 46px;
    }
  `,
};

export const Root = styled.button<{
  color: Color;
  size: Size;
  variant: Variant;
  isFullWidth: boolean;
  isLoading: boolean;
}>`
  display: flex;
  justify-content: center;
  align-items: center;
  border: none;
  border-radius: 99px;
  transition: 0.2s;
  background: ${(props) => props.theme.colors.button[props.color].bg};
  color: ${(props) => props.theme.colors.button[props.color].text};
  ${(props) => SIZE_STYLES[props.size]};
  ${(props) =>
    props.isFullWidth &&
    css`
      width: 100%;
    `};

  :hover {
    background: ${(props) => props.theme.colors.button[props.color].hovered};
    color: ${(props) => props.theme.colors.button[props.color].hoveredText};
  }

  :disabled {
    pointer-events: none;
    background: ${(props) => props.theme.colors.button[props.color].disabled};
    color: ${(props) => props.theme.colors.button[props.color].disabledText};
  }

  ${(props) =>
    props.variant === 'outlined' &&
    css`
      background: ${props.theme.mode === 'light' ? 'transparent' : 'rgb(3 21 70 / 80%)'};
      outline: 2px solid ${props.theme.colors.accent};
      outline-offset: -2px;
      color: ${props.theme.mode === 'light' ? props.theme.colors.accent : props.theme.colors.text2};

      &:hover {
        background: ${props.theme.mode === 'light' ? '#fff' : '#070424'};
        color: ${props.theme.mode === 'light' ? props.theme.colors.accent : '#fff'};
      }

      &:disabled {
        outline-color: ${props.theme.colors.button[props.color].disabled};
        background: ${props.theme.mode === 'light' ? 'transparent' : 'rgb(3 21 70 / 80%)'};
        opacity: 0.8;
      }
    `};
`;

const loader = keyframes`
  0% {
    transform: scale(0);
    opacity: 0;
  }

  50% {
    opacity: 1;
  }

  100% {
    transform: scale(1);
    opacity: 0;
  }
`;

export const Loader = styled.div`
  flex-shrink: 0;
  margin-left: 8px;
  width: 30px;
  height: 30px;
  color: inherit;

  border: 0 solid transparent;
  border-radius: 50%;
  position: relative;
  box-sizing: border-box;

  &:before,
  &:after {
    content: '';
    border: 0.2em solid currentcolor;
    border-radius: 50%;
    width: inherit;
    height: inherit;
    position: absolute;
    top: 0;
    left: 0;
    animation: ${loader} 1.2s linear infinite;
    opacity: 0;
    box-sizing: border-box;
  }
  &:before {
    animation-delay: 1s;
  }
  &:after {
    animation-delay: 0.5s;
  }
`;
