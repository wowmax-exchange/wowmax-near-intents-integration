import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div`
  width: 100%;
  max-width: 480px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Tabs = styled.div`
  width: 100%;
  padding: 8px;
  display: flex;
  border-radius: 28px;
  background: ${(props) => props.theme.colors.gaming.tabs.bg};
  backdrop-filter: blur(8px);
`;

const TabButton = styled.button<{ isActive: boolean }>`
  ${resetButton}
  height: 36px;
  border-radius: 99px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${(props) => props.theme.colors.gaming.tabs.tab};
  font-size: 16px;
  transition: 0.2s;

  &:hover {
    background: ${(props) => props.theme.colors.gaming.tabs.tabHovered};
    color: ${(props) => props.theme.colors.title};
  }

  ${(props) =>
    props.isActive &&
    css`
      background: ${(props) => props.theme.colors.gaming.gradient};
      color: white !important;

      &:hover {
        background: ${(props) => props.theme.colors.gaming.gradient};
      }
    `}
`;

export const LevelButton = styled(TabButton)`
  flex-shrink: 0;
  padding: 8px 16px;
  color: ${(props) => props.theme.colors.text};

  span {
    padding-top: 2px;
  }
`;

export const PointsButton = styled(TabButton)`
  width: 100%;
  padding: 6px 16px 6px 8px;
  margin: 0px 8px;
  color: ${(props) => props.theme.colors.title};

  span {
    display: block;
    width: 100%;
    padding-top: 2px;
    text-align: center;
  }
`;

export const BoosterButton = styled(TabButton)<{ activeStep: number }>`
  flex-shrink: 0;
  padding: 8px 14px;
  display: flex;
  justify-content: center;

  span {
    margin: 0 2px;
    height: 100%;
    width: 10px;
    background: ${(props) => props.theme.colors.gaming.tabs.boosterStep};
    border-radius: 13px;
  }

  span:nth-child(-n + ${(props) => props.activeStep}) {
    background: ${(props) => props.theme.colors.gaming.gradientVertical};
  }

  ${(props) =>
    props.isActive &&
    css`
      span {
        background: ${(props) => props.theme.colors.gaming.tabs.boosterActiveStep};
      }

      span:nth-child(-n + ${props.activeStep}) {
        background: ${(props) => props.theme.colors.gaming.tabs.boosterActiveStepActive};
      }
    `}
`;

export const Card = styled.div`
  margin-top: 8px;
  width: 100%;
  padding: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 28px;
  border: 1px solid ${(props) => props.theme.colors.gaming.card.border};
  background: ${(props) => props.theme.colors.gaming.card.bg};
  box-shadow: ${(props) => props.theme.colors.gaming.card.shadow};
  backdrop-filter: blur(8px);
  position: relative;

  @media (max-width: 600px) {
    padding: 24px 8px 16px;
  }
`;

export const CloseButton = styled.button<{ isLight: boolean }>`
  ${resetButton}
  display: flex;
  position: absolute;
  top: 16px;
  right: 16px;
  border-radius: 8px;
  background: transparent;
  transition: 0.2s;

  svg {
    width: 32px;

    path {
      fill: ${(props) => props.theme.colors.text};
      transition: 0.2s;
    }
  }

  :hover {
    background: ${(props) => props.theme.colors.controlHovered};

    svg path {
      fill: ${(props) => props.theme.colors.textHovered};
    }
  }

  ${(props) =>
    props.isLight &&
    css`
      svg path {
        fill: #b9cefc;
      }
    `}
`;

export const CardTitle = styled.h2`
  margin: 0;
  margin-bottom: 24px;
  font-size: 24px;
  color: ${(props) => props.theme.colors.title};
  text-align: center;

  @media (max-width: 600px) {
    font-size: 22px;
  }
`;

export const Message = styled.pre`
  max-width: 100%;
  padding: 60px 0px 20px;
  font-size: 22px;
  font-family: 'Adam', 'Roboto', sans-serif;
  color: ${(props) => props.theme.colors.title};
  white-space: pre-wrap;
  word-wrap: break-word;

  @media (max-width: 600px) {
    font-size: 22px;
  }
`;
