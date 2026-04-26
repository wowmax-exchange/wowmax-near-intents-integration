import styled from 'styled-components';

export const Root = styled.div`
  margin-left: 2px;
  position: relative;
  top: -3px;
  display: inline-flex;
  flex-shrink: 0;

  svg {
    height: 14px !important;
    width: 14px !important;

    path {
      stroke: ${(props) => props.theme.colors.text} !important;
      fill: transparent !important;
    }
    circle {
      fill: ${(props) => props.theme.colors.text} !important;
    }
  }

  &:hover {
    svg {
      path {
        stroke: ${(props) => props.theme.colors.title} !important;
        fill: transparent !important;
      }
      circle {
        fill: ${(props) => props.theme.colors.title} !important;
      }
    }
  }

  @media (max-width: 600px) {
    margin-left: 1px;
    top: -1px;

    svg {
      height: 12px !important;
      width: 12px !important;
    }
  }
`;

export const Title = styled.div`
  margin-bottom: 4px;
  font-size: 14px;
  font-weight: bold;
`;

export const Text = styled.div`
  font-size: 13px;
  line-height: 1.3;
  max-width: 160px;
`;
