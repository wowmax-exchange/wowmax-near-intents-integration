import styled, { css, keyframes } from 'styled-components';

import { resetButton } from 'styles/common';

type StepNumber = 0 | 1 | 2 | 3 | 4;

export const Root = styled.div`
  width: 100%;
`;

const TAIL_WIDTH = 16;
const STEP_WIDTH = 60;

export const Stepper = styled.div<{ step: StepNumber }>`
  margin: 11px 0px 35px;
  width: 100%;
  height: 18px;
  padding: 0px 13px;
  display: flex;
  justify-content: space-between;
  border-radius: 99px;
  background: ${(props) => props.theme.colors.gaming.booster.stepper.bg};
  border: 3px solid ${(props) => props.theme.colors.gaming.booster.stepper.border};
  border-width: ${(props) => (props.theme.mode === 'dark' ? '0px' : '3px')};
  box-shadow: ${(props) => props.theme.colors.gaming.booster.stepper.shadow};
  position: relative;

  &:before {
    content: '';
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: ${(props) => 4 + (props.step - 1)}%;
    border-radius: 99px;
    background: ${(props) => props.theme.colors.gaming.gradient};
    width: ${({ step }) => {
      const leftTail = step === 0 ? 0 : TAIL_WIDTH + STEP_WIDTH / 2;
      // uncomment to return tail
      // const rightTail = step === 4 ? TAIL_WIDTH + STEP_WIDTH / 2 : 0;
      const rightTail = step === 4 ? STEP_WIDTH / 2 : 0;
      const tails = leftTail + rightTail;
      const filledIntervals = Math.max(0, step - 1);

      return `calc(${tails}px + (100% - ${
        (TAIL_WIDTH + STEP_WIDTH / 2) * 2
      }px) / 3 * ${filledIntervals})`;
    }};
  }
`;

export const Step = styled.div<{ currentStep: StepNumber; activeStep: StepNumber }>`
  margin-top: ${(props) => (props.theme.mode === 'dark' ? '-10px' : '-13px')};
  width: ${STEP_WIDTH}px;
  height: 38px;
  padding-top: 2px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 99px;
  border: 3px solid ${(props) => props.theme.colors.gaming.booster.stepper.border};
  border-width: ${(props) => (props.theme.mode === 'dark' ? '0px' : '3px')};
  background: ${({ currentStep, activeStep, theme }) =>
    currentStep < activeStep
      ? theme.colors.gaming.booster.step.active
      : currentStep === activeStep
      ? theme.colors.gaming.gradient
      : theme.colors.gaming.booster.step.bg};
  color: ${({ currentStep, activeStep }) => (currentStep <= activeStep ? 'white' : 'inherit')};
  box-shadow: ${(props) => props.theme.colors.gaming.booster.step.shadow};
  transform: ${(props) => (props.currentStep === props.activeStep ? 'scale(1.2)' : 'none')};
  font-size: 16px;
  z-index: 1;
`;

export const Toggles = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
`;

export const Toggle = styled.button<{ isActive: boolean }>`
  ${resetButton};
  margin-bottom: 16px;
  width: calc(50% - 4px);
  height: 36px;
  padding-top: 2px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 99px;
  outline: 1px solid ${(props) => props.theme.colors.gaming.booster.tab.border};
  font-size: 16px;
  transition: 0.2s;

  &:hover {
    color: ${(props) => props.theme.colors.title};
  }

  ${(props) =>
    props.isActive &&
    css`
      background: ${(props) => props.theme.colors.gaming.gradient};
      outline-color: transparent;
      color: #fff !important;
      pointer-events: none;
    `}
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;

  tr:nth-child(2n - 1) {
    background: ${(props) => props.theme.colors.gaming.table.row};
  }

  td {
    padding: 8px 4px;
  }

  td:nth-child(1) {
    border-top-left-radius: 16px;
    border-bottom-left-radius: 16px;
    padding-left: 16px;
    padding-right: 8px;

    span {
      font-size: 16px;
    }

    a {
      text-decoration: none;
      color: #6066f3;

      &:hover {
        text-decoration: underline;
      }
    }

    > * {
      width: 100%;
    }
  }

  td:nth-child(2) {
    text-align: right;

    img {
      margin-left: 8px;
    }

    span {
      padding-top: 1px;
      font-family: 'Roboto';
      font-size: 16px;
      font-weight: bold;
      color: ${(props) => props.theme.colors.title};
    }
  }

  td:nth-child(3) {
    border-bottom-right-radius: 16px;
    border-top-right-radius: 16px;
    padding-right: 8px;
    padding-left: 8px;
    text-align: right;

    a,
    button {
      ${resetButton}
      display: inline-block;
      height: 32px;
      padding: 8px 16px 6px;
      border-radius: 99px;
      background: ${(props) => props.theme.colors.gaming.table.button};
      color: ${(props) => props.theme.colors.text};
      text-decoration: none;
      transition: 0.2s;

      &[data-text='Invite'] {
        background: ${(props) => props.theme.colors.button.gradient.bg};
        color: #fff;
      }

      &:hover {
        color: ${(props) => props.theme.colors.title};
        background: ${(props) => props.theme.colors.gaming.table.buttonHovered};

        &[data-text='Invite'] {
          background: ${(props) => props.theme.colors.button.gradient.hovered};
          color: #fff;
        }
      }
    }
  }

  @media (max-width: 600px) {
    td:nth-child(1) {
      padding-left: 8px;
    }

    td:nth-child(3) {
      max-width: none;
    }
  }
`;

export const Cell = styled.div`
  min-height: 32px;
  display: inline-flex;
  align-items: center;
`;

export const Progress = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;

  span {
    margin-bottom: 4px;
  }
`;

const increase = keyframes`
  0% {
    width: 0%;
  }

  100% {
    width: 100%;
  }
`;

export const ProgressBar = styled.div<{ percent: number }>`
  width: 100%;
  height: 4px;
  border-radius: 99px;
  background: ${(props) => props.theme.colors.gaming.table.progress};

  div {
    width: ${(props) => props.percent}%;
    height: 100%;

    &:before {
      content: '';
      display: block;
      height: 100%;
      border-radius: 99px;
      background: ${(props) => props.theme.colors.gaming.gradient};
      animation-name: ${increase};
      animation-duration: 1500ms;
      animation-fill-mode: forwards;
    }
  }
`;
