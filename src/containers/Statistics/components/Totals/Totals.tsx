import axios from 'axios';
import { observer } from 'mobx-react-lite';
import { useEffect, useState } from 'react';

import { AnimatingNumber } from 'components';
import { initialRequestState, WOWMAX_API_URL } from 'consts';
import { store } from 'store';
import { RequestState } from 'types';
import { addSeparators } from 'utils/helpers';

import * as S from './Totals.styles';

const UPDATE_MS = 10 * 1000; // 10 sec

type Data = {
  lifetimeVolumeUsd: number;
  lifetimeWallets: number;
  lifetimeSwaps: number;
  tokensCount: number;
  poolsCount: number;
  poolsTvlUsd: number;
};

export const Totals = observer(() => {
  const { isMobile, isTablet, t } = store.commonStore;
  const [state, setState] = useState<RequestState<Data>>(initialRequestState);

  const setPartialState = (newState: Partial<RequestState<Data>>) => {
    setState({ ...state, ...newState });
  };

  const fetch = async () => {
    if (state.isLoading) return;
    try {
      setPartialState({ isLoading: true });
      const response = await axios.get<Data>(`${WOWMAX_API_URL}/statistics/achievements`);
      setPartialState({ isLoading: false, isError: false, data: response.data });
    } catch (err) {
      console.log(err);
      setPartialState({ isLoading: false, isError: true });
    }
  };

  useEffect(() => {
    fetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const timer = setTimeout(fetch, UPDATE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.data]);

  const valueProps = {
    height: isMobile ? 40 : 60,
    fontSize: isMobile ? 24 : 40,
    align: isTablet ? 'center' : 'left',
  } as const;

  if (state.isError && !state.data) return null;

  return (
    <S.Root>
      <S.Block>
        <S.Caption>{t('Total Volume')}</S.Caption>
        <S.Value>
          <AnimatingNumber
            value={state.data ? state.data.lifetimeVolumeUsd.toFixed() : ''}
            formatFunction={(value) => `$${addSeparators(value, ',')}`}
            {...valueProps}
          />
        </S.Value>
      </S.Block>
      <S.Block>
        <S.Caption>{t('Total Users')}</S.Caption>
        <S.Value>
          <AnimatingNumber
            value={state.data ? String(state.data?.lifetimeWallets) : ''}
            formatFunction={(value) => addSeparators(value, ',')}
            {...valueProps}
          />
        </S.Value>
      </S.Block>
      <S.Block>
        <S.Caption>{t('Total Swaps')}</S.Caption>
        <S.Value>
          <AnimatingNumber
            value={state.data ? String(state.data?.lifetimeSwaps) : ''}
            formatFunction={(value) => addSeparators(value, ',')}
            {...valueProps}
          />
        </S.Value>
      </S.Block>
    </S.Root>
  );
});
