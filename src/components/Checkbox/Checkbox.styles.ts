import styled from 'styled-components';

export const Checkbox = styled.div<{ size: number }>`
  margin-right: 8px;
  width: ${(props) => props.size}px;
  height: ${(props) => props.size}px;
  border-radius: 4px;
  outline: 1px solid ${(props) => props.theme.colors.accent3};
  outline-offset: -1px;
  transition: 0.15s;

  svg {
    width: ${(props) => props.size}px;

    path {
      stroke: transparent;
    }
  }
`;

export const InputCheckbox = styled.input`
  position: absolute;
  opacity: 0;
  z-index: -1;

  &:checked ~ ${Checkbox} {
    background: ${(props) => props.theme.colors.button.gradient.bg};
    outline-color: transparent;

    svg path {
      stroke: ${(props) => props.theme.colors.button.gradient.text};
    }
  }
`;

export const Text = styled.span`
  line-height: 1.1;
  transition: 0.15s;
`;

export const Label = styled.label`
  display: flex;
  align-items: center;
  cursor: pointer;

  :hover {
    ${Text} {
      color: ${(props) => props.theme.colors.title};
    }
  }
`;
