import { observer } from 'mobx-react-lite';
import styled from 'styled-components';

import foxImg from 'assets/images/fox.png';
import { store } from 'store';

const Root = styled.div`
  margin: 0 auto;
  width: 100%;
  max-width: 600px;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  svg {
    margin-bottom: 40px;
    height: 100px;
    fill: ${(props) => props.theme.colors.text};
  }

  img {
    margin-bottom: 40px;
    height: 200px;
  }

  span {
    margin-bottom: 34px;
    font-family: 'Roboto';
    font-size: 24px;
    color: ${(props) => props.theme.colors.title};
    text-align: center;
    line-height: 1.5;
  }

  @media (max-width: 600px) {
    svg {
      height: 60px;
    }

    img {
      margin-bottom: 20px;
      height: 140px;
    }

    span {
      font-size: 18px;
    }
  }
`;

export const Mock = observer(() => {
  const t = store.commonStore.t;

  return (
    <Root>
      <img src={foxImg.src} alt="WOWMAX fox" />
      <span>
        Our copy-trading service is currently undergoing an update. We’ll be back shortly with
        improvements. In the meantime, you can withdraw your funds at any time.
      </span>
    </Root>
  );
});
