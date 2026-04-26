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

export const Title = styled.div`
  ${cardTitle}
  margin-bottom: 16px;
`;

export const SectionsDivider = styled.div`
  flex-shrink: 0;
  margin: -24px 20px;
  height: calc(100% + 48px);
  width: 1px;
  background: ${(props) => props.theme.colors.border};

  @media (max-width: 600px) {
    margin: 24px -8px;
    width: calc(100% + 16px);
    height: 1px;
  }
`;

export const ChainsSection = styled.div`
  flex-shrink: 0;
  height: 100%;

  @media (max-width: 600px) {
    height: auto;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
`;

export const Chains = styled.div`
  display: flex;
  flex-direction: column;

  @media (max-width: 600px) {
    flex-direction: row;
    flex-wrap: wrap;
  }
`;

export const ChainsWrapper = styled.div`
  ${withDecoratedScroll}
  height: calc(100vh - 128px);
  height: calc(100svh - 128px);
  max-height: 760px;
  width: calc(100% + 24px);
  margin-right: -16px;
  padding-right: 16px;
  margin-left: -8px;
  overflow-y: auto;

  @media (max-width: 600px) {
    height: calc(100svh - 186px);
    max-height: unset;
    margin: 24px -8px 0px;
    width: calc(100% + 16px);
    padding: 0px 4px;
  }
`;

export const ChainLogo = styled.div`
  margin-right: 12px;

  @media (max-width: 600px) {
    margin-right: 8px;
  }
`;

export const ChainName = styled.div`
  margin-right: 16px;
  font-size: 18px;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    margin-right: 6px;
    font-size: 16px;
  }
`;

export const SelectedIcon = styled.div`
  flex-shrink: 0;
  margin-left: auto;
  width: 18px;
  height: 18px;
  background: transparent;
  mask-image: url('/images/icons/check.svg');
  mask-size: contain;
  transition: 0.15s;
`;

export const Chain = styled.div<{ isSelected: boolean }>`
  margin-bottom: 8px;
  padding: 6px 10px 6px 6px;
  border-radius: 99px;
  display: flex;
  align-items: center;
  transition: 0.2s;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    background: ${(props) =>
      props.theme.colors.tokenSelect[props.theme.mode === 'light' ? 'token' : 'tokenHovered']};
  }

  &:last-child {
    margin-bottom: 0;
  }

  ${(props) =>
    props.isSelected &&
    css`
      background: ${(props) =>
        props.theme.mode === 'light'
          ? props.theme.colors.tokenSelect.token
          : props.theme.colors.tokenSelect.tokenHovered};

      ${SelectedIcon} {
        background: ${(props) => props.theme.colors.chainSwitcher.chainActiveIcon} !important;
      }
    `}

  @media (max-width: 600px) {
    margin: 0px 4px 4px;
    width: calc(50% - 8px);
    padding: 6px 8px 6px 6px;
  }
`;

export const MobileSelectedChain = styled.div<{ isOpen: boolean }>`
  display: none;
  min-width: 240px;
  height: 36px;
  padding: 0px 8px 0px 4px;
  border-radius: 99px;
  align-items: center;
  background: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#0733a6')};
  border: 1px solid
    ${(props) => (props.theme.mode === 'light' ? props.theme.colors.border : 'transparent')};

  svg {
    flex-shrink: 0;
    margin-left: auto;
    height: 16px;

    path {
      stroke: ${(props) => props.theme.colors.text};
    }
  }

  ${(props) =>
    props.isOpen &&
    css`
      svg {
        transform: rotate(180deg);
      }
    `}

  ${ChainName} {
    width: 100%;
    display: flex;
    justify-content: center;
    font-size: 18px;
  }

  @media (max-width: 600px) {
    display: flex;
  }
`;

export const TokensSection = styled.div`
  width: 100%;
  height: 100%;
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

export const InputWrapper = styled.div<{ hideOnMobile: boolean }>`
  margin-bottom: 16px;
  width: 100%;
  position: relative;

  @media (max-width: 600px) {
    ${(props) =>
      props.hideOnMobile &&
      css`
        display: none;
      `}
  }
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

export const TokensWrapper = styled.div<{ fixedTokensNumber?: number }>`
  ${withDecoratedScroll};
  height: calc(100vh - 210px);
  height: calc(100svh - 210px);
  max-height: 680px;
  margin-right: -14px;
  padding-right: 10px;
  overflow-y: auto;

  @media (max-width: 600px) {
    height: calc(100vh - 300px);
    height: calc(100svh - 300px);
    max-height: 680px;
    margin-right: -6px;
    padding-right: 6px;
  }
`;

export const TokensDivider = styled.div`
  width: calc(100% + 44px);
  margin: 16px -24px 16px -20px;
  height: 1px;
  background: ${(props) => props.theme.colors.border};

  @media (max-width: 600px) {
    display: none;
  }
`;

export const Tokens = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
`;

export const TokenSelectedIcon = styled(SelectedIcon)`
  margin-left: 0;
  position: absolute;
  top: 10px;
  right: 10px;
`;

export const Token = styled.div<{ isSelected: boolean }>`
  margin-bottom: 8px;
  padding: 14px 40px 14px 14px;
  display: flex;
  align-items: center;
  border-radius: 16px;
  background: ${(props) => props.theme.colors.tokenSelect.token};
  outline: 1px solid transparent;
  outline-offset: -1px;
  cursor: pointer;
  transition: 0.2s;
  position: relative;

  &:last-child {
    margin-bottom: 0px;
  }

  span {
    margin: 0px 4px 0px 10px;
    padding-top: 5px;
    font-size: 20px;
  }

  &:hover {
    background: ${(props) => props.theme.colors.tokenSelect.tokenHovered};
  }

  ${(props) =>
    props.isSelected &&
    css`
      outline-color: ${(props) =>
        props.theme.mode === 'light'
          ? props.theme.colors.input.focusedBorder
          : props.theme.colors.accent3};

      ${SelectedIcon} {
        background: ${(props) => props.theme.colors.chainSwitcher.chainActiveIcon} !important;
      }
    `}

  @media (max-width: 600px) {
    margin-bottom: 6px;
    padding: 10px 40px 10px 10px;

    &:last-child {
      margin-bottom: 16px;
    }
  }
`;

export const TokenTexts = styled.div`
  margin: -2px 12px -1px;
  overflow: auto;
`;

export const TokenName = styled.div`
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

export const TokenAddress = styled.div`
  margin-top: 4px;
  font-family: Roboto;
  font-size: 14px;
  color: ${(props) => props.theme.colors.text};
  text-overflow: ellipsis;
  overflow: hidden;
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

export const Message = styled.div`
  font-size: 18px;
  text-align: center;
`;

export const ModalContent = styled.div<{ isChainsOpen: boolean }>`
  width: 100vw;
  max-width: 100%;
  height: calc(100vh - 86px);
  height: calc(100svh - 86px);
  min-height: 400px;
  max-height: 800px;
  position: relative;
  display: flex;

  @media (max-width: 600px) {
    margin-left: -8px;
    margin-right: -8px;
    max-width: calc(100% + 16px);
    flex-direction: column;

    ${(props) =>
      props.isChainsOpen
        ? css`
            ${SectionsDivider},
            ${TokensSection} {
              display: none;
            }
          `
        : css`
            ${ChainsWrapper} {
              display: none;
            }
          `}
  }
`;
