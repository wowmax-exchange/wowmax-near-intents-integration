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
  width: 100%;
  margin: -10px 0px;
  flex-grow: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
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
  margin-right: 16px;
  color: ${(props) => props.theme.colors.title};
`;

export const Chain = styled.div<{ disabled?: boolean }>`
  margin: -4px 15px -2px -2px;
  padding: 2px 8px 2px 2px;
  border-radius: 99px;
  display: flex;
  align-items: center;
  background: #ecf3ff;
  transition: 0.15s;
  background: ${(props) => props.theme.colors.chainSwitcher.chain};
  cursor: pointer;

  > :first-child {
    margin-right: 6px;
  }

  span {
    padding-top: 2px;
    color: ${(props) => props.theme.colors.title};
  }

  &:hover {
    background: ${(props) => (props.theme.mode === 'dark' ? 'rgba(44, 65, 122, 0.80)' : '#f6f7ff')};
  }

  ${(props) =>
    props.disabled &&
    css`
      pointer-events: none;
    `}

  @media (max-width: 600px) {
    span {
      padding-top: 1px;
    }
  }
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
  position: relative;
`;

export const Pin = styled.div`
  position: absolute;
  top: 15px;
  right: -15px;

  svg path {
    fill: ${(props) => props.theme.colors.tokenSelect.pinActive};
  }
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

export const Recipient = styled.div`
  margin-top: 8px;
  padding: 12px 15px 13px;
  border-radius: 16px;
  border: 1px solid ${(props) => props.theme.colors.form.blockBorder};
  background: ${(props) => props.theme.colors.form.block};

  @media (max-width: 600px) {
    padding-bottom: 6px;
    border-bottom-left-radius: 12px;
    border-bottom-right-radius: 12px;
  }
`;

export const RecipientHeader = styled.div`
  margin-bottom: 8px;
  display: flex;
  justify-content: space-between;
`;

export const RecipientText = styled.div`
  color: ${(props) => props.theme.colors.title};
`;

export const RecipientButton = styled.div`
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

export const RecipientInputWrapper = styled.div`
  position: relative;

  svg {
    position: absolute;
    top: 7px;
    left: 8px;

    path {
      stroke: ${(props) => props.theme.colors.text};
    }
  }

  @media (max-width: 600px) {
    margin: 0px -10px;
    width: calc(100% + 20px);

    svg {
      transform: scale(0.9);
      top: 5px;
      left: 6px;
    }
  }
`;

export const RecipientInput = styled.input<{ isWarning?: boolean }>`
  ${resetInputNumber}
  width: 100%;
  height: 36px;
  padding-top: 6px;
  padding-bottom: 4px;
  padding-left: 34px;
  border: none;
  outline: none;
  border-radius: 8px;
  outline: 1px solid transparent;
  outline-offset: -1px;
  background: ${(props) => (props.theme.mode === 'light' ? '#F6F7FF' : '#070424')};
  outline-color: ${(props) => props.theme.colors.borderLight};
  font-family: Roboto;
  font-size: 15.6px;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    height: 32px;
    padding-top: 5px;
    padding-left: 30px;
    font-size: 13px;
  }
  // Safari
  -webkit-text-fill-color: ${(props) => props.theme.colors.title};
  opacity: 1;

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

export const SwapDetailsWrapper = styled.div`
  margin-top: 8px;
`;

export const Message = styled(MessageComponent)`
  margin-top: 8px;

  a {
    display: inline;
    color: ${(props) => props.theme.colors.link};
    white-space: nowrap;
  }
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
