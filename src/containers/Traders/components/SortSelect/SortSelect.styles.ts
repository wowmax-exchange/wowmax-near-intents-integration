import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div`
  display: flex;
  gap: 6px;
  flex-shrink: 0;

  @media (max-width: 600px) {
    gap: 4px;
  }
`;

export const SortButton = styled.button<{ isActive: boolean }>`
  ${resetButton}
  position: relative;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${(props) => props.theme.colors.button.grey.bg};
  transition: all 0.15s;
  border: 2px solid transparent;

  ${(props) =>
    props.isActive &&
    css`
      background: ${props.theme.mode === 'light' ? '#c7d2fe' : '#312e81'};
      border-color: ${props.theme.mode === 'light' ? '#818cf8' : '#6366f1'};
    `}

  &:hover {
    background: ${(props) =>
      props.isActive
        ? props.theme.mode === 'light'
          ? '#a5b4fc'
          : '#3730a3'
        : props.theme.colors.button.grey.hovered};
  }

  @media (max-width: 600px) {
    width: 32px;
    height: 32px;
  }
`;

export const Emoji = styled.span`
  font-size: 18px;
  line-height: 1;

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

export const Label = styled.span`
  display: none;
`;

export const Arrow = styled.span`
  display: none;
`;

export const ButtonContent = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
`;
