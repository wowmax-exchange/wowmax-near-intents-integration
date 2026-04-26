import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled(ToastContainer)<{ hidden: boolean }>`
  ${(props) =>
    props.hidden &&
    css`
      &,
      * {
        display: none !important;
      }
    `}

  // https://styled-components.com/docs/faqs#how-can-i-override-styles-with-higher-specificity
  &&&.Toastify__toast-container {
    top: 68px;
  }

  .Toastify__toast {
    margin-bottom: 10px;
    border-radius: 16px;
    border: 1px solid ${(props) => props.theme.colors.border};
    background: ${(props) => props.theme.colors.notifications.bg};
    box-shadow: ${(props) => props.theme.colors.notifications.shadow};
    backdrop-filter: blur(15px);
    font-family: Roboto;
    color: ${(props) => props.theme.colors.title};
  }

  .Toastify__toast-body {
    align-items: flex-start;
  }

  .Toastify__progress-bar {
    height: 3px;
  }

  a {
    display: inline-block;
    margin-top: 5px;
    color: ${(props) => props.theme.colors.link};
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }

  .Toastify__close-button {
    ${resetButton}
    border-radius: 8px;
    background: transparent;
    transition: 0.15s;

    svg {
      width: auto;
      height: auto;
    }

    svg path {
      fill: ${(props) => props.theme.colors.title};
    }

    :hover {
      background: ${(props) => props.theme.colors.controlHovered};
      transition: 0.15s;
    }
  }
`;
