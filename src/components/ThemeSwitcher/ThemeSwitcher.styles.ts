import styled from 'styled-components';

import { resetButton } from 'styles/common';

export const IconWrapper = styled.div`
  width: 32px;
  height: 32px;
  display: flex;
  justify-content: center;
  align-items: center;

  svg path {
    fill: ${(props) => props.theme.colors.themeSwitcher.iconInactive};
  }

  @media (max-width: 600px) {
    width: 26px;
    height: 26px;
  }
`;

export const RoundWrapper = styled.div`
  width: 32px;
  height: 32px;
  position: absolute;
  top: 2px;
  left: ${(props) => (props.theme.mode === 'light' ? '2px' : '36px')};
  transition: 0.4s;

  :before {
    content: '';
    width: 100%;
    height: 100%;
    border-radius: 99px;
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    background: ${(props) => props.theme.colors.themeSwitcher.hoveredRound};
    opacity: 0.15;
    transition: 0.2s;
  }

  @media (max-width: 600px) {
    width: 26px;
    height: 26px;
    left: ${(props) => (props.theme.mode === 'light' ? '2px' : '30px')};
  }
`;

export const Round = styled.div`
  position: relative;
  height: 100%;
  height: 100%;
  border-radius: 99px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${(props) => props.theme.colors.themeSwitcher.round};
  box-shadow: ${(props) => props.theme.colors.themeSwitcher.roundShadow};

  svg path {
    fill: ${(props) => props.theme.colors.themeSwitcher.iconActive};
  }
`;

export const Root = styled.button`
  ${resetButton}
  width: 70px;
  height: 36px;
  padding: 2px;
  border-radius: 36px;
  display: flex;
  justify-content: space-between;
  background: ${(props) => props.theme.colors.themeSwitcher.bg};
  position: relative;

  :hover {
    ${RoundWrapper} {
      :before {
        width: calc(100% + 12px);
        height: calc(100% + 12px);
      }
    }
  }

  @media (max-width: 600px) {
    width: 58px;
    height: 30px;
  }
`;
