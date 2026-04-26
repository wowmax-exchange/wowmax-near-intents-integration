import styled from 'styled-components';

import { Button } from 'components/Button/Button';

export const Root = styled.div`
  width: 100%;
  margin: 120px auto 80px;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 1000px) {
    margin: 60px auto 40px;
  }
`;

export const WalletButton = styled(Button)`
  max-width: 320px;

  svg {
    margin-right: 8px;

    path {
      stroke: #fff;
    }
  }
`;

export const Title = styled.h1`
  margin: 0px;
  margin-bottom: 60px;
  flex-shrink: 0;
  font-size: 48px;
  text-align: center;

  @media (max-width: 1000px) {
    margin-bottom: 40px;
    font-size: 38px;
  }

  @media (max-width: 600px) {
    font-size: 26px;
  }
`;
