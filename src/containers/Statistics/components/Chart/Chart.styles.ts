import styled, { css } from 'styled-components';

export const Root = styled.div`
  width: 100%;
  padding: 24px;
  border-radius: 28px;
  display: flex;
  flex-direction: column;
  background: ${(props) => props.theme.colors.stats.blockBg};
  backdrop-filter: blur(8px);

  * {
    font-family: 'Roboto';
  }

  @media (max-width: 1000px) {
    ${(props) =>
      props.theme.mode === 'dark' &&
      css`
        border: 1px solid ${props.theme.colors.border};
      `}
  }

  @media (max-width: 600px) {
    padding: 0px;
  }
`;

export const Title = styled.h3`
  margin: 0px 0px 14px;
  font-family: 'Roboto';
  font-size: 20px;
  font-weight: bold;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    margin-top: 6px;
    margin-bottom: 16px;
    font-size: 18px;
  }
`;

export const Header = styled.div`
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;

  @media (max-width: 600px) {
    padding: 16px;
    align-items: flex-start;
    margin-bottom: 0;
  }
`;

export const HeaderInfo = styled.div`
  width: 100%;
`;

export const StatsItem = styled.div`
  margin-bottom: 2px;
  min-height: 23px;
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;

  @media (max-width: 600px) {
    margin-bottom: 0;
    min-height: 42.5px;
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const StatsCaption = styled.div`
  margin-right: 8px;
  font-size: 16px;
  color: ${(props) => props.theme.colors.title};

  span {
    white-space: nowrap;
  }

  @media (max-width: 600px) {
    margin-bottom: 8px;
    font-size: 14px;
  }
`;

export const StatsValue = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

export const Controls = styled.div`
  display: flex;
  margin-left: 8px;
`;

export const Period = styled.div``;

export const PeriodLabel = styled.label`
  margin-right: 4px;
`;

export const PeriodValue = styled.div`
  padding: 9px 8px 7px;
  border-radius: 8px;
  background: transparent;
  font-family: 'Roboto';
  font-size: 12px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
  white-space: nowrap;
  cursor: pointer;
  transition: 0.15s;

  &:hover {
    background: ${(props) => props.theme.colors.settings.radioHovered};
  }
`;

export const PeriodRadio = styled.input`
  position: absolute;
  opacity: 0;
  z-index: -1;

  &:checked ~ ${PeriodValue} {
    background: ${(props) => props.theme.colors.gradient};
    color: ${(props) => props.theme.colors.settings.radioCheckedText};
  }
`;

export const ChartWrapper = styled.div`
  width: 100%;
  max-width: 800px;
  height: 300px;
  margin-top: auto;
  padding: 24px 24px 18px 4px;
  border-radius: 18px;
  background: ${(props) => props.theme.colors.form.bg};
  text-align: center;

  @media (max-width: 600px) {
    height: 200px;
    width: 100%;
    padding: 24px 16px 10px 4px;
    border-top-left-radius: 0px;
    border-top-right-radius: 0px;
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
`;

export const Message = styled.pre`
  max-width: 100%;
  padding: 60px 0px 20px;
  font-size: 22px;
  font-family: 'Adam', 'Roboto', sans-serif;
  color: ${(props) => props.theme.colors.title};
  white-space: pre-wrap;
  word-wrap: break-word;

  @media (max-width: 600px) {
    font-size: 22px;
  }
`;
