import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div`
  position: relative;
`;

export const Select = styled.button<{ isOpen: boolean }>`
  ${resetButton};
  height: 36px;
  padding: 4px 8px 4px 12px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: ${(props) => props.theme.colors.button.grey.bg};
  transition: 0.15s;

  span {
    color: ${(props) => props.theme.colors.button.grey.text};
    font-family: 'Roboto';
    font-size: 16px;
    text-transform: uppercase;
    white-space: nowrap;
  }

  svg {
    margin-left: 8px;
    height: 16px;
    width: 16px;
    transition: stroke 0.15s;

    path {
      stroke: ${(props) => props.theme.colors.button.grey.text};
    }
  }

  &:hover {
    background: ${(props) => props.theme.colors.button.grey.hovered};

    span {
      color: ${(props) => props.theme.colors.button.grey.hoveredText};
    }

    svg path {
      stroke: ${(props) => props.theme.colors.button.grey.hoveredText};
    }
  }

  ${(props) =>
    props.isOpen &&
    css`
      svg {
        transform: rotate(180deg);
      }
    `}

  @media (max-width: 600px) {
    height: 32px;

    span {
      font-size: 14px;
    }
  }
`;

export const List = styled.div`
  width: 100px;
  border-radius: 8px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#172347')};
  overflow: hidden;

  @media (max-width: 600px) {
    width: 84px;
  }
`;

export const SelectedIcon = styled.div`
  flex-shrink: 0;
  margin-left: auto;
  width: 16px;
  height: 16px;
  background: transparent;
  mask-image: url('/images/icons/check.svg');
  mask-size: contain;
  transition: 0.15s;
`;

export const Item = styled.button<{ isSelected?: boolean }>`
  ${resetButton};
  height: 36px;
  width: 100%;
  padding: 4px 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: transparent;
  font-family: 'Roboto';
  font-size: 16px;
  transition: 0.15s;
  color: ${(props) => props.theme.colors.button.grey.text};
  text-transform: uppercase;
  cursor: pointer;

  :hover {
    background: ${(props) => (props.theme.mode === 'light' ? '#ecf3ff' : '#2C417A')};
    color: ${(props) => props.theme.colors.title};

    ${SelectedIcon} {
      background: #b9cefc;
    }
  }

  :disabled {
    cursor: default;
    opacity: 0.5;
  }

  ${(props) =>
    props.isSelected &&
    css`
      background: ${(props) => (props.theme.mode === 'light' ? '#ecf3ff' : '#2C417A')};
      color: ${(props) => props.theme.colors.title};

      ${SelectedIcon} {
        background: ${(props) => props.theme.colors.chainSwitcher.chainActiveIcon} !important;
      }
    `}

  @media (max-width: 600px) {
    font-size: 14px;
  }
`;
