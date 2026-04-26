import styled from 'styled-components';

export const Root = styled.div`
  position: relative;
  padding: 24px;
  border-radius: 28px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => props.theme.colors.modal.bg};
  overflow: hidden;

  @media (max-width: 600px) {
    padding: 16px;
  }
`;

export const CardDivider = styled.div`
  width: calc(100% + 48px);
  height: 1px;
  margin: 16px -24px;
  /* background: ${(props) => props.theme.colors.divider}; */
  background: ${(props) => props.theme.colors.border};
`;
