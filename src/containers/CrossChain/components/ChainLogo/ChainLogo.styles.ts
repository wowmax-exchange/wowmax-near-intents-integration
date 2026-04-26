import styled, { css } from 'styled-components';

export const Root = styled.div<{ withWhiteBackground: boolean; size: number }>`
  flex-shrink: 0;
  border-radius: ${(props) => props.size}px;
  overflow: hidden;
  width: ${(props) => props.size}px;

  img {
    width: ${(props) => props.size}px;
    height: auto;
  }

  ${(props) =>
    props.withWhiteBackground &&
    css`
      background: white;
    `}
`;

export const Mock = styled.div<{ size: number }>`
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(90deg, #7ba0ff 0%, #6066f3 100%);
  color: white;
  line-height: 1;

  ${({ size }) => css`
    width: ${size}px;
    height: ${size}px;
    border-radius: ${size}px;
    padding-top: ${Math.ceil(size / 26)}px;
    font-size: ${Math.ceil(size / 2.2)}px;
  `}
`;
