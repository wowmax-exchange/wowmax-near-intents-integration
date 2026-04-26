import { useEffect } from 'react';
import { toast } from 'react-toastify';
import styled from 'styled-components';

import KoFlag from 'assets/icons/langs/ko.svg';
import { Copy } from 'components';
import { LOCAL_STORAGE_KEYS } from 'consts';
import { store } from 'store';

const Root = styled.div`
  display: flex;
  align-items: center;
  position: relative;

  svg {
    margin-right: 24px;
    margin-left: 8px;
    width: 36px;
    flex-shrink: 0;
  }

  p {
    margin-bottom: 8px;
    font-family: 'Roboto';
    color: ${(props) => props.theme.colors.title};
  }

  span {
    color: #6570f6;
    position: relative;
  }

  @media (max-width: 600px) {
    svg {
      width: 32px;
    }
  }
`;

const Content = () => {
  return (
    <Root>
      <KoFlag />
      <div>
        <p>
          {`WOWMAX Exchange(“WOWMAX”)는 대한민국에서 NFT 또는 기타 토큰 판매에 관여하는 어떠한 회사나 개인과도 파트너십, 수익 공유, 투자 계약을 맺고 있지 않습니다.`}
        </p>
        <p>
          {`WOWMAX는 NFT 또는 토큰 판매와 관련하여 자사의 이름, 로고, 기타 지식재산권 사용을 승인한 적이 없습니다.`}
        </p>
        <p>
          {`대한민국에서 WOWMAX를 대신하여 NFT를 판매하거나 자금을 모집한다고 주장하는 모든 웹사이트나 개인은 사기 행위입니다. 이러한 사례를 발견하시면 즉시`}{' '}
          <Copy copyText="report@wowmax.exchange" successText="이메일 복사됨" maxZIndex>
            <span>report@wowmax.exchange</span>
          </Copy>{' '}
          {`로 신고해 주시기 바랍니다.`}
        </p>
      </div>
    </Root>
  );
};

const EXPIRES = 48 * 60 * 60 * 1000; // 48 h
const MAX_SHOW = 3;

type State = { shown: number; timestamp: number };

export const Disclaimer = () => {
  const { lang, page, isMobile } = store.commonStore;

  const show = () => {
    toast.info(Content, {
      autoClose: false,
      icon: false,
      style: {
        marginLeft: isMobile ? undefined : -246,
      },
    });
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (lang !== 'ko') return;

    try {
      const stateStr = localStorage.getItem(LOCAL_STORAGE_KEYS.DISCLAIMER);
      const state: State = JSON.parse(stateStr || '');
      if (!state || typeof state !== 'object') throw new Error();

      if (+state.shown < MAX_SHOW && +state.timestamp + EXPIRES < new Date().getTime()) {
        show();
        const newState: State = {
          shown: +state.shown + 1,
          timestamp: new Date().getTime(),
        };
        localStorage.setItem(LOCAL_STORAGE_KEYS.DISCLAIMER, JSON.stringify(newState));
      }
    } catch (err) {
      show();
      const newState: State = {
        shown: 1,
        timestamp: new Date().getTime(),
      };
      localStorage.setItem(LOCAL_STORAGE_KEYS.DISCLAIMER, JSON.stringify(newState));
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, page]);

  return null;
};
