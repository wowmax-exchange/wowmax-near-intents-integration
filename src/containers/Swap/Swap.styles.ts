import styled, { css } from 'styled-components';

import WalletSVG from 'assets/icons/wallet.svg';
import { Button as ButtonComponent, Message as MessageComponent } from 'components';
import { resetButton, resetInputNumber } from 'styles/common';

export const Root = styled.div`
  width: 100%;
  margin: 40px 0px 30px;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 600px) {
    margin: 20px 0px;
  }
`;

export const GamingWrapper = styled.div`
  margin-bottom: 8px;
  width: 100%;
  display: flex;
  justify-content: center;
`;

export const Form = styled.div`
  width: 100%;
  max-width: 480px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  border-radius: 28px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => props.theme.colors.form.bg};
  box-shadow: ${(props) => props.theme.colors.form.shadow};
  backdrop-filter: blur(8px);

  @media (max-width: 1200px) {
    z-index: 1;
  }

  @media (max-width: 600px) {
    padding: 16px 8px;
  }
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 10px;
`;

export const HeaderButtons = styled.div`
  margin: -10px 0px;
  flex-grow: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;

export const Tabs = styled.div`
  margin: 0px 8px 0px 16px;
  display: flex;
  justify-content: space-evenly;

  @media (max-width: 600px) {
    margin: 0px 8px 0px 8px;
  }
`;

export const Tab = styled.button<{ isActive: boolean }>`
  ${resetButton}
  margin-right: 32px;
  padding: 2px 4px 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 22px;
  font-weight: normal;
  white-space: nowrap;
  position: relative;
  transition: 0.15s;

  &:last-child {
    margin-right: 0px;
  }

  &:after {
    content: '';
    display: block;
    height: 2px;
    width: 0%;
    position: absolute;
    bottom: 0px;
    background: ${(props) => props.theme.colors.accent2};
    transition: 0.3s;
  }

  &:hover {
    color: ${(props) => props.theme.colors.title};
  }

  ${(props) =>
    props.isActive &&
    css`
      cursor: default;

      &,
      &:hover,
      &:focus {
        color: ${(props) => props.theme.colors.accent2};
      }

      &:after {
        width: 100%;
      }
    `}

  @media (max-width: 600px) {
    margin-right: 24px;
    font-size: 20px;
  }
`;

export const TitleWrapper = styled.div`
  display: flex;
  margin-right: auto;
`;

export const Title = styled.h1`
  margin: 0;
  margin-left: 15px;
  margin-right: 24px;
  font-size: 24px;
  line-height: normal;
  white-space: nowrap;

  @media (max-width: 600px) {
    font-size: 22px;
  }
`;

export const FiatButton = styled.button`
  ${resetButton}
  margin-right: 20px;
  display: flex;
  align-items: center;
  font-size: 24px;
  white-space: nowrap;
  transition: 0.15s;

  &:hover:not(:disabled) {
    color: ${(props) => props.theme.colors.title};
  }

  &:disabled {
    pointer-events: all;
    cursor: default;
    opacity: 0.4;
  }

  @media (max-width: 600px) {
    font-size: 22px;
  }
`;

export const UpdateButtonWrapper = styled.div`
  margin-right: 6px;
`;

export const SettingsButton = styled.button`
  ${resetButton}
  padding: 5px;
  border-radius: 8px;
  background: transparent;
  transition: 0.15s;

  svg path {
    fill: ${(props) => props.theme.colors.text};
    transition: 0.15s;
  }

  .settings-button__warning {
    width: 16px;

    path {
      fill: ${(props) => props.theme.colors.yellow} !important;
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
`;

export const Block = styled.div`
  padding: 15px;
  border-radius: 16px;
  background: ${(props) => props.theme.colors.form.block};
  border: 1px solid ${(props) => props.theme.colors.form.blockBorder};
`;

export const BlockHeader = styled.div`
  margin-bottom: 8px;
  display: flex;
`;

export const BlockTitle = styled.div`
  margin-right: 15px;
  color: ${(props) => props.theme.colors.title};
`;

export const Balance = styled.div`
  margin-left: auto;
  display: flex;
`;

export const MaxButton = styled.button`
  ${resetButton}
  margin-left: 12px;
  position: relative;

  span {
    position: relative;
    background: ${(props) => props.theme.colors.form.max};
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    line-height: 100%;
    color: ${(props) => props.theme.colors.form.maxHovered};
    text-transform: uppercase;
    z-index: 1;
  }

  &:before {
    content: '';
    position: absolute;
    top: -4px;
    left: -6px;
    width: calc(100% + 12px);
    height: calc(100% + 4px);
    border-radius: 6px;
    background: transparent;
    transition: 0.15s;
  }

  :hover {
    span {
      background: ${(props) => props.theme.colors.form.maxHovered};
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    &:before {
      background: ${(props) => props.theme.colors.form.input};
    }
  }
`;

export const TokenSelectWrapper = styled.div`
  margin-right: 8px;
`;

export const TokenLine = styled.div`
  margin-bottom: 8px;
  display: flex;
  align-items: center;
`;

const input = css`
  width: 100%;
  max-width: 280px;
  height: 54px;
  padding-right: 10px;
  padding-left: 5px;
  margin-left: auto;
  border: none;
  outline: none;
  border-radius: 8px;
  outline: 1px solid transparent;
  outline-offset: -1px;
  background: ${(props) => props.theme.colors.form.input};
  font-size: 32px;
  text-align: right;
  line-height: 1.2;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    max-width: 212px;
    height: 46px;
    font-size: 24px;
  }
`;

export const TokenInput = styled.input<{ isWarning?: boolean }>`
  ${resetInputNumber}
  ${input}
  // Safari
  -webkit-text-fill-color: ${(props) => props.theme.colors.title};
  opacity: 1;

  padding-top: 6px;

  @media (max-width: 600px) {
    padding-top: 4px;
  }

  ::placeholder {
    color: ${(props) => props.theme.colors.text};
    -webkit-text-fill-color: ${(props) => props.theme.colors.text};
  }

  :focus {
    outline-color: ${(props) => props.theme.colors.input.focusedBorder};
  }

  ${(props) =>
    props.isWarning &&
    css`
      outline-color: ${(props) => props.theme.colors.red};

      :focus {
        outline-color: ${(props) => props.theme.colors.red};
      }
    `}
`;

export const TokenOutput = styled.div`
  ${input}
  overflow: hidden;
`;

export const TooltipContent = styled.div`
  display: flex;
  align-items: center;

  svg {
    margin: -4px 4px -4px -4px;
    transform: scale(0.7);
  }

  svg path {
    fill: ${(props) => props.theme.colors.green};
  }
`;

export const TokenSubLine = styled.div`
  height: 18px;
  display: flex;
`;

export const TokenAddress = styled.div`
  display: flex;
`;

export const TokenCopy = styled.div`
  button {
    margin: -4px;
    margin-left: 4px;
    padding: 4px;
  }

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

export const TokenLink = styled.a`
  font-family: 'Roboto';
  color: ${(props) => props.theme.colors.text};
  transition: 0.15s;

  :hover {
    color: ${(props) => props.theme.colors.textHovered};
  }

  ${(props) =>
    (props as any).as === 'div' &&
    css`
      pointer-events: none;
      cursor: default;
    `}
`;

export const TokenValueInDollars = styled.div`
  margin-left: auto;
`;

export const FlipTokensButton = styled.button`
  ${resetButton}
  width: 32px;
  height: 32px;
  margin: -12px auto;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;
  border-radius: 32px;
  background: ${(props) => props.theme.colors.button.gradient.bg};

  svg {
    width: 22px;
    height: 22px;

    path {
      fill: ${(props) => props.theme.colors.button.gradient.text};
    }
  }

  @media (min-width: 601px) {
    :hover {
      svg {
        transform: rotate(180deg);
      }
    }
  }
`;

export const WalletIcon = styled(WalletSVG)`
  margin-top: -2px;
  margin-right: 8px;

  path {
    stroke: white;
  }
`;

export const ButtonWrapper = styled.div`
  margin-top: 8px;
  display: flex;
  align-items: center;
`;

export const Button = styled(ButtonComponent).attrs({
  isFullWidth: true,
})``;

export const ApproveCheckbox = styled.div`
  margin-left: 16px;
`;

export const SwapDetailsWrapper = styled.div`
  margin-top: 8px;
`;

export const Message = styled(MessageComponent)`
  margin-top: 8px;
`;

export const ButtonInText = styled.button`
  ${resetButton};
  display: inline !important;
  text-decoration: underline;

  &:hover {
    background: transparent !important;
    opacity: 0.8;
  }
`;

export const Powered = styled.div`
  margin: 16px 0;
  display: flex;
  align-items: center;

  span {
    padding-top: 2px;
  }

  a {
    margin-left: 8px;
    display: flex;
    align-items: center;
    font-family: 'Roboto';
    color: #3b82f6;
    text-decoration: none;

    svg {
      margin-right: 4px;
      height: 20px;
    }

    &:hover {
      text-decoration: underline;
    }
  }

  @media (max-width: 601px) {
    margin: 12px 0;
  }
`;

export const SoneiumBanner = styled.a`
  margin-top: 24px;
  width: 100%;
  max-width: 260px;
  display: flex;
  justify-content: center;

  img {
    width: 100%;
    height: auto;
    border-radius: 16px;
    opacity: 0.9;
  }

  ${(props) =>
    props.theme.mode === 'dark' &&
    css`
      img {
        filter: invert(1);
      }
    `}
`;
