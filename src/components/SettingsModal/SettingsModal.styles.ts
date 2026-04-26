import styled, { css } from 'styled-components';

import { cardTitle, resetInputNumber } from 'styles/common';

export const ModalContent = styled.div`
  width: 100vw;
  max-width: 100%;
`;

export const Title = styled.div`
  ${cardTitle}
`;

export const Blocks = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Block = styled.div`
  margin: 16px 0px;

  :first-child {
    margin-top: 0;
  }

  :last-child {
    margin-bottom: 0;
  }
`;

export const BlockTitle = styled.div`
  margin-bottom: 16px;
  font-size: 18px;
  color: ${(props) => props.theme.colors.title};
`;

export const SlippageControls = styled.div`
  display: flex;
  align-items: center;
`;

export const SlippageLabel = styled.label`
  margin-right: 4px;
`;

export const SlippageValue = styled.div`
  padding: 8px 16px 6px;
  display: flex;
  align-items: center;
  border-radius: 99px;
  background: ${(props) => props.theme.colors.settings.radio};
  font-size: 18px;
  line-height: normal;
  color: ${(props) => props.theme.colors.text};
  cursor: pointer;
  transition: 0.15s;

  &:hover {
    background: ${(props) => props.theme.colors.settings.radioHovered};
    transition: 0.15s;
  }
`;

export const SlippageRadio = styled.input`
  position: absolute;
  opacity: 0;
  z-index: -1;

  &:checked ~ ${SlippageValue} {
    background: ${(props) => props.theme.colors.settings.radioChecked};
    color: ${(props) => props.theme.colors.settings.radioCheckedText};
  }
`;

export const SlippageInput = styled.input<{ isWarning: boolean }>`
  ${resetInputNumber}
  width: 100%;
  margin-left: 8px;
  border: none;
  padding: 8px 16px 6px;
  border-radius: 8px;
  background: ${(props) => props.theme.colors.settings.inputBg};
  outline: 1px solid ${(props) => props.theme.colors.settings.inputBorder};
  outline-offset: -1px;
  font-size: 18px;
  line-height: normal;
  color: ${(props) => props.theme.colors.title};
  text-align: right;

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

  @media(max-width: 380px) {
    margin-left: 0;
  }
`;

export const SlippagePercent = styled.div`
  margin-left: 4px;
  font-size: 18px;
  color: ${(props) => props.theme.colors.title};
`;

export const SlippageWarning = styled.div`
  margin-top: 16px;
  display: flex;
  align-items: center;
  color: ${(props) => props.theme.colors.red};

  svg {
    margin-right: 8px;
    flex-shrink: 0;
  }

  svg path {
    fill: ${(props) => props.theme.colors.red};
  }
`;

export const UsePMM = styled.div`
  display: flex;
  align-items: flex-start;
`;

export const UsePMMIcon = styled.div`
  margin-right: 4px;
  margin-left: -2px;

  svg {
    fill: ${(props) => props.theme.colors.yellow};
  }
`;

export const UsePMMTexts = styled.div`
  margin-right: 6px;
`;

export const UsePMMTitle = styled.div`
  margin-bottom: 6px;
  font-size: 16px;
  color: ${(props) => props.theme.colors.title};
`;

export const UsePMMText = styled.div`
  font-size: 12px;
`;

export const UsePMMLabel = styled.label`
  cursor: pointer;
`;

export const UsePMMButtonRound = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 99px;
  position: relative;
  left: 0px;
  transition: 0.3s;

  :after {
    content: '';
    width: 100%;
    height: 100%;
    position: absolute;
    border-radius: 99px;
    background: rgba(146, 165, 224, 0.8);
    transition: 0.3s;
  }
`;

export const UsePMMButton = styled.div`
  width: 52px;
  height: 28px;
  padding: 2px;
  border-radius: 99px;
  background: ${(props) => props.theme.colors.settings.radio};
  transition: 0.3s;

  :hover {
    background: ${(props) => props.theme.colors.settings.radioHovered};

    ${UsePMMButtonRound} {
      :before {
        width: calc(100% + 12px);
        height: calc(100% + 12px);
      }
    }
  }
`;

export const UsePMMInput = styled.input`
  position: absolute;
  opacity: 0;
  z-index: -1;

  &:checked ~ ${UsePMMButton} {
    background: ${(props) => props.theme.colors.green};

    ${UsePMMButtonRound} {
      left: calc(100% - 24px);

      :after {
        background: #fff;
      }
    }
  }
`;
