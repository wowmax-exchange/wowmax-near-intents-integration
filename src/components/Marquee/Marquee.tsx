import axios from 'axios';
import dayjs from 'dayjs';
import { observer } from 'mobx-react-lite';
import React, { useEffect, useRef, useState } from 'react';
import MarqueeComponent from 'react-fast-marquee';

import CloseIcon from 'assets/icons/close-small.svg';
import { chainById as chainByIdFromChainSwitcher } from 'components/ChainSwitcher/ChainSwitcher';
import { initialRequestState, WOWMAX_API_URL } from 'consts';
import { store } from 'store';
import { RequestState } from 'types';
import { StatsTransaction } from 'types/statistics';
import { bn } from 'utils/BigNumber';
import { cutHash, getScanUrl, toDollars } from 'utils/helpers';

import { chains } from './chains';
import * as S from './Marquee.styles';

const UPDATE_MS = 10 * 1000; // 10 sec

const MAX_SYMBOL_LENGTH = 8;

const MAX_TRANSACTIONS = 40;

const cutSymbol = (symbol: string) =>
  `${symbol.slice(0, MAX_SYMBOL_LENGTH)}${symbol.length > MAX_SYMBOL_LENGTH ? '...' : ''}`;

const chainById: Record<number, (typeof chains)[number]> = {};
Object.values(chains).forEach((c) => {
  chainById[c.chain.id] = c;
});

const isElementVisible = (el: Element) => {
  if (!el) return false;
  const rect = el.getBoundingClientRect();
  return (
    rect.right > 36 && rect.left < (window.innerWidth || document.documentElement.clientWidth) - 32
  );
};

const getVisibleNodes = (marqueeNode: HTMLDivElement) => {
  const initialList = marqueeNode.querySelectorAll(
    ':scope > :first-child .rfm-initial-child-container .rfm-child'
  );
  const shadowList = marqueeNode.querySelectorAll(':scope > :last-child .rfm-child');
  const visible = [];

  for (let i = 0; i < initialList.length; i++) {
    const initialNode = initialList[i];
    const isInitialVisible = isElementVisible(initialNode);
    const shadowNode = shadowList[i];
    const isShadowVisible = isElementVisible(shadowNode);
    visible[i] = isInitialVisible || isShadowVisible;
  }
  return visible;
};

export const PulsingDot = () => (
  <S.Dot>
    <span />
    <span />
  </S.Dot>
);

type ViewTransaction = StatsTransaction | null;

type Props = {
  isPaused: boolean;
  onHide: () => void;
};

export const Marquee = observer((props: Props) => {
  const { isPaused, onHide } = props;
  const { isMobile, t } = store.commonStore;
  const [state, setState] = useState<RequestState<ViewTransaction[]>>({
    ...initialRequestState,
    data: Array(MAX_TRANSACTIONS).fill(null),
  });
  const [lastNewestHash, setLastNewestHash] = useState<string | null>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  const setPartialState = (newState: Partial<RequestState<ViewTransaction[]>>) => {
    setState({ ...state, ...newState });
  };

  const fetch = async () => {
    if (state.isLoading) return;

    try {
      setPartialState({ isLoading: true });
      const response = await axios.get<StatsTransaction[]>(
        `${WOWMAX_API_URL}/statistics/transactions`
      );

      const lastNewestPosition =
        !!lastNewestHash && response.data.findIndex((tr) => tr.hash === lastNewestHash);

      // console.log('lastNewestPosition', lastNewestPosition);

      if (lastNewestPosition === 0) {
        setPartialState({ isLoading: false, isError: false });
        return;
      }

      const newTransactionsLength =
        lastNewestPosition !== false && lastNewestPosition !== -1
          ? lastNewestPosition
          : MAX_TRANSACTIONS;

      const prevData = state.data;
      const responseData = response.data.slice(0, newTransactionsLength);

      // console.log('responseData', [...responseData]);

      let newData: ViewTransaction[] = new Array(MAX_TRANSACTIONS).fill(null);

      if (prevData && marqueeRef.current) {
        const visible = getVisibleNodes(marqueeRef.current);
        let isVisibleStarted = false;

        // console.log('visible', visible);

        visible.forEach((isVisible, i) => {
          if (isVisible) {
            isVisibleStarted = true;
            newData[i] = prevData[i];
          } else {
            if (!isVisibleStarted) return;
            newData[i] = (responseData.shift() || null) as ViewTransaction;
          }
        });

        visible.forEach((isVisible, i) => {
          if (!responseData[0]) return;
          if (isVisible || newData[i]) return;
          newData[i] = responseData.shift() as ViewTransaction;
        });

        // console.log('oldData', [...(state.data || [])]);
        // console.log('newData', newData);
      } else {
        newData = response.data.slice(0, MAX_TRANSACTIONS);
      }
      setLastNewestHash(response.data[0].hash);
      setPartialState({ isLoading: false, isError: false, data: newData });
    } catch (err) {
      console.log(err);
      setPartialState({ isLoading: false, isError: true, data: [...(state.data || [])] });
    }
  };

  useEffect(() => {
    if (isPaused) return;
    fetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(() => fetch(), UPDATE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.data, isPaused]);

  return (
    <S.Root isPaused={isPaused}>
      <S.Left>
        <PulsingDot />
        <S.LeftText>{t('Transactions')}</S.LeftText>
      </S.Left>
      <MarqueeComponent pauseOnHover ref={marqueeRef} speed={isMobile ? 50 : 75} play={!isPaused}>
        {(state.data || []).map((tr, i) => {
          return (
            <S.Transaction key={tr?.hash || i} isEmpty={!tr}>
              {tr && (
                <>
                  <S.ChainLogo makeWhite={!chainById[tr.chainID]}>
                    {chainById[tr.chainID]?.Logo || chainByIdFromChainSwitcher[tr.chainID]?.Logo}
                  </S.ChainLogo>
                  <S.Value>
                    {toDollars(
                      bn(tr.tokenIn.amountWei)
                        .fromDecimals(tr.tokenIn.decimals)
                        .mul(tr.tokenIn.price),
                      {
                        separator: ',',
                      }
                    )}
                  </S.Value>
                  <S.Symbols>
                    {cutSymbol(tr.tokenIn.symbol)}/{cutSymbol(tr.tokenOut.symbol)}
                  </S.Symbols>
                  <S.HashLink
                    href={getScanUrl(`/tx/${tr.hash}`, tr.chainID)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {cutHash(tr.hash, 3)}
                  </S.HashLink>
                  <S.Time>{dayjs(tr.time).format('HH:mm:ss')}</S.Time>
                </>
              )}
            </S.Transaction>
          );
        })}
      </MarqueeComponent>
      <S.HideButton onClick={onHide}>
        <CloseIcon />
      </S.HideButton>
    </S.Root>
  );
});
