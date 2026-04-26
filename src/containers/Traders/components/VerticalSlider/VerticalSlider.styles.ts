import styled, { css } from 'styled-components';

export const Root = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  height: 100%;
  min-width: 0;
  touch-action: none;
`;

export const Label = styled.div`
  font-family: 'Roboto';
  font-size: 12px;
  font-weight: 400;
  color: ${(props) => props.theme.colors.text};
`;

export const LabelWrapper = styled.div<{ hasHint?: boolean }>`
  position: relative;
  text-align: center;
  margin-bottom: 8px;
  cursor: ${(props) => (props.hasHint ? 'pointer' : 'default')};
`;

export const LabelType = styled.div`
  font-family: 'Roboto';
  font-size: 12px;
  font-weight: 400;
  color: ${(props) => props.theme.colors.text};
`;

export const LabelName = styled.div`
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};
`;

export const ValueBadge = styled.div<{ isActive?: boolean }>`
  width: 64px;
  padding: 6px 4px;
  border-radius: 8px;
  background: ${(props) =>
    props.theme.mode === 'light' ? '#f0f0f5' : 'rgba(255, 255, 255, 0.03)'};
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};
  white-space: nowrap;
  text-align: center;
  margin-bottom: 12px;
  transition: background 0.15s;

  ${(props) =>
    props.isActive &&
    css`
      background: ${props.theme.mode === 'light' ? '#C1E5F5' : 'rgba(255, 255, 255, 0.15)'};
    `}

  @media (max-width: 600px) {
    width: 58px;
    font-size: 13px;
    padding: 5px 3px;
  }
`;

export const SliderTrack = styled.div`
  position: relative;
  width: 20px;
  flex: 1;
  border-radius: 10px;
  background: ${(props) =>
    props.theme.mode === 'dark'
      ? 'linear-gradient(0deg, #054BFF 0%, #BE05FF 100%)'
      : 'linear-gradient(0deg, #7BA0FF 0%, #6066F3 100%)'};
  cursor: pointer;
  overflow: visible;
  touch-action: none;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  user-select: none;

  @media (max-width: 600px) {
    width: 18px;
    border-radius: 9px;
  }
`;

export const TrackFill = styled.div<{ isMinFilter: boolean; percent: number }>`
  position: absolute;
  left: 0;
  right: 0;
  border-radius: 10px;
  background: ${(props) => (props.theme.mode === 'dark' ? '#002177' : '#d8e5ff')};
  pointer-events: none;

  /* MIN filter: dark from bottom to thumb (filtered out area) */
  /* MAX filter: dark from thumb to top (filtered out area) */
  ${(props) =>
    props.isMinFilter
      ? `
      bottom: 0; 
      height: ${props.percent}%;
      border-top-left-radius: ${props.percent > 90 ? '10px' : '0'};
      border-top-right-radius: ${props.percent > 90 ? '10px' : '0'};
    `
      : `
      top: 0; 
      height: ${100 - props.percent}%;
      border-bottom-left-radius: ${props.percent < 10 ? '10px' : '0'};
      border-bottom-right-radius: ${props.percent < 10 ? '10px' : '0'};
    `}

  @media (max-width: 600px) {
    border-radius: 9px;
    ${(props) =>
      props.isMinFilter
        ? `
        border-top-left-radius: ${props.percent > 90 ? '9px' : '0'};
        border-top-right-radius: ${props.percent > 90 ? '9px' : '0'};
      `
        : `
        border-bottom-left-radius: ${props.percent < 10 ? '9px' : '0'};
        border-bottom-right-radius: ${props.percent < 10 ? '9px' : '0'};
      `}
  }
`;

export const Thumb = styled.div<{ percent: number }>`
  position: absolute;
  left: 50%;
  bottom: ${(props) => props.percent}%;
  transform: translate(-50%, 50%);
  width: 36px;
  height: 18px;
  border-radius: 9px;
  background: ${(props) => (props.theme.mode === 'dark' ? '#1bdde0' : '#1657ff')};
  border: 2px solid ${(props) => (props.theme.mode === 'dark' ? '#1e3a5f' : '#fff')};
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  cursor: grab;
  z-index: 2;
  pointer-events: none;

  @media (max-width: 600px) {
    width: 32px;
    height: 16px;
    border-radius: 8px;
    border-width: 2px;
  }
`;
