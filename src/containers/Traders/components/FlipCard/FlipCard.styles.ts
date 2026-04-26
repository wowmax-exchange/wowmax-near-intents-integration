import styled, { css } from 'styled-components';

export const Overlay = styled.div<{ isVisible: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 5;
  display: ${(props) => (props.isVisible ? 'block' : 'none')};
  pointer-events: ${(props) => (props.isVisible ? 'auto' : 'none')};
`;

export const FlipContainer = styled.div<{ isFlipped?: boolean }>`
  perspective: 1200px;
  width: 400px;
  position: relative;
  z-index: ${(props) => (props.isFlipped ? 10 : 1)};
  transition: z-index 0s ${(props) => (props.isFlipped ? '0s' : '0.6s')};
  pointer-events: ${(props) => (props.isFlipped ? 'auto' : 'none')};

  /* Allow children to receive events when not flipped */
  > * {
    pointer-events: auto;
  }

  @media (max-width: 600px) {
    width: 100%;
    max-width: 400px;
  }
`;

export const FlipInner = styled.div<{ isFlipped: boolean }>`
  position: relative;
  width: 100%;
  display: grid;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  transform-style: preserve-3d;

  ${(props) =>
    props.isFlipped &&
    css`
      transform: rotateY(180deg);
    `}

  /* Both children occupy same grid cell = same height */
  > * {
    grid-area: 1 / 1;
  }
`;

export const FlipFront = styled.div`
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
`;

export const FlipBack = styled.div<{ isFlipped?: boolean }>`
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transform: rotateY(180deg);
  visibility: ${(props) => (props.isFlipped ? 'visible' : 'hidden')};
  transition: visibility 0s ${(props) => (props.isFlipped ? '0s' : '0.6s')};
  pointer-events: ${(props) => (props.isFlipped ? 'auto' : 'none')};
`;
