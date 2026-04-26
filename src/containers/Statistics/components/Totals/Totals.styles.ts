import styled from 'styled-components';

export const Root = styled.div`
  width: calc(100% + 16px);
  margin: -8px;
  display: flex;

  @media (max-width: 1000px) {
    max-width: calc(660px + 12px);
    margin: -6px;
    flex-wrap: wrap;
  }
`;

export const Block = styled.div`
  width: 30%;
  min-height: 130px;
  margin: 8px;
  padding: 24px 24px 20px;
  display: flex;
  flex-direction: column;
  border-radius: 28px;
  background: ${(props) => (props.theme.mode === 'dark' ? props.theme.colors.form.bg : '#fff')};

  &:first-child {
    width: 41%;
  }

  @media (max-width: 1000px) {
    min-height: 0px;
    width: calc(50% - 12px);
    margin: 6px;
    align-items: center;

    &:first-child {
      width: 100%;
    }
  }

  @media (max-width: 600px) {
    padding: 16px 16px 8px;
  }
`;

export const Caption = styled.div`
  margin-bottom: 12px;
  font-family: 'Roboto';
  font-size: 20px;
  font-weight: bold;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 1000px) {
    margin-bottom: 8px;
    font-size: 20px;
  }

  @media (max-width: 600px) {
    margin-bottom: 4px;
    font-size: 18px;
  }
`;

export const Value = styled.div`
  width: 100%;
  font-family: 'Roboto';
  font-weight: 600;
  color: ${(props) => props.theme.colors.title};
`;
