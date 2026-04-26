import { createGlobalStyle } from 'styled-components';

import { withDecoratedScroll } from './common';

export const GlobalStyles = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  html {
    background: ${(props) => props.theme.colors.bg};
    font-family: 'Adam', 'Roboto', sans-serif;
    font-size: 16px;
    font-weight: normal;
    font-style: normal;
    color: ${(props) => props.theme.colors.text};
    overscroll-behavior: none;
    color-scheme: ${(props) => props.theme.mode};

    @media (max-width: 600px) {
      font-size: 15px;
    }
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-weight: normal;
    color: ${(props) => props.theme.colors.title};
  }

  img {
    display: block;
  }

  button {
    cursor: pointer;
  }

  sup {
    position: static;
    vertical-align: super;
  }

  [data-mobile-only] {
    @media (min-width: 601px) {
      display: none !important;
    }
  }

  [data-desktop-only] {
    @media (max-width: 600px) {
      display: none !important;
    }
  }

  [hidden] {
    display: none !important;
  }

  [data-no-pointer-event='true'] {
    pointer-events: none !important;
  }

  .color-green {
    color: ${(props) => props.theme.colors.green};
  }

  .color-red {
    color: ${(props) => props.theme.colors.red};
  }

  :root {
    --red: ${(props) => props.theme.colors.red};
    --green: ${(props) => props.theme.colors.green};
    --yellow: ${(props) => props.theme.colors.yellow};

    --info: ${(props) => props.theme.colors.blue};
    --success: ${(props) => props.theme.colors.green};
    --warning: ${(props) => props.theme.colors.yellow};
    --error: ${(props) => props.theme.colors.red};

    --toastify-color-info: ${(props) => props.theme.colors.blue};
    --toastify-color-success: ${(props) => props.theme.colors.green};
    --toastify-color-warning: ${(props) => props.theme.colors.yellow};
    --toastify-color-error: ${(props) => props.theme.colors.red};
  }

  // disable Ripple Effect
  // INFO: https://github.com/mui/material-ui/issues/240
  .MuiTouchRipple-root {
    display: none;
  }

  .MuiSkeleton-root {
    display: inline-block  !important;
    background: ${(props) =>
      props.theme.mode === 'light'
        ? 'rgba(0, 0, 0, 0.11)'
        : 'rgba(255, 255, 255, 0.15)'} !important;
  }

  .MuiTooltip-tooltip {
    max-width: 400px !important;
    background: ${(props) => (props.theme.mode === 'light' ? '#5a5a74' : '#3b3b44')} !important;
    font-size: 15px !important;
    line-height: 1.5 !important;

    @media (max-width: 600px) {
      font-size: 13px !important;
    }
  }

  // rainbowKit modal
  [data-rk][role="dialog"] * {
    ${withDecoratedScroll}
  }
`;
