import { observer } from 'mobx-react-lite';
import { useState, useMemo, useEffect, MouseEvent, useRef } from 'react';
import { Address, isAddress } from 'viem';

import BackIcon from 'assets/icons/arrow-back.svg';
import ClearIcon from 'assets/icons/close-small.svg';
import RemoveIcon from 'assets/icons/close-small2.svg';
import PinIcon from 'assets/icons/pin.svg';
import SearchIcon from 'assets/icons/search.svg';
import SettingIcon from 'assets/icons/settings.svg';
import { CardDivider, Modal, TokenLogo } from 'components';
import { IS_TELEGRAM_APP, TOKEN_BY_ADDRESS, WETH_SUPPORTED_CHAINS } from 'consts';
import { store } from 'store';
import { bn } from 'utils/BigNumber';
import { cutTokenSymbol, cutTokenName, toDollars, getBalance } from 'utils/helpers';

import * as S from './TokenSelect.styles';
import { TokenSelectSettings } from './TokenSelectSettings';
import { TokenSearch } from '../TokenSearch/TokenSearch';

export const TokenSelectModal = observer(() => {
  const { chainId, balances, wrappedNativeToken } = store.web3Store;
  const {
    tokens,
    prices,
    fixedTokens,
    customTokens,
    addFixedToken,
    removeFixedToken,
    isMobile,
    t,
  } = store.commonStore;
  const { isTokenSelectOpen, tokenSelectField, closeTokenSelect, selectToken } = store.swapStore;

  const [value, setValue] = useState('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  let excludeTokens: Address[] | undefined;

  if (tokenSelectField === 'out') {
    excludeTokens = WETH_SUPPORTED_CHAINS.includes(chainId)
      ? undefined
      : [wrappedNativeToken.address];
  }

  useEffect(() => {
    if (!isTokenSelectOpen) {
      setTimeout(() => setValue(''), 600);
    }
  }, [isTokenSelectOpen]);

  useEffect(() => {
    if (customTokens.length === 0) {
      setIsSettingsOpen(false);
    }
  }, [customTokens]);

  const viewTokens = useMemo(() => {
    return tokens
      .filter((t) => !excludeTokens?.includes(t.address))
      .filter((t) => (t.address + t.symbol + t.name).toLowerCase().includes(value.toLowerCase()))
      .map((t) => {
        const balance = getBalance(balances, t.address);
        const balanceHuman = balance && bn(balance).fromDecimals(t.decimals).toString();
        const price = prices[t.address];
        const balanceDollars = price && balanceHuman && bn(balanceHuman).mul(price).toString();
        const fixedIndex = fixedTokens.indexOf(t.address);
        const isFixed = fixedIndex !== -1;

        return {
          ...t,
          balance,
          balanceHuman,
          price,
          balanceDollars,
          fixedIndex,
          isFixed,
        };
      })
      .sort((a, b) => {
        let aBalance = a.balanceDollars && a.balanceDollars !== '0' && a.balanceDollars;
        let bBalance = b.balanceDollars && b.balanceDollars !== '0' && b.balanceDollars;
        if (aBalance && bBalance) return bn(aBalance).gt(bBalance) ? -1 : 1;
        if (aBalance) return -1;
        if (bBalance) return 1;

        aBalance = a.balance && a.balance !== '0' && a.balance;
        bBalance = b.balance && b.balance !== '0' && b.balance;
        if (aBalance && bBalance) return bn(aBalance).gt(bBalance) ? -1 : 1;
        if (aBalance) return -1;
        if (bBalance) return 1;

        if (a.isFixed && !b.isFixed) return -1;
        if (b.isFixed && !a.isFixed) return 1;
        if (a.isFixed && b.isFixed) return a.fixedIndex - b.fixedIndex;
        if (a.tags?.includes('native')) return -1;
        if (b.tags?.includes('native')) return 1;
        return a.name.toLowerCase() > b.name.toLowerCase() ? 1 : -1;
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tokenSelectField, balances, fixedTokens, prices, tokens, value]);

  const handleFixButtonClick = (
    ev: MouseEvent<HTMLButtonElement>,
    tokenAddress: Address,
    isActive: boolean
  ) => {
    ev.stopPropagation();
    if (isActive) {
      removeFixedToken(tokenAddress);
    } else {
      addFixedToken(tokenAddress);
    }
  };

  const shouldSearchToken =
    viewTokens.length === 0 &&
    isAddress(value) &&
    !excludeTokens?.includes(value) &&
    value.toLowerCase() !== '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE'.toLowerCase(); // native on backend

  const isSwipeable = isMobile && !IS_TELEGRAM_APP ? true : false;

  const handleClose = () => {
    closeTokenSelect();
    setTimeout(() => {
      setIsSettingsOpen(false);
    }, 500);
  };

  const handleSelect = (address: Address) => {
    selectToken(tokenSelectField, address);
    handleClose();
  };

  const handleClear = () => {
    setValue('');
    inputRef.current?.focus();
  };

  return (
    <Modal
      isOpen={isTokenSelectOpen}
      onRequestClose={handleClose}
      maxWidth={480}
      isSwipeable={isSwipeable}
    >
      <S.SettingsButton
        onClick={() => setIsSettingsOpen(!isSettingsOpen)}
        hidden={customTokens.length === 0}
        isModalSwipeable={isSwipeable}
      >
        {isSettingsOpen ? <BackIcon /> : <SettingIcon />}
      </S.SettingsButton>
      <S.ModalContent hidden={isSettingsOpen}>
        <S.Title>{t('Select token')}</S.Title>
        <S.InputWrapper>
          <S.InputSearchIcon>
            <SearchIcon />
          </S.InputSearchIcon>
          <S.Input
            ref={inputRef}
            value={value}
            onChange={(ev) => setValue(ev.target.value)}
            placeholder={t('Search name or paste address') as string}
            autoFocus
          />
          <S.InputClearButton hidden={value === ''} onClick={handleClear}>
            <ClearIcon />
          </S.InputClearButton>
        </S.InputWrapper>
        {shouldSearchToken && (
          <>
            <CardDivider />
            <TokenSearch address={value} onImport={handleSelect} />
          </>
        )}
        {fixedTokens.length !== 0 && (
          <S.FixedTokens hidden={shouldSearchToken}>
            {fixedTokens
              .filter((address) => !excludeTokens?.includes(address))
              .map((address) => {
                const token = TOKEN_BY_ADDRESS[chainId][address];
                if (!token) return null;
                return (
                  <S.FixedToken key={address} onClick={() => handleSelect(address)}>
                    <TokenLogo token={token} size={24} />
                    <span>{cutTokenSymbol(token.symbol, 20)}</span>
                    <S.FixedTokenRemove onClick={(ev) => handleFixButtonClick(ev, address, true)}>
                      <RemoveIcon />
                    </S.FixedTokenRemove>
                  </S.FixedToken>
                );
              })}
          </S.FixedTokens>
        )}
        <CardDivider hidden={shouldSearchToken} />

        <S.TokensWrapper fixedTokensNumber={fixedTokens.length} hidden={viewTokens.length === 0}>
          <S.Tokens>
            {viewTokens.map((t) => {
              return (
                <S.Token key={t.address} onClick={() => handleSelect(t.address)}>
                  <TokenLogo token={t} size={40} />
                  <S.TokenTexts>
                    <S.TokenName>{cutTokenName(t.name)}</S.TokenName>
                    <S.TokenAmount>
                      {t.balance && bn(t.balance).toView(t.decimals)} {cutTokenSymbol(t.symbol, 20)}
                    </S.TokenAmount>
                  </S.TokenTexts>
                  <S.TokenDollars>
                    {t.balanceDollars &&
                      t.balanceDollars !== '0' &&
                      toDollars(t.balanceDollars, { withTilde: false })}
                  </S.TokenDollars>
                  <S.FixButton
                    isActive={t.isFixed}
                    onClick={(ev) => handleFixButtonClick(ev, t.address, t.isFixed)}
                  >
                    <PinIcon />
                  </S.FixButton>
                </S.Token>
              );
            })}
          </S.Tokens>
        </S.TokensWrapper>

        {viewTokens.length === 0 && !shouldSearchToken && <S.Message>No tokens found</S.Message>}
      </S.ModalContent>

      {isSettingsOpen && <TokenSelectSettings />}
    </Modal>
  );
});
