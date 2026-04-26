import { Tooltip } from '@mui/material';
import { observer } from 'mobx-react-lite';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { NumericFormat } from 'react-number-format';
import { Address, zeroAddress } from 'viem';

import FlipTokensIcon from 'assets/icons/arrow-flip.svg';
import PinIcon from 'assets/icons/pin.svg';
import WalletIcon from 'assets/icons/wallet.svg';
import { CopyButton } from 'components';
import { PRICE_IMPACT_GRADES } from 'consts';
import { GAS, SUPPORTED_NOT_EVM, SupportedNotEvm } from 'consts/crossChain';
import { useBalances, useDebounce } from 'hooks';
import { useBitcoin, useEVM, useSolana, useTron } from 'hooks/crossChain';
import { store } from 'store';
import { DataByChainType } from 'types/crossChain';
import { bn } from 'utils/BigNumber';
import {
  addSeparators,
  cutAddress,
  cutAnyAddress,
  cutTokenSymbol,
  getBalance,
  getScanUrl,
  toDollars,
} from 'utils/helpers';

import {
  BitcoinButton,
  ChainLogo,
  SolanaButton,
  SwapDetails,
  TokenSelect,
  TokenSelectModal,
  TronButton,
} from './components';
import * as S from './CrossChain.styles';

type ChainType = 'evm' | SupportedNotEvm;

export const CrossChain = observer(() => {
  const { account: evmAccount, balancesMap } = store.web3Store;
  const { requestingChainId, t } = store.commonStore;
  const { setIsCrossChain } = store.swapStore;
  const {
    account,
    value,
    setValue,
    isNoValue,
    exactIn,
    setExactIn,
    assetIn,
    assetOut,
    chainIn,
    evmChainId,
    chainOut,
    chainOutId,
    amountInView,
    amountOutView,
    flipTokens,
    recipient,
    setRecipient,
    quoteResponse,
    quote,
    fetchQuote,
    tokensResponse,
    priceImpact,
    isSubmitting,
    isWaiting,
    isSwapping,
    setIsSubmitting,
    openTokenSelect,
    submitHash,
  } = store.crossChainStore;

  const chainType = SUPPORTED_NOT_EVM.includes(assetIn?.blockchain as SupportedNotEvm)
    ? (assetIn?.blockchain as SupportedNotEvm) || 'evm'
    : 'evm';

  const dataMap: Record<ChainType, DataByChainType> = {
    evm: useEVM(),
    tron: useTron(),
    btc: useBitcoin(),
    sol: useSolana(),
  };

  const { handleConnectClick, balanceIn, swap } = dataMap[chainType];

  const isInsufficientBalance = !!quote && bn(quote.amountIn).gt(balanceIn);
  const gas = assetIn && assetIn.isNative && account ? GAS[assetIn.blockchain] || 0 : 0;
  const isInsufficientBalanceForGas =
    !!(gas && quote && assetIn) &&
    bn(quote.amountIn).add(bn(gas).toDecimals(assetIn.decimals)).gt(balanceIn);

  const showBalanceOut = recipient === evmAccount;
  const tokenOutAddress =
    assetOut && chainOutId
      ? ((assetOut.isNative ? zeroAddress : assetOut.contractAddress) as Address)
      : null;

  useBalances({
    chainId: chainOutId,
    tokens: tokenOutAddress ? [tokenOutAddress] : [],
    refetchIntervalSec: 60,
    enabled: showBalanceOut && !isSubmitting,
  });
  const balanceOut = chainOutId ? getBalance(balancesMap[chainOutId], tokenOutAddress) || '0' : '0';

  const [inputInValue, setInputInValue] = useState('');
  const [inputOutValue, setInputOutValue] = useState('');
  const debouncedValueIn = useDebounce(inputInValue);
  const debouncedValueOut = useDebounce(inputOutValue);

  const isPriceImpactHigh = !!priceImpact && priceImpact >= PRICE_IMPACT_GRADES.warning;
  const isPriceImpactDanger = !!priceImpact && priceImpact >= PRICE_IMPACT_GRADES.danger;

  useEffect(() => {
    if (!exactIn) return;
    const value = debouncedValueIn.replaceAll(' ', '');
    setValue(value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValueIn]);

  useEffect(() => {
    if (exactIn) return;
    const value = debouncedValueOut.replaceAll(' ', '');
    setValue(value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedValueOut]);

  useEffect(() => {
    if (exactIn) {
      setInputInValue(addSeparators(value));
    } else {
      setInputOutValue(addSeparators(value));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  useEffect(() => {
    if (!exactIn) {
      setInputInValue(amountInView || '');
    }
  }, [amountInView, exactIn]);

  useEffect(() => {
    if (exactIn) {
      setInputOutValue(amountOutView || '');
    }
  }, [amountOutView, exactIn]);

  const handleInputInChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    setInputInValue(ev.target.value);
    setExactIn(true);
  };

  const handleInputOutChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    setInputOutValue(ev.target.value);
    setExactIn(false);
  };

  const handleMaxClick = () => {
    if (!assetIn) return;
    const available = bn(balanceIn).fromDecimals(assetIn.decimals).minus(gas);
    const value = bn.maximum(available, 0).toString();
    setValue(value);
    setExactIn(true);
  };

  const handleSwapClick = async () => {
    setTimeout(() => setIsSubmitting(true), 0);
    const quoteResponse = await fetchQuote({ isUpdating: true, dry: false });
    if (!quoteResponse) {
      setTimeout(() => setIsSubmitting(false), 0);
      return;
    }
    const response = await swap(quoteResponse);
    if (!response) return;
    const { txHash, depositAddress } = response;
    submitHash({ txHash, depositAddress });
  };

  const buttons: Record<SupportedNotEvm, React.ReactNode> = {
    tron: <TronButton />,
    btc: <BitcoinButton />,
    sol: <SolanaButton />,
  };

  return (
    <>
      <S.Block>
        {assetIn?.blockchain ? buttons[assetIn.blockchain as SupportedNotEvm] : null}
        <S.BlockHeader>
          {chainIn ? (
            <S.Chain onClick={() => openTokenSelect('in')} disabled={isSwapping}>
              <ChainLogo chainId={chainIn.id} size={20} />
              <span>{chainIn.name || chainIn.id}</span>
            </S.Chain>
          ) : (
            <S.BlockTitle>{t('From')}</S.BlockTitle>
          )}
          {assetIn && (
            <S.Balance>
              <span>
                {t('Balance')}: {bn(balanceIn).toView(assetIn.decimals)}
              </span>
              <S.MaxButton onClick={handleMaxClick} disabled={isSubmitting}>
                <span>{t('Max')}</span>
              </S.MaxButton>
            </S.Balance>
          )}
        </S.BlockHeader>
        <S.TokenLine>
          <S.TokenSelectWrapper>
            <TokenSelect field="in" />
          </S.TokenSelectWrapper>
          <NumericFormat
            value={inputInValue}
            onChange={handleInputInChange}
            inputMode="decimal"
            placeholder="0"
            thousandSeparator=" "
            allowNegative={false}
            allowedDecimalSeparators={['.', ',']}
            customInput={S.TokenInput}
            isWarning={exactIn && isPriceImpactDanger}
            disabled={isSubmitting}
          />
          {exactIn && value && (
            <Tooltip title={t('Exact input')}>
              <S.Pin>
                <PinIcon />
              </S.Pin>
            </Tooltip>
          )}
        </S.TokenLine>
        <S.TokenSubLine>
          {assetIn && (
            <S.TokenAddress>
              {assetIn.isNative && <S.TokenLink as="div">Native</S.TokenLink>}
              {assetIn.contractAddress && (
                <>
                  <S.TokenLink
                    href={
                      evmChainId ? getScanUrl(`/token/${assetIn.contractAddress}`, evmChainId) : ''
                    }
                    target="_blank"
                    rel="noreferrer noopener"
                    as={evmChainId ? 'a' : 'div'}
                  >
                    {cutAnyAddress(assetIn.contractAddress)}
                  </S.TokenLink>
                  <S.TokenCopy>
                    {assetIn.contractAddress && (
                      <CopyButton
                        copyText={assetIn.contractAddress}
                        successText={t('Address copied') as string}
                      />
                    )}
                  </S.TokenCopy>
                </>
              )}
            </S.TokenAddress>
          )}
          <S.TokenValueInDollars>
            {!!quote?.amountInUsd && toDollars(quote.amountInUsd)}
          </S.TokenValueInDollars>
        </S.TokenSubLine>
      </S.Block>
      <S.FlipTokensButton onClick={flipTokens} disabled={isSwapping}>
        <FlipTokensIcon />
      </S.FlipTokensButton>
      <S.Block>
        <S.BlockHeader>
          {chainOut ? (
            <S.Chain onClick={() => openTokenSelect('out')} disabled={isSwapping}>
              <ChainLogo chainId={chainOut.id} size={20} />
              <span>{chainOut.name || chainOut.id}</span>
            </S.Chain>
          ) : (
            <S.BlockTitle>{t('To')}</S.BlockTitle>
          )}
          {showBalanceOut && assetOut && (
            <S.Balance>
              <span>
                {t('Balance')}: {bn(balanceOut).toView(assetOut.decimals)}
              </span>
            </S.Balance>
          )}
        </S.BlockHeader>
        <S.TokenLine>
          <S.TokenSelectWrapper>
            <TokenSelect field="out" />
          </S.TokenSelectWrapper>
          <NumericFormat
            value={inputOutValue}
            onChange={handleInputOutChange}
            inputMode="decimal"
            placeholder="0"
            thousandSeparator=" "
            allowNegative={false}
            allowedDecimalSeparators={['.', ',']}
            customInput={S.TokenInput}
            isWarning={!exactIn && isPriceImpactDanger}
            disabled={isSubmitting}
          />
          {!exactIn && value && (
            <Tooltip title={t('Exact output')}>
              <S.Pin>
                <PinIcon />
              </S.Pin>
            </Tooltip>
          )}
        </S.TokenLine>
        <S.TokenSubLine>
          {assetOut && (
            <S.TokenAddress>
              {assetOut.isNative && <S.TokenLink as="div">Native</S.TokenLink>}
              {assetOut.contractAddress && (
                <>
                  <S.TokenLink
                    href={
                      chainOutId ? getScanUrl(`/token/${assetOut.contractAddress}`, chainOutId) : ''
                    }
                    target="_blank"
                    rel="noreferrer noopener"
                    as={chainOutId ? 'a' : 'div'}
                  >
                    {cutAnyAddress(assetOut.contractAddress)}
                  </S.TokenLink>
                  <S.TokenCopy>
                    {assetOut.contractAddress && (
                      <CopyButton
                        copyText={assetOut.contractAddress}
                        successText={t('Address copied') as string}
                      />
                    )}
                  </S.TokenCopy>
                </>
              )}
            </S.TokenAddress>
          )}
          <S.TokenValueInDollars>
            {!!quote?.amountOutUsd && toDollars(quote.amountOutUsd)}
          </S.TokenValueInDollars>
        </S.TokenSubLine>
      </S.Block>
      <S.Recipient>
        <S.RecipientHeader>
          <S.RecipientText>{t('Enter recipient')}</S.RecipientText>
          {evmAccount && chainOut?.isEVM && (
            <S.RecipientButton onClick={() => setRecipient(evmAccount)}>
              <span>
                {t('Apply')} {cutAddress(evmAccount)}
              </span>
            </S.RecipientButton>
          )}
        </S.RecipientHeader>
        <S.RecipientInputWrapper>
          <WalletIcon />
          <S.RecipientInput
            value={recipient}
            onChange={(ev) => setRecipient(ev.target.value.replace(' ', ''))}
            isWarning={!!account && !!assetIn && !!assetOut && !isNoValue && !recipient}
          />
        </S.RecipientInputWrapper>
      </S.Recipient>
      <S.SwapDetailsWrapper hidden={!quote}>
        <SwapDetails />
      </S.SwapDetailsWrapper>
      {!!priceImpact && isPriceImpactHigh && (
        <S.Message type={isPriceImpactDanger ? 'danger' : 'warning'}>
          {t(isPriceImpactDanger ? 'Price impact is too high' : 'Price impact is high')}
          <span style={{ marginLeft: 'auto' }}>{priceImpact.toFixed(2)}%</span>
        </S.Message>
      )}
      {evmChainId && assetIn?.blockchain === assetOut?.blockchain && (
        <S.Message type={'warning'}>
          <span>
            {t(`You selected the same network.`)}{' '}
            {chainIn?.isWowmaxSupported &&
              assetIn &&
              assetOut &&
              t(`For a better experience, please use {{wowmaxSwap}} instead.`, {
                wowmaxSwap: (
                  <Link
                    href={`/swap/${evmChainId}/${
                      assetIn.isNative ? zeroAddress : assetIn.contractAddress
                    }/${assetOut.isNative ? zeroAddress : assetOut.contractAddress}`}
                    onClick={() => setIsCrossChain(false)}
                  >
                    WOWMAX Swap
                  </Link>
                ),
              })}
          </span>
        </S.Message>
      )}
      <S.ButtonWrapper>
        {(() => {
          if (!account) {
            return (
              <S.Button onClick={handleConnectClick}>
                <S.WalletIcon /> {t('Connect wallet')}
              </S.Button>
            );
          }

          if (requestingChainId) {
            return (
              <S.Button disabled isLoading>
                ...{t('Network switching')}
              </S.Button>
            );
          }

          if (isSubmitting && quoteResponse.isLoading) {
            return (
              <S.Button disabled isLoading>
                ...{t('Loading')}
              </S.Button>
            );
          }

          if (isSubmitting) {
            return (
              <S.Button disabled isLoading>
                ...{t('Submitting')}
              </S.Button>
            );
          }

          if (isWaiting) {
            return (
              <S.Button disabled isLoading>
                ...{t('Waiting for confirmation')}
              </S.Button>
            );
          }

          if (
            (quoteResponse.isLoading && !quoteResponse.data) ||
            (tokensResponse.isLoading && !tokensResponse.data)
          ) {
            return (
              <S.Button disabled isLoading>
                ...{t('Loading')}
              </S.Button>
            );
          }

          if (!assetIn || !assetOut) {
            return <S.Button disabled>{t('Select tokens')}</S.Button>;
          }

          if (isNoValue) {
            return <S.Button disabled>{t('Enter amount')}</S.Button>;
          }

          if (!recipient) {
            return <S.Button disabled>{t('Enter recipient')}</S.Button>;
          }

          if (isInsufficientBalance) {
            return <S.Button disabled>{t('Insufficient balance')}</S.Button>;
          }

          if (isInsufficientBalanceForGas) {
            return <S.Button disabled>{t('Insufficient balance for gas fee')}</S.Button>;
          }

          if (quoteResponse.isError || tokensResponse.isError) {
            return <S.Button disabled>{t('Error')}</S.Button>;
          }

          if (quoteResponse.data === null || tokensResponse.data === null) {
            return <S.Button disabled></S.Button>;
          }

          if (quote?.amountOut === '0') {
            return (
              <S.Button disabled>
                {cutTokenSymbol(assetOut.symbol)} {t('output is 0')}
              </S.Button>
            );
          }

          return (
            <S.Button onClick={handleSwapClick}>
              {t(isPriceImpactHigh ? 'Swap anyway' : 'Swap')}
            </S.Button>
          );
        })()}
      </S.ButtonWrapper>

      <TokenSelectModal />
    </>
  );
});
