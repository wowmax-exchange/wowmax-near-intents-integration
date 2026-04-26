import styled from 'styled-components';

import { resetButton } from 'styles/common';

export const Beta = styled.div`
  position: absolute;
  top: -10px;
  right: -15px;
  font-size: 14px;
  color: ${(props) => props.theme.colors.green};

  @media (max-width: 1000px) {
    top: -12px;
    right: -17px;
  }
`;

export const CloseButton = styled.button`
  ${resetButton}
  display: none;
  position: absolute;
  top: 10px;
  right: 10px;
  border-radius: 8px;
  background: transparent;
  transition: 0.2s;
  z-index: 10;

  svg {
    width: 24px;

    path {
      fill: ${(props) => props.theme.colors.text};
      transition: 0.2s;
    }
  }

  @media (max-width: 600px) {
    display: flex;
  }
`;

export const BetaTooltip = styled.div`
  &.MuiTooltip-tooltip {
    max-width: 490px !important;
    padding: 4px 24px;
    border-radius: 24px;
    background: ${(props) => props.theme.colors.form.notification.bg.success} !important;
    box-shadow: ${(props) => props.theme.colors.notifications.shadow};
    font-family: Roboto !important;
    font-size: 15px !important;
    color: ${(props) => props.theme.colors.title} !important;
    position: relative;

    p {
      margin: 20px 0px;
    }

    @media (max-width: 600px) {
      max-width: calc(100vw - 16px) !important;
      margin: 0px 8px;
      padding-top: 16px;
      font-size: 15px !important;
    }
  }
`;
