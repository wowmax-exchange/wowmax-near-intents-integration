import styled, { keyframes } from 'styled-components';

export const Root = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const ImageWrapper = styled.div`
  margin-top: -4px;
  position: relative;

  span {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 63px;
    color: #242f68;
  }

  @media (max-width: 600px) {
    margin-top: -8px;
    margin-bottom: -4px;

    span {
      font-size: 50px;
    }
  }
`;

export const Divider = styled.div`
  margin-bottom: 24px;
  width: 100%;
  height: 1px;
  background: ${(props) => props.theme.colors.gaming.card.divider};

  @media (max-width: 600px) {
    margin-bottom: 16px;
  }
`;

export const Text = styled.div`
  margin: 0px 8px 24px;
  font-family: 'Roboto';
  font-size: 16px;
  line-height: 1.5;
  text-align: center;

  b {
    color: ${(props) => props.theme.colors.title};
  }

  @media (max-width: 600px) {
    margin-bottom: 16px;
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
  margin-bottom: 24px;
  width: 100%;
  height: 18px;
  border-radius: 99px;
  background: ${(props) => props.theme.colors.gaming.level.progress.bg};
  border: 3px solid ${(props) => props.theme.colors.gaming.level.progress.border};
  border-width: ${(props) => (props.theme.mode === 'dark' ? '0px' : '3px')};
  box-shadow: ${(props) => props.theme.colors.gaming.level.progress.shadow};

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
      animation-duration: 1.5s;
      animation-fill-mode: forwards;
    }
  }

  @media (max-width: 600px) {
    margin-bottom: 16px;
    width: calc(100% - 16px);
  }
`;

export const ProgressCaption = styled.div`
  font-family: 'Roboto';
  font-size: 14px;
  line-height: 1.5;
  color: ${(props) => props.theme.colors.gaming.level.progress.text};
`;
