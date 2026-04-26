import { useState, useEffect } from 'react';
import { sha256 } from 'viem';

import ResetIcon from 'assets/icons/close-small2.svg';
import { LOCAL_STORAGE_KEYS } from 'consts';
import { useDebounce } from 'hooks';
import { store } from 'store';

import * as S from './Password.styles';

const PASSWORD_HASH = '0x01e1b8d7882d4802f0c97f3bba1a42c114507ece27567b7e5ac84b135e0791ae';

export const Password = () => {
  const { login } = store.ctStatsStore;
  const [value, setValue] = useState('');
  const [isError, setIsError] = useState(false);
  const debouncedValue = useDebounce(value);

  useEffect(() => {
    setIsError(false);
  }, [value]);

  useEffect(() => {
    if (!debouncedValue) {
      setIsError(false);
    } else if (sha256(debouncedValue.toLowerCase() as `0x${string}`) === PASSWORD_HASH) {
      localStorage.setItem(LOCAL_STORAGE_KEYS.HAS_STATS_AUTH, '1');
      login();
    } else {
      setIsError(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValue]);

  return (
    <S.Root>
      <S.Title>Copy Trading Statistics</S.Title>
      <S.InputWrapper>
        <S.Input
          value={value}
          onChange={(ev) => setValue(ev.target.value)}
          isError={isError}
          placeholder="Enter password"
          autoFocus
        />
        <S.ResetButton hidden={!value} onClick={() => setValue('')}>
          <ResetIcon />
        </S.ResetButton>
      </S.InputWrapper>
      {isError && <S.ErrorMessage>Invalid password</S.ErrorMessage>}
    </S.Root>
  );
};
