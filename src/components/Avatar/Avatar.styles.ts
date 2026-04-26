import styled from 'styled-components';

export const Root = styled.div<{ size: number }>`
  width: ${(props) => props.size}px;
  height: ${(props) => props.size}px;
  flex-shrink: 0;

  svg {
    width: 100%;

    path {
      /* fill: #004ff7; */
      /* fill: ${(props) => (props.theme.mode === 'light' ? '#004FF7' : '#004FF7')}; */
    }
  }
`;

export const ProfileImg = styled.img<{ size: number }>`
  width: ${(props) => props.size}px;
  height: ${(props) => props.size}px;
  border-radius: 50%;
  object-fit: cover;
`;

export const InitialCircle = styled.div<{ size: number; bg: string }>`
  width: ${(props) => props.size}px;
  height: ${(props) => props.size}px;
  border-radius: 50%;
  background: ${(props) => props.bg};
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    color: #fff;
    font-weight: 600;
    font-size: ${(props) => Math.round(props.size * 0.45)}px;
    line-height: 1;
  }
`;

export const PmLogo = styled.div<{ size: number }>`
  width: ${(props) => props.size}px;
  height: ${(props) => props.size}px;
  border-radius: 50%;
  background: #1b2135;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    color: #fff;
    font-weight: 700;
    font-size: ${(props) => Math.round(props.size * 0.5)}px;
    line-height: 1;
  }
`;
