import { observer } from 'mobx-react-lite';
import styled from 'styled-components';

import Icon from 'assets/icons/no-internet.svg';
import { store } from 'store';

const Root = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  svg {
    margin-bottom: 40px;
    width: 100px;
    fill: ${(props) => props.theme.colors.text};
  }

  span {
    margin-bottom: 80px;
    font-family: 'Roboto';
    font-size: 32px;
    color: ${(props) => props.theme.colors.title};
  }

  @media (max-width: 600px) {
    svg {
      width: 60px;
    }

    span {
      font-size: 24px;
    }
  }
`;

export const NoInternet = observer(() => {
  const t = store.commonStore.t;

  return (
    <Root>
      <Icon />
      <span>{t('No internet connection')}</span>
    </Root>
  );
});
