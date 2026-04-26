import styled, { css } from 'styled-components';

type RootStyleProps = {
  width: number;
  height: number;
  symbolsNumber: number;
  fontSize: number;
  align: 'left' | 'right' | 'center';
};

const getFontSize = (props: RootStyleProps) => {
  const { width, symbolsNumber, fontSize: defaultFontSize } = props;
  if (symbolsNumber === 0) return defaultFontSize;
  const fontSize = Math.floor((width / symbolsNumber) * 2);
  return Math.min(fontSize, defaultFontSize);
};

const getPaddingTop = (props: RootStyleProps) => {
  const { height, fontSize } = props;
  return Math.ceil((height - fontSize * 1.0625) / 2);
};

export const Root = styled.div<RootStyleProps>`
  user-select: none;

  ${(props) => {
    const fontSize = getFontSize(props);
    const paddingTop = getPaddingTop({ ...props, fontSize });

    return css`
      height: ${props.height}px;
      padding-top: ${paddingTop}px;
      font-size: ${fontSize}px;
    `;
  }}

  .ticker-view {
    height: 100%;
    display: flex;
    overflow: hidden;
    position: relative;

    > :first-child {
      margin-left: ${(props) => (props.align === 'left' ? 0 : 'auto')};
    }

    > :last-child {
      margin-right: ${(props) => (props.align === 'right' ? 0 : 'auto')};
    }
  }

  .number-placeholder {
    visibility: hidden;
  }

  .ticker-column-container {
    position: relative;
  }

  .ticker-column {
    position: absolute;
    height: 1000%;
    bottom: 0;
  }

  .ticker-digit {
    height: 10%;
    text-align: center;
  }

  .ticker-column.increase {
    animation: pulseGreen 1s linear;
    animation-fill-mode: backwards;
  }

  .ticker-column.decrease {
    animation: pulseRed 1s linear;
    animation-fill-mode: backwards;
  }

  @keyframes pulseGreen {
    0% {
      color: ${(props) => props.theme.colors.title};
    }

    20% {
      color: ${(props) => props.theme.colors.green};
    }
  }

  @keyframes pulseRed {
    0% {
      color: ${(props) => props.theme.colors.title};
    }

    20% {
      color: ${(props) => props.theme.colors.red};
    }
  }
`;
