import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div`
  position: relative;
`;

export const Select = styled.button<{ isOpen: boolean }>`
  ${resetButton};
  height: 20px;
  width: 20px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: transparent;
  transition: 0.15s;

  svg {
    height: 16px;
    width: 16px;
    transition: stroke 0.15s;

    path {
      fill: ${(props) => props.theme.colors.text};
    }
  }

  &:hover {
    /* background: ${(props) => props.theme.colors.controlHovered}; */

    svg path {
      fill: ${(props) => props.theme.colors.title};
    }
  }

  ${(props) =>
    props.isOpen &&
    css`
      svg path {
        fill: ${(props) => props.theme.colors.title};
      }
    `}
`;

export const List = styled.div`
  width: 100%;
  border-radius: 8px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#172347')};
  overflow: hidden;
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
  height: 28px;
  width: 100%;
  padding: 4px 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: transparent;
  font-family: 'Roboto';
  font-size: 15px;
  color: ${(props) => props.theme.colors.button.grey.text};
  transition: 0.15s;
  cursor: pointer;

  span {
    padding-top: 2px;
    margin-right: 16px;
  }

  :hover {
    background: ${(props) => (props.theme.mode === 'light' ? '#ecf3ff' : '#2C417A')};
    color: ${(props) => props.theme.colors.title};

    ${SelectedIcon} {
      background: #b9cefc;
    }
  }

  :disabled {
    cursor: default;
    opacity: 0.8;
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
`;
