import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div`
  width: 100%;
`;

export const Title = styled.h1`
  margin: 40px auto 80px;
  text-align: center;
  font-size: 46px;

  @media (max-width: 600px) {
    margin: 0px auto 40px;
  }
`;

export const InputWrapper = styled.div`
  margin: 60px auto 0px;
  width: 100%;
  max-width: 400px;
  position: relative;

  @media (max-width: 600px) {
    margin: 36px auto 0px;
  }
`;

export const Input = styled.input<{ isError: boolean }>`
  width: 100%;
  height: 54px;
  padding: 2px 30px 0px 16px;
  border-radius: 8px;
  border: none;
  outline: 1px solid ${(props) => props.theme.colors.border};
  outline-offset: -1px;
  background: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#000')};
  font-size: 24px;
  color: ${(props) => props.theme.colors.title};
  // Safari
  -webkit-text-fill-color: ${(props) => props.theme.colors.title};

  ::placeholder {
    color: ${(props) => props.theme.colors.text};
    -webkit-text-fill-color: ${(props) => props.theme.colors.text};
  }

  :focus {
    outline-color: #6570f6;
  }

  ${(props) =>
    props.isError &&
    css`
      color: ${(props) => props.theme.colors.red};
      // Safari
      -webkit-text-fill-color: ${(props) => props.theme.colors.red};
    `}

  @media (max-width: 600px) {
    height: 46px;
    padding-top: 1px;
    font-size: 18px;
  }
`;

export const ResetButton = styled.button`
  ${resetButton}
  position: absolute;
  padding: 2px;
  top: 50%;
  right: 6px;
  transform: translateY(-50%);
  border-radius: 8px;
  background: transparent;
  transition: 0.15s;

  svg path {
    fill: ${(props) => props.theme.colors.text};
    transition: 0.15s;
  }

  :hover {
    background: ${(props) => props.theme.colors.input.resetHovered};

    svg path {
      fill: ${(props) => props.theme.colors.title};
    }
  }
`;

export const ErrorMessage = styled.div`
  margin: 10px auto 0px;
  width: 100%;
  max-width: 400px;
  padding-left: 16px;
  font-size: 18px;
  color: ${(props) => props.theme.colors.red};

  @media (max-width: 600px) {
    font-size: 15px;
  }
`;
