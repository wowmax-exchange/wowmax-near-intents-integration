import { observer } from 'mobx-react-lite';
import { useEffect, useRef, useState } from 'react';

import ArrowDownIcon from 'assets/icons/arrow-down.svg';
import FlipIcon from 'assets/icons/flip.svg';
import { PRICE_IMPACT_GRADES } from 'consts';
import { store } from 'store';
import { bn } from 'utils/BigNumber';
import { cutTokenSymbol, toDollars } from 'utils/helpers';

import * as S from './SwapDetails.styles';

export const SwapDetails = observer(() => {
  const { settings } = store.swapStore;
  const { quote, assetIn, assetOut, exactIn, priceImpact } = store.crossChainStore;
  const { isMobile, t } = store.commonStore;
  const [isOpen, setIsOpen] = useState(false);
  const [isPriceInverted, setIsPriceInverted] = useState(false);
  const priceNodeRef = useRef<HTMLDivElement>(null);
  const [priceNodeWidth, setPriceNodeWidth] = useState(0);

  useEffect(() => {
    setIsPriceInverted(false);
  }, [assetIn, assetOut]);

  const amountIn = quote ? bn(quote.amountIn) : null;
  const amountOut = quote ? bn(quote.amountOut) : null;
  const amountInHuman = amountIn && assetIn ? amountIn.fromDecimals(assetIn.decimals) : null;
  const amountOutHuman = amountOut && assetOut ? amountOut.fromDecimals(assetOut.decimals) : null;
  const priceTokenIn = isPriceInverted ? assetOut : assetIn;
  const priceTokenOut = isPriceInverted ? assetIn : assetOut;

  const priceInTokens =
    amountInHuman && amountOutHuman
      ? isPriceInverted
        ? bn(amountInHuman).div(amountOutHuman)
        : bn(amountOutHuman).div(amountInHuman)
      : null;

  const assetInPrice = quote && amountInHuman ? bn(quote.amountInUsd).div(amountInHuman) : null;
  const assetOutPrice = quote && amountOutHuman ? bn(quote.amountOutUsd).div(amountOutHuman) : null;
  const oneTokenInDollars = isPriceInverted ? assetInPrice : assetOutPrice;

  const priceInDollars =
    priceInTokens && oneTokenInDollars ? bn(priceInTokens).mul(oneTokenInDollars) : null;

  const priceInTokensView =
    priceTokenIn && priceInTokens && priceTokenOut
      ? `1 ${cutTokenSymbol(priceTokenIn.symbol)} = ${priceInTokens.toView()} ${cutTokenSymbol(
          priceTokenOut.symbol
        )}`
      : '';
  const priceInDollarsView = isMobile || !priceInDollars ? '' : `(${toDollars(priceInDollars)})`;
  const priceSymbolsNumber = priceInTokensView.length + priceInDollarsView.length;

  useEffect(() => {
    const priceNode = priceNodeRef.current;
    if (!priceNode) return;

    const resizeObserver = new ResizeObserver((entries) => {
      setPriceNodeWidth(Math.floor(entries[0].contentRect.width));
    });
    resizeObserver.observe(priceNode);

    return () => {
      resizeObserver.unobserve(priceNode);
      resizeObserver.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [priceNodeRef.current]);

  useEffect(() => {
    if (!priceNodeRef.current) return;
    setPriceNodeWidth(priceNodeRef.current.clientWidth);
  }, [priceSymbolsNumber]);

  if (!quote || !assetIn || !assetOut || !amountIn || !amountOut || priceImpact === null) {
    return null;
  }

  return (
    <S.Root>
      <S.MainBlock>
        <S.Price ref={priceNodeRef} width={priceNodeWidth} symbolsNumber={priceSymbolsNumber}>
          <S.PriceTokens>{priceInTokensView}</S.PriceTokens>
          <S.PriceDollars hidden={isMobile}>{priceInDollarsView}</S.PriceDollars>
          <S.PriceFlipButton onClick={() => setIsPriceInverted(!isPriceInverted)}>
            <FlipIcon />
          </S.PriceFlipButton>
        </S.Price>
        <S.ExpandButton onClick={() => setIsOpen(!isOpen)} isOpen={isOpen}>
          <S.ArrowDown>
            <ArrowDownIcon />
          </S.ArrowDown>
        </S.ExpandButton>
      </S.MainBlock>
      <S.ExpandableBlock isOpen={isOpen}>
        <S.Divider />
        <S.Line>
          <S.Caption>{t('Exact')}:</S.Caption>
          <S.Value>{t(exactIn ? 'Input' : 'Output')}</S.Value>
        </S.Line>
        <S.Line>
          <S.Caption>{t('Price impact')}:</S.Caption>
          <S.Value
            style={{
              color:
                priceImpact >= PRICE_IMPACT_GRADES.danger
                  ? 'var(--red)'
                  : priceImpact >= PRICE_IMPACT_GRADES.warning
                  ? 'var(--yellow)'
                  : undefined,
            }}
          >
            {bn(priceImpact).toView(0, { signs: 4 })} %
          </S.Value>
        </S.Line>
        {exactIn && (
          <S.Line>
            <S.Caption>{t('Estimated received')}:</S.Caption>
            <S.Value>
              {amountOut.toView(assetOut.decimals)} {cutTokenSymbol(assetOut.symbol)}
            </S.Value>
          </S.Line>
        )}
        {exactIn && (
          <S.Line>
            <S.Caption>
              {t('Minimum received')}: <br />({t('After slippage')} {settings.slippage}%)
            </S.Caption>
            <S.Value>
              {amountOut
                .mul(100 - settings.slippage)
                .div(100)
                .toView(assetOut.decimals)}{' '}
              {cutTokenSymbol(assetOut.symbol)}
            </S.Value>
          </S.Line>
        )}
        {/* {!exactIn && (
          <S.Line>
            <S.Caption>{t('Maximum to send')}:</S.Caption>
            <S.Value>
              {bn(quote.maxAmountIn).toView(assetIn.decimals)} {cutTokenSymbol(assetIn.symbol)}
            </S.Value>
          </S.Line>
        )} */}

        {/* <S.Line>
          <S.Caption>{t('Fee')}:</S.Caption>
          <S.Value
          // style={{
          //   color: 'var(--green)',
          // }}
          >
            0%
          </S.Value>
        </S.Line> */}
      </S.ExpandableBlock>
    </S.Root>
  );
});
