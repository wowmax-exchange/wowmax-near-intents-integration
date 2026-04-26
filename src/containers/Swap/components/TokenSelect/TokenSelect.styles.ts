import styled, { css } from 'styled-components';

import { cardTitle, resetButton, withDecoratedScroll } from 'styles/common';

export const Root = styled.div`
  width: 100%;
`;

export const SelectSymbol = styled.span`
  margin-left: 8px;
  padding-top: 2px;
  font-family: 'Roboto';
  font-size: 24px;
  color: ${(props) => props.theme.colors.title};
  max-width: 150px;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;

  @media (max-width: 600px) {
    font-size: 20px;
  }
`;

export const SelectEmptyText = styled.span`
  font-family: 'Roboto';
  font-size: 16px;
  color: ${(props) => props.theme.colors.text};
`;

export const Select = styled.button<{ isEmpty: boolean }>`
  ${resetButton}
  height: 32px;
  padding: 0px 8px 0px 4px;
  margin: 0 -4px;
  display: flex;
  align-items: center;
  border-radius: 99px;
  background: transparent;
  cursor: pointer;
  transition: 0.15s;

  svg {
    margin-left: 6px;
    height: 16px;
    width: 16px;
  }

  svg path {
    stroke: ${(props) => props.theme.colors.text};
  }

  ${(props) =>
    props.isEmpty &&
    css`
      padding: 0px 8px 0px 12px;
      margin: 0;
      background: ${(props) => props.theme.colors.tokenSelect.empty};
      white-space: nowrap;
    `}

  @media (min-width: 601px) {
    :hover,
    :focus {
      background: ${(props) => props.theme.colors.tokenSelect.hovered};

      svg path {
        stroke: ${(props) => props.theme.colors.textHovered};
      }

      span {
        color: ${(props) => props.theme.colors.textHovered};
      }

      ${(props) =>
        props.isEmpty &&
        css`
          background: ${(props) => props.theme.colors.tokenSelect.emptyHovered};

          svg path {
            stroke: ${(props) => props.theme.colors.tokenSelect.emptyHoveredText};
          }

          span {
            color: ${(props) => props.theme.colors.tokenSelect.emptyHoveredText};
          }
        `}
    }
  }
`;

export const ModalContent = styled.div`
  width: 100vw;
  max-width: 100%;
  min-height: 400px;
  margin-bottom: -24px;
  position: relative;

  @media (max-width: 600px) {
    margin-left: -8px;
    margin-right: -8px;
    max-width: calc(100% + 16px);
  }
`;

export const Title = styled.div`
  ${cardTitle}
  margin-bottom: 16px;
`;

export const SettingsButton = styled.button<{ isModalSwipeable: boolean }>`
  ${resetButton}
  position: absolute;
  right: 54px;
  top: 16px;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: transparent;
  transition: 0.15s;
  z-index: 10;

  svg {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);

    path {
      fill: ${(props) => props.theme.colors.text};
      transition: 0.15s;
    }
  }

  :hover {
    background: ${(props) => props.theme.colors.controlHovered};
    transition: 0.15s;

    svg path {
      fill: ${(props) => props.theme.colors.textHovered};
      transition: 0.15s;
    }
  }

  @media (max-width: 600px) {
    ${(props) =>
      props.isModalSwipeable
        ? css`
            right: 8px;
            top: 38px;
          `
        : css`
            right: 50px;
            top: 16px;
          `}
  }
`;

export const InputSearchIcon = styled.div`
  position: absolute;
  top: 12px;
  left: 16px;

  svg {
    height: 24px;
    width: 24px;

    path {
      fill: ${(props) => props.theme.colors.text};
    }
  }
`;

export const InputClearButton = styled.button`
  ${resetButton}
  position: absolute;
  top: 12px;
  right: 16px;
  border-radius: 8px;
  background: transparent;
  transition: 0.15s;

  svg path {
    fill: ${(props) => props.theme.colors.text};
  }

  :hover {
    background: ${(props) => props.theme.colors.input.resetHovered};
    transition: 0.15s;
  }
`;

export const InputWrapper = styled.div`
  margin-bottom: 16px;
  width: 100%;
  position: relative;
`;

export const Input = styled.input`
  width: 100%;
  height: 48px;
  border: none;
  padding: 12px;
  padding-left: 50px;
  border-radius: 8px;
  background: ${(props) => props.theme.colors.input.bg};
  outline: 1px solid transparent;
  outline-offset: -1px;
  font-family: 'Roboto';
  font-size: 16px;
  color: ${(props) => props.theme.colors.title};
  // Safari
  -webkit-text-fill-color: ${(props) => props.theme.colors.title};
  opacity: 1;

  ::placeholder {
    font-family: 'Adam', 'Roboto', sans-serif;
    color: ${(props) => props.theme.colors.text};
    -webkit-text-fill-color: ${(props) => props.theme.colors.text};
  }

  :not(:placeholder-shown) {
    padding-right: 50px;
  }

  :focus {
    outline-color: ${(props) => props.theme.colors.input.focusedBorder};
  }
`;

export const FixedTokens = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin-bottom: -6px;
`;

export const FixedTokenRemove = styled.button`
  ${resetButton}
  opacity: 0;
  position: absolute;
  top: -5px;
  right: -5px;
  width: 20px;
  height: 20px;
  border-radius: 99px;
  background: ${(props) => props.theme.colors.tokenSelect.fixedTokenRemove};
  border: 2px solid ${(props) => props.theme.colors.tokenSelect.fixedTokenRemoveBorder};
  justify-content: center;
  align-items: center;
  transition: 0.15s;

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;

    path {
      fill: ${(props) => props.theme.colors.title};
    }
  }

  &:hover {
    background: ${(props) => props.theme.colors.tokenSelect.fixedTokenRemoveHovered};
  }

  @media (max-width: 600px) {
    display: none;
  }
`;

export const FixedToken = styled.div`
  ${resetButton}
  margin-right: 4px;
  margin-bottom: 6px;
  height: 36px;
  padding: 0px 14px 0px 6px;
  display: flex;
  align-items: center;
  border-radius: 99px;
  background: ${(props) => props.theme.colors.tokenSelect.fixedToken};
  outline: 1px solid ${(props) => props.theme.colors.tokenSelect.fixedTokenBorder};
  outline-offset: -1px;
  position: relative;
  transition: 0.15s;

  span {
    margin-left: 8px;
    padding-top: 1px;
    font-size: 16px;
    font-family: 'Roboto';
    color: ${(props) => props.theme.colors.title};
    max-width: 120px;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  :hover {
    background: ${(props) => props.theme.colors.tokenSelect.fixedTokenHovered};
    transition: 0.15s;

    ${FixedTokenRemove} {
      opacity: 1;
    }
  }
`;

const FIXED_TOKENS_LINE_HEIGHT = 42;
const FIXED_TOKENS_IN_LINE = 3;

export const TokensWrapper = styled.div<{ fixedTokensNumber?: number }>`
  ${withDecoratedScroll};
  max-height: 400px;
  margin-right: -14px;
  padding-right: 10px;
  overflow-y: auto;

  @media (max-width: 600px) {
    margin: 0;
    max-height: none;
    ${(props) => {
      const fixedTokensHeight =
        Math.ceil((props.fixedTokensNumber || 0) / FIXED_TOKENS_IN_LINE) * FIXED_TOKENS_LINE_HEIGHT;
      return css`
        /* Safari height problem */
        height: calc(100vh - 206px - ${fixedTokensHeight}px);
        height: calc(100svh - 206px - ${fixedTokensHeight}px);
      `;
    }};
    margin-right: -10px;
    padding-right: 10px;
  }
`;

export const Tokens = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
`;

export const Token = styled.div<{ isDisabled?: boolean }>`
  margin-bottom: 8px;
  padding: 14px 16px 14px 14px;
  display: flex;
  align-items: center;
  border-radius: 16px;
  background: ${(props) => props.theme.colors.tokenSelect.token};
  cursor: pointer;
  transition: 0.2s;

  &:last-child {
    margin-bottom: 24px;
  }

  span {
    margin: 0px 4px 0px 10px;
    padding-top: 5px;
    font-size: 20px;
  }

  :hover {
    ${(props) =>
      !props.isDisabled &&
      css`
        background: ${(props) => props.theme.colors.tokenSelect.tokenHovered};
      `}

    transition: 0.2s;
  }

  ${(props) =>
    props.isDisabled &&
    css`
      opacity: 0.5;
      cursor: default;

      span {
        color: ${(props) => props.theme.colors.text};
      }
    `}

  @media (max-width: 600px) {
    margin-bottom: 6px;
    padding: 10px 14px 10px 10px;
  }
`;

export const TokenTexts = styled.div`
  margin: -2px 12px -1px;
  overflow: auto;
`;

export const TokenName = styled.div`
  margin-bottom: 4px;
  padding-top: 2px;
  font-size: 18px;
  font-family: 'Roboto';
  color: ${(props) => props.theme.colors.title};
  text-overflow: ellipsis;
  overflow: hidden;

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

export const TokenAmount = styled.div`
  font-size: 14px;
  text-overflow: ellipsis;
  overflow: hidden;

  a {
    color: ${(props) => props.theme.colors.text};
    transition: 0.15s;

    &:hover {
      color: ${(props) => props.theme.colors.title};
    }
  }
`;

export const TokenDollars = styled.div`
  margin-left: auto;
  padding-top: 2px;
  padding-left: 20px;
  font-size: 18px;
  color: ${(props) => props.theme.colors.title};
  text-align: right;

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

export const FixButton = styled.button<{ isActive: boolean }>`
  ${resetButton}
  margin-left: 10px;
  margin-right: -7px;
  padding: 7px;
  border-radius: 99px;
  transition: 0.15s;

  svg path {
    fill: ${(props) => props.theme.colors.tokenSelect.pin};
    transition: 0.15s;
  }

  ${(props) =>
    props.isActive &&
    css`
      svg path {
        fill: ${(props) => props.theme.colors.tokenSelect.pinActive};
      }
    `}

  @media (min-width: 601px) {
    :hover {
      background: ${(props) => props.theme.colors.input.resetHovered};

      svg path {
        fill: ${(props) => props.theme.colors.tokenSelect.pinActive};
      }

      ${(props) =>
        props.isActive &&
        css`
          svg path {
            fill: ${(props) => props.theme.colors.tokenSelect.pin};
          }
        `}
    }
  }
`;

export const RemoveButton = styled.button`
  ${resetButton}
  margin-left: auto;
  margin-right: -7px;
  padding: 7px;
  border-radius: 99px;
  transition: 0.15s;

  svg {
    width: 24px;
    height: auto;
    transition: 0.15s;

    path {
      fill: ${(props) => props.theme.colors.tokenSelect.pinActive};
    }
  }

  @media (min-width: 601px) {
    :hover {
      background: ${(props) => props.theme.colors.input.resetHovered};
    }
  }
`;

export const Message = styled.div`
  font-size: 18px;
  text-align: center;
`;
