import styled, { css } from 'styled-components';

import { resetButton, withDecoratedScroll } from 'styles/common';

export const Root = styled.div`
  width: 100%;
  padding: 12px 13px;
  border-radius: 8px;
  background: #e7eefc;
`;

export const Main = styled.div`
  display: flex;
  align-items: center;
`;

export const ExpandButton = styled.button<{ isOpen: boolean }>`
  ${resetButton}
  margin: -4px;
  margin-left: 6px;
  padding: 4px;

  svg {
    width: 16px;
    height: 16px;
    transition: stroke 0.15s;

    path {
      stroke: ${(props) => props.theme.colors.text};
    }
  }

  &:hover {
    svg path {
      stroke: ${(props) => props.theme.colors.title};
    }
  }

  ${(props) =>
    props.isOpen &&
    css`
      svg {
        transform: rotate(180deg);
      }
    `}
`;

export const Expandable = styled.div<{ isOpen: boolean }>`
  display: none;

  ${(props) =>
    props.isOpen &&
    css`
      display: block;
    `}
`;

export const Caption = styled.div`
  margin: 0px 10px;
  padding-top: 2px;
  font-family: 'Roboto';
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    margin-left: 4px;
  }
`;

export const SelectedAmount = styled.div<{ isZero: boolean }>`
  margin-left: auto;
  padding-top: 2px;
  font-family: 'Roboto';
  font-weight: bold;
  color: ${(props) => props.theme.colors.title};

  ${(props) =>
    props.isZero &&
    css`
      font-weight: normal;
      color: ${(props) => props.theme.colors.text};
    `}
`;

export const Divider = styled.div`
  margin: 16px 0px;
  width: 100%;
  height: 1px;
  background: #d8e5ff;

  @media (max-width: 600px) {
    display: none;
  }
`;

export const SearchInputWrapper = styled.div`
  margin-bottom: 16px;

  @media (max-width: 600px) {
    margin: 16px 0px 12px;
  }
`;

export const TokensWrapper = styled.div``;

export const TokensList = styled.div`
  ${withDecoratedScroll}
  max-height: 152px;
  overflow: auto;

  @media (max-width: 600px) {
    max-height: 120px;
  }
`;

export const Token = styled.div`
  margin-bottom: 8px;
  display: flex;
  align-items: center;

  input:checked ~ span {
    font-weight: bold;
  }

  &:last-child {
    margin-bottom: 0;
  }
`;

export const Symbol = styled.div<{ isSelected: boolean }>`
  margin: 0px 8px 0px 10px;
  padding-top: 2px;
  color: ${(props) => props.theme.colors.title};

  ${(props) =>
    props.isSelected &&
    css`
      font-weight: bold;
    `}
`;

export const CopyButton = styled.button`
  ${resetButton}
  margin: -4px;
  margin-left: 4px;
  padding: 4px;

  svg path {
    fill: ${(props) => props.theme.colors.text};
    transition: 0.15s;
  }

  &:hover {
    svg path {
      fill: ${(props) => props.theme.colors.title};
    }
  }
`;
