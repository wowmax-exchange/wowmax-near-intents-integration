import styled from 'styled-components';

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

export const ModalTitle = styled.h2`
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};
`;

export const ModalBody = styled.div`
  width: 100vw;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ModalInfo = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px;
  background: rgba(45, 66, 121, 0.2);
  border-radius: 8px;
  font-size: 14px;

  span:first-child {
    color: ${(props) => props.theme.colors.text};
  }

  span:last-child {
    color: ${(props) => props.theme.colors.title};
    font-weight: 500;
  }
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const InputLabel = styled.label`
  font-size: 14px;
  color: ${(props) => props.theme.colors.text};
`;

export const InputWrapper = styled.div<{ hasError?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: ${(props) => props.theme.colors.input.bg};
  border: 1px solid
    ${(props) => (props.hasError ? props.theme.colors.red : props.theme.colors.border)};
  border-radius: 8px;
  transition: border-color 0.2s;

  input {
    flex: 1;
    border: none;
    background: transparent;
    color: ${(props) => props.theme.colors.title};
    font-size: 18px;
    font-weight: 500;

    &:focus {
      outline: none;
    }

    &::placeholder {
      color: ${(props) => props.theme.colors.text};
      opacity: 0.5;
    }
  }

  span {
    font-size: 14px;
    color: ${(props) => props.theme.colors.text};
  }
`;
