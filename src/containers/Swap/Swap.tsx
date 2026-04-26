import axios from 'axios';
import { observer } from 'mobx-react-lite';
import { useEffect, useState } from 'react';
import { NumericFormat } from 'react-number-format';
import { toast } from 'react-toastify';
import { Address, maxUint256 } from 'viem';

import FlipTokensIcon from 'assets/icons/arrow-flip.svg';
import { AnimatingNumber, Checkbox, Copy, CopyButton } from 'components';
import {
  ROUTER_ADDRESSES,
  PRICE_IMPACT_GRADES,
  WOWMAX_API_URL,
  NETWORK_SWITCH_DELAY,
} from 'consts';
import {
  useApprove,
  useBalances,
  useDebounce,
  useHandleConnectClick,
  useIsWrongNetwork,
  useRouterChangedNotification,
  useSwap,
  useSwitchChain,
  useTokenAllowance,
  useWrapUnwrap,
} from 'hooks';
import { store } from 'store';
import { WowmaxSwapData } from 'types/aggregation';
import { bn } from 'utils/BigNumber';
import {
  addSeparators,
  cutAddress,
  cutTokenSymbol,
  getBalance,
  getScanUrl,
  isDefined,
  toDollars,
  wait,
} from 'utils/helpers';
import { logError } from 'utils/sentry';

import { RoutingModal, SwapDetails, TokenSelect, TokenSelectModal } from './components';
import * as S from './Swap.styles';

export const Swap = observer(() => {
  const { account, chainId, balances } = store.web3Store;
  const { isMobile, requestingChainId, tokens, t } = store.commonStore;
  const {
    value,
    setValue,
    isNoValue,
    tokenIn,
    tokenOut,
    amountOut,
    amountOutView,
    inputInDollars,
    outputInDollars,
    flipTokens,
    wowmaxResult,
    hasPMMInRoutes,
    openSettings,
    settings,
    isTokenSelectOpen,
    isWrapUnwrap,
    isSwapping,
    isApproving,
    setIsSwapping,
    setIsApproving,
  } = store.swapStore;
  const { referrer } = store.gamingStore;

  const isFirstBalancesCall = Object.values(balances).length < 2;
  useBalances({
    chainId,
    tokens:
      isFirstBalancesCall || isTokenSelectOpen
        ? tokens.map((t) => t.address)
        : [tokenIn?.address, tokenOut?.address].filter(isDefined),
    refetchIntervalSec: isTokenSelectOpen ? 15 : 5,
    enabled: !isSwapping && !isApproving,
  });

  const { handleConnectClick } = useHandleConnectClick();
  const { switchChain } = useSwitchChain();
  const isWrongNetwork = useIsWrongNetwork();
  const isFromNative = tokenIn?.tags?.includes('native');

  const routerAddress = ROUTER_ADDRESSES[chainId] as Address;
  const allowance = useTokenAllowance({
    chainId,
    tokenAddress: tokenIn?.address,
    spenderAddress: routerAddress,
    refetchIntervalSec: 5,
    enabled: !isSwapping && !isApproving,
  });
  const approve = useApprove({
    chainId,
    tokenAddress: tokenIn?.address,
    spenderAddress: routerAddress,
    allowance: +(allowance || 0),
  });
  const [isApproveInfinite, setIsApproveInfinite] = useState(true);
  const wrapUwrap = useWrapUnwrap();
  const swap = useSwap();

  const balanceIn = getBalance(balances, tokenIn?.address) || '0';
  const balanceOut = getBalance(balances, tokenOut?.address) || '0';
  const isInsufficientBalance = !!tokenIn && bn(value).toDecimals(tokenIn.decimals).gt(balanceIn);
  const isInsufficientAllowance =
    !!tokenIn && allowance !== undefined && bn(value).toDecimals(tokenIn.decimals).gt(allowance);

  const [inputValue, setInputValue] = useState(value);
  const debouncedValue = useDebounce(inputValue);

  const isPriceImpactHigh = (wowmaxResult.data?.priceImpact || 0) >= PRICE_IMPACT_GRADES.warning;
  const isPriceImpactDanger = (wowmaxResult.data?.priceImpact || 0) >= PRICE_IMPACT_GRADES.danger;

  useEffect(() => {
    const value = debouncedValue.replaceAll(' ', '');
    setValue(value);
  }, [debouncedValue, setValue]);

  useEffect(() => {
    setInputValue(addSeparators(value));
  }, [value]);

  const handleInputChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(ev.target.value);
  };

  const handleMaxClick = () => {
    if (!tokenIn) return;
    setValue(bn(balanceIn).fromDecimals(tokenIn.decimals).toString());
  };

  useRouterChangedNotification({
    disabled: !wowmaxResult.data || isInsufficientBalance,
  });

  const handleApproveClick = async () => {
    if (!tokenIn) return;
    if (isWrongNetwork) {
      const isChanged = await switchChain(chainId);
      if (!isChanged) return;
    }
    setIsApproving(true);

    const roundedValue = bn(value).toSignificant(0, { signs: 8, roundUp: true });
    const approveAmount = isApproveInfinite
      ? maxUint256.toString()
      : bn(roundedValue).toDecimals(tokenIn.decimals).toString();

    await wait(isWrongNetwork ? NETWORK_SWITCH_DELAY : 0);
    await approve(approveAmount);
    setIsApproving(false);
  };

  const handleSwapClick = async () => {
    if (isWrongNetwork) {
      const isChanged = await switchChain(chainId);
      if (!isChanged) return;
    }
    setIsSwapping(true);

    if (isWrapUnwrap) {
      await wait(isWrongNetwork ? NETWORK_SWITCH_DELAY : 0);
      await wrapUwrap();
      setIsSwapping(false);
      return;
    }

    if (!wowmaxResult.data || !tokenOut || !tokenIn) return;
    let request: WowmaxSwapData | null = null;

    try {
      const response = await axios.get<WowmaxSwapData>(`${WOWMAX_API_URL}/chains/${chainId}/swap`, {
        params: {
          amount: value,
          from: tokenIn.address,
          to: tokenOut.address,
          slippage: settings.slippage,
          usePMM: settings.usePMM,
          referral: referrer,
          source: 'wowmax',
          // trader: account,
          // dexes: ['uniswapV4'],
        },
      });
      request = response.data;
      console.log('swap request', request);
      if (bn(request.amountOut[0]).lt(bn(wowmaxResult.data.amountOut).mul(0.995))) {
        toast.info(t('Rates have changed. Please try again.'));
        setIsSwapping(false);
        return;
      }
    } catch (err) {
      console.error('swap request error', err);
      toast.error(
        <>
          <b>{t('An error has occurred.')}</b>
          <p>
            {t(
              'Please deactivate the option “Boost rates with private liquidity” in {{settings}} and try again.',
              {
                settings: <S.ButtonInText onClick={openSettings}>{t('settings')}</S.ButtonInText>,
              }
            )}
          </p>
        </>,
        { autoClose: false }
      );
      logError({
        message: `Swap fetch /swap`,
        tag: 'swap request',
      });
    }

    if (request) {
      const r = request;
      await swap({
        to: r.contract,
        data: r.data,
        value: r.value,
        gas: r.gasUnitsConsumed,
      });
    }
    setIsSwapping(false);
  };

  return (
    <>
      <S.Block>
        <S.BlockHeader>
          <S.BlockTitle>{t('From')}</S.BlockTitle>
          {tokenIn && (
            <S.Balance>
              <span>
                {t('Balance')}: {bn(balanceIn).toView(tokenIn.decimals)}
              </span>
              <S.MaxButton onClick={handleMaxClick} disabled={isSwapping}>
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
            value={inputValue}
            onChange={handleInputChange}
            inputMode="decimal"
            placeholder="0"
            thousandSeparator=" "
            allowNegative={false}
            allowedDecimalSeparators={['.', ',']}
            customInput={S.TokenInput}
            isWarning={isPriceImpactDanger}
            disabled={isSwapping}
          />
        </S.TokenLine>
        <S.TokenSubLine>
          {tokenIn && (
            <S.TokenAddress>
              {tokenIn.tags?.includes('native') ? (
                <S.TokenLink as="div">Native</S.TokenLink>
              ) : (
                <>
                  <S.TokenLink
                    href={getScanUrl(`/token/${tokenIn.address}`, chainId)}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {cutAddress(tokenIn.address)}
                  </S.TokenLink>
                  <S.TokenCopy>
                    <CopyButton
                      copyText={tokenIn.address}
                      successText={t('Address copied') as string}
                    />
                  </S.TokenCopy>
                </>
              )}
            </S.TokenAddress>
          )}
          <S.TokenValueInDollars>
            {!!inputInDollars && toDollars(inputInDollars)}
          </S.TokenValueInDollars>
        </S.TokenSubLine>
      </S.Block>
      <S.FlipTokensButton onClick={flipTokens} disabled={isSwapping}>
        <FlipTokensIcon />
      </S.FlipTokensButton>
      <S.Block>
        <S.BlockHeader>
          <S.BlockTitle>{t('To')}</S.BlockTitle>
          {tokenOut && (
            <S.Balance>
              <span>
                {t('Balance')}: {bn(balanceOut).toView(tokenOut.decimals)}
              </span>
            </S.Balance>
          )}
        </S.BlockHeader>
        <S.TokenLine>
          <S.TokenSelectWrapper>
            <TokenSelect field="out" />
          </S.TokenSelectWrapper>
          <Copy
            copyText={
              amountOut && tokenOut ? bn(amountOut).fromDecimals(tokenOut.decimals).toString() : ''
            }
          >
            <S.TokenOutput>
              <AnimatingNumber
                value={amountOut || ''}
                formatFunction={() => amountOutView || ''}
                height={isMobile ? 46 : 54}
                fontSize={isMobile ? 24 : 32}
                align="right"
                disableAnimation={isWrapUnwrap}
              />
            </S.TokenOutput>
          </Copy>
        </S.TokenLine>
        <S.TokenSubLine>
          {tokenOut && (
            <S.TokenAddress>
              {tokenOut.tags?.includes('native') ? (
                <S.TokenLink as="div">Native</S.TokenLink>
              ) : (
                <>
                  <S.TokenLink
                    href={getScanUrl(`/token/${tokenOut.address}`, chainId)}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {cutAddress(tokenOut.address)}
                  </S.TokenLink>
                  <S.TokenCopy>
                    <CopyButton
                      copyText={tokenOut.address}
                      successText={t('Address copied') as string}
                    />
                  </S.TokenCopy>
                </>
              )}
            </S.TokenAddress>
          )}
          <S.TokenValueInDollars>
            {!!outputInDollars && toDollars(outputInDollars)}
          </S.TokenValueInDollars>
        </S.TokenSubLine>
      </S.Block>
      <S.SwapDetailsWrapper>
        <SwapDetails />
      </S.SwapDetailsWrapper>
      {isPriceImpactHigh && (
        <S.Message type={isPriceImpactDanger ? 'danger' : 'warning'}>
          {t(isPriceImpactDanger ? 'Price impact is too high' : 'Price impact is high')}
          <span style={{ marginLeft: 'auto' }}>
            {+(wowmaxResult.data?.priceImpact || 0).toFixed(2)}%
          </span>
        </S.Message>
      )}
      {hasPMMInRoutes && (
        <S.Message type="info">
          <span>
            {t(
              'The transaction goes via private liquidity pools and requires fast confirmation to succeed. See more in {{settings}}.',
              {
                settings: <S.ButtonInText onClick={openSettings}>{t('Settings')}</S.ButtonInText>,
              }
            )}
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

          if (isSwapping) {
            return (
              <S.Button disabled isLoading>
                ...{t('Swapping')}
              </S.Button>
            );
          }

          if (isApproving && isInsufficientAllowance) {
            return (
              <S.Button disabled isLoading>
                ...{t('Approving')}
              </S.Button>
            );
          }

          if (!tokenIn || !tokenOut) {
            return <S.Button disabled>{t('Select tokens')}</S.Button>;
          }

          if (isNoValue) {
            return <S.Button disabled>{t('Enter amount')}</S.Button>;
          }

          if (isInsufficientBalance) {
            return <S.Button disabled>{t('Insufficient balance')}</S.Button>;
          }

          if (isWrapUnwrap && amountOut) {
            return <S.Button onClick={handleSwapClick}>{t('Swap')}</S.Button>;
          }

          if (wowmaxResult.isLoading && !wowmaxResult.data) {
            return <S.Button disabled>...{t('Loading')}</S.Button>;
          }

          if (!isFromNative && isInsufficientAllowance) {
            return (
              <>
                <S.Button onClick={handleApproveClick}>{t('Approve')}</S.Button>
                <S.ApproveCheckbox>
                  <Checkbox
                    checked={isApproveInfinite}
                    onChange={() => setIsApproveInfinite(!isApproveInfinite)}
                    text={t('Infinite amount')}
                  />
                </S.ApproveCheckbox>
              </>
            );
          }

          if (wowmaxResult.isError) {
            return <S.Button disabled>{t('Error')}</S.Button>;
          }

          if (wowmaxResult.data === null) {
            return <S.Button disabled></S.Button>;
          }

          if (wowmaxResult.data.amountOut === '0') {
            return (
              <S.Button disabled>
                {cutTokenSymbol(tokenOut.symbol)} {t('output is 0')}
              </S.Button>
            );
          }

          return (
            <S.Button onClick={handleSwapClick}>
              {t(isPriceImpactHigh ? 'Swap anyway' : 'Swap')}
            </S.Button>
          );
        })()}
        {/*For dev purposes*/}
        {/* <S.Button onClick={handleSwapClick}>Swap</S.Button> */}
      </S.ButtonWrapper>

      <TokenSelectModal />
      <RoutingModal />
    </>
  );
});
