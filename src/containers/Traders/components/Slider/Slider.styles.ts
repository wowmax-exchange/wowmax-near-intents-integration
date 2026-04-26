import styled from 'styled-components';

export const Root = styled.div`
  width: 100%;
  position: relative;
  padding-top: 28px;
`;

export const ValueBadge = styled.div`
  position: absolute;
  top: 0;
  transform: translateX(-50%);
  padding: 4px 10px;
  border-radius: 6px;
  background: ${(props) => (props.theme.mode === 'light' ? '#f0f0f5' : 'rgba(255, 255, 255, 0.1)')};
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.title};
  white-space: nowrap;
`;

export const SliderWrapper = styled.div<{ isMinFilter: boolean }>`
  width: 100%;
  padding: 0 30px;

  .MuiSlider-root {
    height: 6px;
    padding: 10px 0;
  }

  .MuiSlider-rail {
    height: 6px;
    border-radius: 3px;
    opacity: 1;
    /* Rail = visible on RIGHT side of thumb */
    background: ${(props) => {
      if (props.isMinFilter) {
        // MIN filter: right of thumb = DARK (active range)
        return props.theme.mode === 'light' ? '#7b8cde' : '#5a6acf';
      } else {
        // MAX filter: right of thumb = LIGHT (filtered out)
        return props.theme.mode === 'light' ? '#e0e0e8' : 'rgba(255, 255, 255, 0.15)';
      }
    }};
  }

  .MuiSlider-track {
    height: 6px;
    border-radius: 3px;
    border: none;
    /* Track = from 0 to thumb (LEFT side) */
    background: ${(props) => {
      if (props.isMinFilter) {
        // MIN filter: left of thumb = LIGHT (filtered out)
        return props.theme.mode === 'light' ? '#e0e0e8' : 'rgba(255, 255, 255, 0.15)';
      } else {
        // MAX filter: left of thumb = DARK (active range)
        return props.theme.mode === 'light' ? '#7b8cde' : '#5a6acf';
      }
    }};
  }

  .MuiSlider-thumb {
    width: 18px;
    height: 18px;
    background: #6570f6;
    border: 3px solid ${(props) => (props.theme.mode === 'light' ? '#fff' : '#1c0d4f')};
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);

    &:before {
      box-shadow: none;
    }

    &:hover,
    &:focus {
      box-shadow: 0 0 0 4px
        ${(props) =>
          props.theme.mode === 'light' ? 'rgba(101, 112, 246, 0.2)' : 'rgba(101, 112, 246, 0.3)'};
    }

    &.Mui-active {
      box-shadow: 0 0 0 6px
        ${(props) =>
          props.theme.mode === 'light' ? 'rgba(101, 112, 246, 0.25)' : 'rgba(101, 112, 246, 0.35)'};
    }
  }
`;
