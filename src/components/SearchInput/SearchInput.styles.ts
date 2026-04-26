import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div`
  width: 100%;
`;

export const InputWrapper = styled.div<{ disabled: boolean }>`
  width: 100%;
  position: relative;

  > svg {
    position: absolute;
    height: 18px;
    width: 18px;
    top: 50%;
    left: 10px;
    transform: translateY(-50%);

    path {
      fill: ${(props) => props.theme.colors.text};
    }
  }

  ${(props) =>
    props.disabled &&
    css`
      opacity: 0.5;
    `}
`;

export const Input = styled.input<{ isError: boolean }>`
  width: 100%;
  height: 36px;
  padding: 2px 30px 0px 34px;
  border-radius: 8px;
  border: none;
  outline: 1px solid ${(props) => props.theme.colors.border};
  outline-offset: -1px;
  background: transparent;
  font-size: 16px;
  color: ${(props) => props.theme.colors.title};
  // Safari
  -webkit-text-fill-color: ${(props) => props.theme.colors.title};

  ::placeholder {
    color: ${(props) => props.theme.colors.text};
    -webkit-text-fill-color: ${(props) => props.theme.colors.text};
  }

  :not(:placeholder-shown) {
    background: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#000')};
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
    height: 32px;
    padding-top: 1px;
    font-size: 16px;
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

export const Warning = styled.div`
  margin: 4px 0px 0px 10px;
  font-size: 14px;
  color: ${(props) => props.theme.colors.red};
`;
