import { observer } from 'mobx-react-lite';
import { useState, useEffect } from 'react';
import { NumericFormat } from 'react-number-format';

import { Modal } from 'components';
import { NETWORK_SWITCH_DELAY } from 'consts';
import { CT_CHAIN_ID } from 'consts/copyTrading';
import { useBalances, useHandleConnectClick, useIsWrongNetwork, useSwitchChain } from 'hooks';
import { useDeposit } from 'hooks/meme';
import { store } from 'store';
import { bn } from 'utils/BigNumber';
import { addSeparators, cutAddress, getBalance, toDollars, wait } from 'utils/helpers';
import { LocaleKey } from 'utils/i18n/types';

import * as S from './Modal.styles';

const USD_PRESETS = [10, 100, 250, 500, 1000];

export const DepositModal = observer(() => {
  const { account, balancesMap } = store.web3Store;
  const { portfolio } = store.portfolioStore;
  const {
    value,
    setValue,
    isNoValue,
    tokenIn,
    tokenInAddress,
    inputInDollars,
    walletsToCopy,
    isSubmitting: isDepositing,
    setIsSubmitting,
    isCopyModalOpen,
    copyAction,
    closeCopyModal,
  } = store.copyFormStore;
  const { requestingChainId, pricesMap, t } = store.commonStore;
  const isSubmitting = isDepositing;
  const isOpen = isCopyModalOpen && copyAction === 'deposit';

  const chainId = CT_CHAIN_ID;

  useBalances({
    chainId,
    tokens: [tokenInAddress],
    enabled: isOpen && !isSubmitting,
  });
  const tokenInBalance = getBalance(balancesMap[chainId], tokenInAddress);

  const { handleConnectClick } = useHandleConnectClick();
  const { switchChain } = useSwitchChain();
  const isWrongNetwork = useIsWrongNetwork();

  const deposit = useDeposit();
  const proxyWallet = portfolio?.proxyWallet;

  const balanceIn = tokenInBalance || '0';
  const isInsufficientBalance = !!tokenIn && bn(value).toDecimals(tokenIn.decimals).gt(balanceIn);

  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    setValue(inputValue.replaceAll(' ', ''));
  }, [inputValue, setValue]);

  useEffect(() => {
    setInputValue(addSeparators(value));
  }, [value]);

  const handleInputChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(ev.target.value);
  };

  const handleMaxClick = () => {
    if (!tokenIn) return;
    setInputValue(bn(balanceIn).fromDecimals(tokenIn.decimals).toString());
  };

  const handlePresetClick = (usd: number) => {
    const price = pricesMap[chainId]?.[tokenIn.address] || '1';
    const nextValue = bn(usd).div(price).toView();
    setInputValue(nextValue);
  };

  const handleDepositClick = async () => {
    if (!tokenIn || isNoValue || !account) return;

    if (isWrongNetwork) {
      const isChanged = await switchChain(chainId);
      if (!isChanged) return;
      await wait(NETWORK_SWITCH_DELAY);
    }
    setIsSubmitting(true);
    await deposit();
    setIsSubmitting(false);
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={isSubmitting ? undefined : closeCopyModal}
      maxWidth={480}
    >
      <S.ModalHeader>
        <S.ModalTitle>Deposit {tokenIn.symbol} to Proxy Wallet</S.ModalTitle>
      </S.ModalHeader>

      <S.ModalBody>
        <S.ModalInfo>
          <span>Network</span>
          <span>Polygon</span>
        </S.ModalInfo>

        <S.ModalInfo>
          <span>Proxy Wallet</span>
          {proxyWallet ? (
            <S.AddressLink
              href={`https://polygonscan.com/address/${proxyWallet}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {cutAddress(proxyWallet, 4)}
            </S.AddressLink>
          ) : (
            <span>Will be created on the first deposit</span>
          )}
        </S.ModalInfo>

        <S.ModalInfo>
          <span>Your Balance</span>
          <span>${portfolio?.deposit?.toFixed(2) || '0.00'}</span>
        </S.ModalInfo>

        <S.InputGroup>
          <S.InputLabelRow>
            <S.InputLabel>Deposit Amount</S.InputLabel>
            <S.BalanceRow>
              <span>
                Balance: {bn(balanceIn).toView(tokenIn.decimals)} {tokenIn.symbol}
              </span>
              <S.MaxLink onClick={handleMaxClick}>MAX</S.MaxLink>
            </S.BalanceRow>
          </S.InputLabelRow>
          <S.InputWrapper hasError={isInsufficientBalance}>
            <NumericFormat
              value={inputValue}
              onChange={handleInputChange}
              inputMode="decimal"
              placeholder="0"
              autoFocus
              thousandSeparator=" "
              allowNegative={false}
              allowedDecimalSeparators={['.', ',']}
              decimalScale={tokenIn.decimals}
              disabled={isSubmitting}
            />
          </S.InputWrapper>
          <S.UsdValue>{!!inputInDollars && toDollars(inputInDollars)}</S.UsdValue>
        </S.InputGroup>

        <S.PresetButtonsRow>
          {USD_PRESETS.map((usd) => (
            <S.PresetButton key={usd} onClick={() => handlePresetClick(usd)}>
              ${usd}
            </S.PresetButton>
          ))}
        </S.PresetButtonsRow>

        <S.WalletsToCopy hidden={walletsToCopy.length === 0}>
          Wallets to copy: {walletsToCopy.length}
        </S.WalletsToCopy>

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

          if (isDepositing) {
            return (
              <S.Button disabled isLoading>
                ...{t('Submitting')}
              </S.Button>
            );
          }

          if (isNoValue) {
            return <S.Button disabled>{t('Enter amount')}</S.Button>;
          }

          if (isInsufficientBalance) {
            return <S.Button disabled>{t('Insufficient balance')}</S.Button>;
          }

          if (walletsToCopy.length) {
            return (
              <S.Button onClick={handleDepositClick}>{t('Deposit & Copy' as LocaleKey)}</S.Button>
            );
          }

          return <S.Button onClick={handleDepositClick}>{t('Deposit')}</S.Button>;
        })()}

        <S.ModalHint>
          {tokenIn.symbol} will be transferred on Polygon to the bot&apos;s proxy wallet
        </S.ModalHint>
      </S.ModalBody>
    </Modal>
  );
});
