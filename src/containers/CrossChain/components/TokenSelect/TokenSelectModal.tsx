import { observer } from 'mobx-react-lite';
import { useState, useEffect } from 'react';
import { Address, zeroAddress } from 'viem';

import ArrowIcon from 'assets/icons/arrow-down.svg';
import ClearIcon from 'assets/icons/close-small.svg';
import SearchIcon from 'assets/icons/search.svg';
import { Modal } from 'components';
import { CROSS_CHAIN_EVM_CHAINS } from 'consts/crossChain';
import { useBalances } from 'hooks';
import { useBitcoinBalances, useTronBalances } from 'hooks/crossChain';
import { useSolanaBalances } from 'hooks/crossChain/useSolanaBalances';
import { store } from 'store';
import { ChainId } from 'types/crossChain';
import { bn } from 'utils/BigNumber';
import { cutAnyAddress, getBalance, isDefined, toDollars } from 'utils/helpers';

import * as S from './TokenSelect.styles';
import { ChainLogo, TokenLogo } from '..';

export const TokenSelectModal = observer(() => {
  const { account: evmAccount, balancesMap } = store.web3Store;
  const { isMobile, t } = store.commonStore;
  const {
    account,
    isTokenSelectOpen,
    tokenSelectField,
    tokens,
    assetIn,
    assetOut,
    chainsIn,
    chainsOut,
    chainsMap,
    recipient,
    closeTokenSelect,
    selectToken,
  } = store.crossChainStore;
  const { balances: tronBalances } = store.tronStore;
  const { balances: bitcoinBalances } = store.bitcoinStore;
  const { balances: solanaBalances } = store.solanaStore;

  const [selectedChainId, setSelectedChainId] = useState<ChainId | null>(null);
  const [value, setValue] = useState('');
  const [isChainsOpenState, setIsChainsOpen] = useState(false);

  const isIn = tokenSelectField === 'in';
  const chains = isIn ? chainsIn : chainsOut;
  const asset = isIn ? assetIn : assetOut;

  const selectedChain = selectedChainId ? chainsMap[selectedChainId] : null;
  const evmChainId = selectedChainId ? CROSS_CHAIN_EVM_CHAINS[selectedChainId]?.id : null;
  const showBalanceOut = !isIn && !!evmChainId && recipient === evmAccount;

  const tokensBySelectedChain = tokens?.filter((t) => {
    if (t.blockchain !== selectedChainId) return false;
    if (isIn && t.noContractBug) return false;
    if (isIn && t.blockchain === 'btc' && !t.isNative) return false;
    return true;
  });
  const isChainsOpen = isChainsOpenState || !selectedChain;

  const tokensForBalances =
    (isIn || showBalanceOut) && tokensBySelectedChain
      ? tokensBySelectedChain
          ?.map((t) => (t.isNative ? zeroAddress : t.contractAddress))
          .filter(isDefined)
      : [];

  const isEvm = (isIn || showBalanceOut) && !!evmChainId;
  const isTron = isIn && selectedChainId === 'tron';
  const isBitcoin = isIn && selectedChainId === 'btc';
  const isSolana = isIn && selectedChainId === 'sol';

  useBalances({
    chainId: evmChainId || undefined,
    tokens: isEvm ? (tokensForBalances as Address[]) : [],
    enabled: isEvm && isTokenSelectOpen,
  });
  useTronBalances({
    tokens: isTron ? tokensForBalances : [],
    enabled: isTron && isTokenSelectOpen,
  });
  useBitcoinBalances({
    enabled: isBitcoin && isTokenSelectOpen,
  });
  useSolanaBalances({
    tokens: isSolana ? tokensForBalances : [],
    enabled: isSolana && isTokenSelectOpen,
  });

  useEffect(() => {
    setSelectedChainId(asset?.blockchain || null);
  }, [asset]);

  useEffect(() => {
    setValue('');
  }, [selectedChainId]);

  const getBalanceInDollars = (t: NonNullable<typeof tokens>[number]) => {
    if (isIn && !account) return 0;
    if (!isIn && !showBalanceOut) return 0;
    const tokenAddress = t.isNative ? zeroAddress : t.contractAddress;
    if (!tokenAddress) return 0;
    let balance: string | undefined;

    if (isEvm && evmChainId) {
      balance = getBalance(balancesMap[evmChainId], tokenAddress.toLowerCase() as Address);
    } else if (isTron) {
      balance = tronBalances[tokenAddress];
    } else if (isBitcoin) {
      balance = bitcoinBalances[tokenAddress];
    } else if (isSolana) {
      balance = solanaBalances[tokenAddress];
    }
    if (!balance) return 0;
    return bn(balance).fromDecimals(t.decimals).mul(t.price).toNumber();
  };

  const tokensView = tokensBySelectedChain
    ?.filter((t) => {
      if (value === '') return true;
      const searchString = (t.symbol + t.contractAddress).toLowerCase();
      return searchString.includes(value.toLowerCase());
    })
    .map((t) => ({
      ...t,
      balanceDollars: getBalanceInDollars(t),
    }))
    .sort((a, b) => {
      if (a.isNative) return -1;
      if (b.isNative) return 1;
      if (a.balanceDollars && b.balanceDollars) return b.balanceDollars - a.balanceDollars;
      if (a.balanceDollars) return -1;
      if (b.balanceDollars) return 1;
      return a.symbol.toUpperCase() > b.symbol.toUpperCase() ? 1 : -1;
    });

  const handleClose = () => {
    const selectedChainId = asset?.blockchain;
    closeTokenSelect();
    setTimeout(() => {
      setSelectedChainId(selectedChainId || null);
    }, 500);
  };

  const handleSelect = (tokenId: string) => {
    selectToken(tokenSelectField, tokenId);
    closeTokenSelect();
  };

  const handleClear = () => {
    setValue('');
  };

  const noTokensFound = !!value && !!tokensView && tokensView.length === 0;

  return (
    <Modal isOpen={isTokenSelectOpen} onRequestClose={handleClose} maxWidth={680}>
      <S.ModalContent isChainsOpen={isChainsOpen}>
        <S.ChainsSection>
          <S.Title>{t('Select network')}</S.Title>
          <S.MobileSelectedChain
            isOpen={isChainsOpen}
            onClick={() => setIsChainsOpen(!isChainsOpen)}
          >
            {selectedChain ? (
              <>
                <S.ChainLogo>
                  <ChainLogo chainId={selectedChain.id} size={isMobile ? 26 : 28} />
                </S.ChainLogo>
                <S.ChainName>{selectedChain.name || selectedChain.id}</S.ChainName>
              </>
            ) : (
              <S.ChainName>{t('Select network')}</S.ChainName>
            )}
            <ArrowIcon />
          </S.MobileSelectedChain>
          <S.ChainsWrapper>
            <S.Chains>
              {chains.map((c) => (
                <S.Chain
                  key={c.id}
                  isSelected={c.id === selectedChainId}
                  onClick={() => {
                    setSelectedChainId(c.id);
                    setIsChainsOpen(false);
                  }}
                >
                  <S.ChainLogo>
                    <ChainLogo chainId={c.id} size={isMobile ? 24 : 28} />
                  </S.ChainLogo>
                  <S.ChainName>{c.name || c.id}</S.ChainName>
                  <S.SelectedIcon />
                </S.Chain>
              ))}
            </S.Chains>
          </S.ChainsWrapper>
        </S.ChainsSection>
        <S.SectionsDivider />
        <S.TokensSection>
          <S.Title>{t('Select token')}</S.Title>
          <S.InputWrapper
            hideOnMobile={!!tokensBySelectedChain && tokensBySelectedChain.length <= 5}
          >
            <S.InputSearchIcon>
              <SearchIcon />
            </S.InputSearchIcon>
            <S.Input
              value={value}
              onChange={(ev) => setValue(ev.target.value)}
              placeholder={t('Search name or paste address') as string}
            />
            <S.InputClearButton hidden={value === ''} onClick={handleClear}>
              <ClearIcon />
            </S.InputClearButton>
          </S.InputWrapper>
          <S.TokensDivider />

          <S.TokensWrapper hidden={noTokensFound}>
            <S.Tokens>
              {tokensView?.map((t) => {
                return (
                  <S.Token
                    key={t.assetId}
                    isSelected={t.assetId === asset?.assetId}
                    onClick={() => handleSelect(t.assetId)}
                  >
                    <TokenLogo token={t} size={40} />
                    <S.TokenTexts>
                      <S.TokenName>{t.symbol}</S.TokenName>
                      {t.contractAddress && (
                        <S.TokenAddress>{cutAnyAddress(t.contractAddress, 8)}</S.TokenAddress>
                      )}
                    </S.TokenTexts>
                    {!!t.balanceDollars && (
                      <S.TokenDollars>
                        {toDollars(t.balanceDollars, { withTilde: false })}
                      </S.TokenDollars>
                    )}
                    <S.TokenSelectedIcon />
                  </S.Token>
                );
              })}
            </S.Tokens>
          </S.TokensWrapper>

          {noTokensFound && <S.Message>{t('No tokens found')}</S.Message>}
        </S.TokensSection>
      </S.ModalContent>
    </Modal>
  );
});
