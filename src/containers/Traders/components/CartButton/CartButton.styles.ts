import styled, { css, keyframes } from 'styled-components';

const pulse = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
`;

const slideIn = keyframes`
  from {
    transform: translateY(100px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

export const Root = styled.div<{ isVisible: boolean }>`
  position: fixed;
  bottom: 80px;
  right: 20px;
  z-index: 100;
  display: ${(props) => (props.isVisible ? 'block' : 'none')};
  animation: ${slideIn} 0.3s ease-out;

  @media (min-width: 1001px) {
    bottom: 30px;
    right: 30px;
  }

  @media (max-width: 600px) {
    bottom: 75px;
    right: 12px;
  }
`;

export const Button = styled.button<{ hasItems: boolean }>`
  position: relative;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: none;
  background: linear-gradient(135deg, #1657ff 0%, #054bff 100%);
  box-shadow: 0 4px 20px rgba(22, 87, 255, 0.4);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 6px 25px rgba(22, 87, 255, 0.5);
  }

  &:active {
    transform: scale(0.95);
  }

  ${(props) =>
    props.hasItems &&
    css`
      animation: ${pulse} 0.5s ease-out;
    `}

  svg {
    width: 24px;
    height: 24px;
    fill: #fff;
  }

  @media (max-width: 600px) {
    width: 52px;
    height: 52px;
  }
`;

export const Badge = styled.div`
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 11px;
  background: #ff4757;
  color: #fff;
  font-family: 'Roboto', sans-serif;
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(255, 71, 87, 0.4);
`;

export const Tooltip = styled.div`
  position: absolute;
  bottom: calc(100% + 8px);
  right: 0;
  padding: 8px 12px;
  border-radius: 8px;
  background: ${(props) => (props.theme.mode === 'light' ? '#333' : '#fff')};
  color: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#333')};
  font-family: 'Roboto', sans-serif;
  font-size: 12px;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transition: all 0.2s ease;
  pointer-events: none;

  ${Button}:hover + & {
    opacity: 1;
    visibility: visible;
  }

  &::after {
    content: '';
    position: absolute;
    top: 100%;
    right: 20px;
    border: 6px solid transparent;
    border-top-color: ${(props) => (props.theme.mode === 'light' ? '#333' : '#fff')};
  }
`;
