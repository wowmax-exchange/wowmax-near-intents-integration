import styled from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div`
  position: relative;

  &:before {
    content: '';
    width: 100%;
    height: 100%;
    position: absolute;
    cursor: zoom-in;
    z-index: 1;
  }
`;

export const SmallChart = styled.div`
  height: 40px;
  width: 80px;
  border-radius: 8px;
  background: ${(props) => (props.theme.mode === 'light' ? '#f7fbff' : 'rgba(7, 76, 255, 0.20)')};

  @media (max-width: 600px) {
    height: 36px;
    width: 100%;
    max-width: 80px;
    background: transparent;
  }
`;

export const BigChartWrapper = styled.div`
  padding: 24px;
  width: calc(100vw - 32px);
  max-width: 520px;
  height: 320px;
  border-radius: 18px;
  background: ${(props) =>
    props.theme.mode === 'light'
      ? '#fafaff'
      : 'linear-gradient(292deg, rgb(5 8 62 / 88%) 1.08%, rgb(41 15 96 / 88%) 99.55%)'};
  backdrop-filter: blur(16px);
  box-shadow: ${(props) => props.theme.colors.modal.shadow};

  @media (max-width: 600px) {
    height: 200px;
    padding: 16px 16px 16px 4px;
    border-radius: 12px;
  }
`;

export const Caption = styled.div`
  margin-bottom: 24px;
  text-align: center;
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: bold;
  color: ${(props) => props.theme.colors.text2};

  @media (max-width: 600px) {
    margin-bottom: 24px;
    font-size: 15px;
  }
`;

export const BigChart = styled.div`
  width: 100%;
  height: 100%;
  padding: 0px 24px 40px 0px;

  @media (max-width: 600px) {
    padding: 0px 24px 24px 0px;
  }

  .recharts-surface {
    overflow: visible;
  }

  .recharts-cartesian-axis-tick {
    text {
      fill: ${(props) => props.theme.colors.text};
      font-size: 12px;

      @media (max-width: 600px) {
        font-size: 10px;
      }
    }
  }

  .recharts-default-tooltip {
    padding: 16px 16px 14px !important;
    border: none !important;
    border-radius: 16px;
    background: ${(props) => props.theme.colors.stats.chart.tooltipBg} !important;
    box-shadow: 0px 10px 32px 0px rgba(61, 87, 154, 0.2) !important;
    color: ${(props) => props.theme.colors.text};

    @media (max-width: 600px) {
      padding: 10px 10px 6px !important;
    }
  }

  .recharts-tooltip-label {
    margin-bottom: 8px !important;
    font-size: 14px;
    font-family: 'Roboto' !important;

    @media (max-width: 600px) {
      font-size: 12px;
    }
  }

  .recharts-tooltip-item {
    padding: 0px !important;
  }

  .recharts-tooltip-item-value {
    font-size: 24px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.title};
    font-family: 'Roboto' !important;

    @media (max-width: 600px) {
      font-size: 18px;
    }
  }

  .recharts-label tspan {
    font-family: 'Roboto';
    font-size: 12px;
    font-weight: bold;
    fill: ${(props) => props.theme.colors.text2};

    @media (max-width: 600px) {
      font-size: 10px;
    }
  }

  .recharts-dot {
    r: 8px;
    stroke-width: 4px;
    filter: drop-shadow(1px 1px 3px rgba(50, 50, 71, 0.3));
  }

  .chart-vertical-dots {
    stroke: ${(props) => props.theme.colors.border};
  }

  .chart-value-text {
    fill: ${(props) => props.theme.colors.border};
  }
`;

export const Dot = styled.div`
  width: 100%;
`;

export const DotValue = styled.div`
  width: 100%;
`;

export const CloseButton = styled.button`
  ${resetButton}
  display: flex;
  position: absolute;
  top: 16px;
  right: 16px;
  border-radius: 8px;
  background: transparent;
  transition: 0.2s;
  z-index: 10;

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

  @media (max-width: 600px) {
    top: 6px;
    right: 6px;
    transform: scale(0.8);
  }
`;

export const Message = styled.div`
  margin: 100px auto 0px;
  font-size: 22px;
  text-align: center;
  color: ${(props) => props.theme.colors.text};

  @media (max-width: 600px) {
    margin-top: 60px;
    font-size: 18px;
  }
`;
