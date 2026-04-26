import styled, { css } from 'styled-components';

import TurnOffSVG from 'assets/icons/turn-off.svg';
import WalletSVG from 'assets/icons/wallet.svg';
import { resetButton } from 'styles/common';

export const WalletIcon = styled(WalletSVG)`
  margin-right: 8px;
  transition: 0.15s;

  path {
    stroke: ${(props) => props.theme.colors.text};
  }
`;

export const TurnOffIcon = styled(TurnOffSVG)`
  margin-left: 8px;
  margin-right: -8px;

  path {
    fill: ${(props) => props.theme.colors.text};
  }
`;

export const WalletLogoWrapper = styled.div`
  margin-right: 8px;
`;

export const WalletText = styled.span`
  padding-top: 2px;
`;

export const Root = styled.button<{ isConnected?: boolean }>`
  ${resetButton};
  height: 36px;
  min-width: 160px;
  padding: 0px 16px 0px 12px;
  border-radius: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.15s;

  :disabled {
    opacity: 0.4;
    filter: grayscale(70%);
  }

  ${(props) =>
    props.isConnected
      ? css`
          background: ${props.theme.colors.walletButton.active};
          color: ${(props) => props.theme.colors.title};

          :hover {
            background: ${props.theme.colors.walletButton.activeHovered};
          }
        `
      : css`
          background: ${props.theme.colors.walletButton.inactive};
          color: ${(props) => props.theme.colors.walletButton.inactiveText};

          :hover {
            background: ${props.theme.colors.walletButton.inactiveHovered};
            color: ${props.theme.colors.walletButton.inactiveHoveredText};

            ${WalletIcon} {
              path {
                stroke: ${props.theme.colors.walletButton.inactiveHoveredText};
              }
            }
          }
        `}
`;
