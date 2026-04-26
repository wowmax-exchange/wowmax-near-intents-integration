import styled from 'styled-components';

export const Root = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: opacity 0.15s;

  &:hover {
    opacity: 0.9;
  }
`;

export const ChartWrapper = styled.div`
  flex: 1;
  min-height: 0;

  .recharts-wrapper {
    cursor: pointer !important;
  }

  .recharts-cartesian-axis-tick {
    tspan {
      font-size: 12px;
      font-family: Roboto;
      fill: ${(props) => props.theme.colors.text};
    }
  }

  .recharts-reference-line-line {
    stroke: ${(props) => props.theme.colors.border};
  }

  @media (max-width: 600px) {
    .recharts-cartesian-axis-tick {
      tspan {
        font-size: 11px;
      }
    }
  }
`;

export const ChartLegend = styled.div`
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;

  @media (max-width: 600px) {
    gap: 8px;
  }
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'Roboto';
  font-size: 13px;
  font-weight: 500;

  @media (max-width: 600px) {
    font-size: 12px;
    gap: 4px;
  }
`;

export const LegendColor = styled.div<{ color?: string }>`
  width: 12px;
  height: 3px;
  border-radius: 2px;
  background: ${(props) => props.color || '#ccc'};

  @media (max-width: 600px) {
    width: 10px;
  }
`;

export const LegendLabel = styled.span<{ color?: string }>`
  color: ${(props) => props.color || props.theme.colors.text};
`;

export const BigChartWrapper = styled.div`
  width: 100vw;
  max-width: 100%;
`;

export const ChartCaption = styled.h4`
  margin: 0 0 16px 0;
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    font-size: 14px;
    margin-bottom: 12px;
  }
`;

export const BigChart = styled.div`
  width: 100%;
  height: 260px;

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

  .recharts-cartesian-axis-tick {
    tspan {
      font-size: 12px;
      font-family: Roboto;
      fill: ${(props) => props.theme.colors.text};
    }
  }

  .recharts-reference-line-line {
    stroke: ${(props) => props.theme.colors.border};
  }

  @media (max-width: 600px) {
    height: 200px;

    .recharts-cartesian-axis-tick {
      tspan {
        font-size: 11px;
      }
    }
  }
`;

export const ChartStats = styled.div`
  display: flex;
  justify-content: space-around;
  gap: 16px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid ${(props) => props.theme.colors.borderLight};

  @media (max-width: 600px) {
    gap: 12px;
    margin-top: 16px;
    padding-top: 12px;
  }
`;

export const ChartStatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
`;

export const ChartStatLabel = styled.div`
  font-family: 'Roboto';
  font-size: 14px;
  color: ${(props) => props.theme.colors.text};

  @media (max-width: 600px) {
    font-size: 13px;
  }
`;

export const ChartStatValue = styled.div`
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;
