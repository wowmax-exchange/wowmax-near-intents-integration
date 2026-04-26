import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Button = styled.button<{ isActive: boolean }>`
  ${resetButton};
  transition: 0.15s;

  svg {
    width: 16px;
    height: 16px;

    path {
      transition: 0.15s;
    }
  }

  ${(props) =>
    props.isActive
      ? css`
          svg path {
            fill: #f9be00;
            stroke: transparent;
          }

          @media (hover: hover) and (min-width: 600px) {
            &:hover {
              svg path {
                fill: ${(props) => props.theme.colors.text};
                stroke: transparent;
              }
            }
          }
        `
      : css`
          svg path {
            fill: transparent;
            stroke: ${(props) => props.theme.colors.text};
          }

          @media (hover: hover) and (min-width: 600px) {
            &:hover {
              svg path {
                fill: #f9be00;
                stroke: transparent;
              }
            }
          }
        `}
`;
