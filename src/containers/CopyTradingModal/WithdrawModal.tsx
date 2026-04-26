import { useEffect, useState } from 'react';
import { NumericFormat } from 'react-number-format';
import { observer } from 'mobx-react-lite';

import { Modal } from 'components';
import { useHandleConnectClick } from 'hooks';
import { useWithdraw } from 'hooks/meme';
import { store } from 'store';
import { addSeparators } from 'utils/helpers';

import * as S from './Modal.styles';

const PERCENT_PRESETS = [25, 50, 75, 100];

export const WithdrawModal = observer(() => {
  const { account } = store.web3Store;
  const { portfolio } = store.portfolioStore;
  const {
    value,
    setValue,
    isNoValue,
    isSubmitting,
    setIsSubmitting,
    isCopyModalOpen,
    copyAction,
    closeCopyModal,
    tokenIn,
  } = store.copyFormStore;
  const { t } = store.commonStore;
  const isOpen = isCopyModalOpen && copyAction === 'withdraw';
  const availableUsd = portfolio?.deposit || 0;

  const { handleConnectClick } = useHandleConnectClick();
  const withdraw = useWithdraw();

  const isInsufficientBalance = !!value && Number(value) > availableUsd;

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
    setInputValue(String(availableUsd));
  };

  const handlePercentClick = (pct: number) => {
    setInputValue(String(((availableUsd * pct) / 100).toFixed(2)));
  };

  const handleWithdrawClick = async () => {
    if (isNoValue || !account) return;

    setIsSubmitting(true);
    await withdraw(Number(inputValue));
    setIsSubmitting(false);
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={isSubmitting ? undefined : closeCopyModal}
      maxWidth={480}
    >
      <S.ModalHeader>
        <S.ModalTitle>Withdraw {tokenIn.symbol} from Proxy Wallet</S.ModalTitle>
      </S.ModalHeader>

      <S.ModalBody>
        <S.ModalInfo>
          <span>Available Balance</span>
          <span style={{ color: '#1ccf58', fontWeight: 600 }}>${availableUsd.toFixed(2)}</span>
        </S.ModalInfo>

        <S.InputGroup>
          <S.InputLabel>Withdraw Amount (USD)</S.InputLabel>
          <S.InputWrapper>
            <NumericFormat
              value={inputValue}
              onChange={handleInputChange}
              inputMode="decimal"
              placeholder="0"
              autoFocus
              thousandSeparator=" "
              allowNegative={false}
              allowedDecimalSeparators={['.', ',']}
              decimalScale={2}
              disabled={isSubmitting}
            />
            <S.MaxButton onClick={handleMaxClick}>MAX</S.MaxButton>
          </S.InputWrapper>
        </S.InputGroup>

        <S.PresetButtonsRow>
          {PERCENT_PRESETS.map((pct) => (
            <S.PresetButton key={pct} onClick={() => handlePercentClick(pct)}>
              {pct}%
            </S.PresetButton>
          ))}
        </S.PresetButtonsRow>

        {(() => {
          if (!account) {
            return (
              <S.Button onClick={handleConnectClick}>
                <S.WalletIcon /> {t('Connect wallet')}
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

          if (isNoValue) {
            return <S.Button disabled>{t('Enter amount')}</S.Button>;
          }

          if (isInsufficientBalance) {
            return <S.Button disabled>{t('Insufficient balance')}</S.Button>;
          }

          return <S.Button onClick={handleWithdrawClick}>{t('Withdraw')}</S.Button>;
        })()}

        <S.ModalHint>
          The request is submitted through the copy bot API and settled in {tokenIn.symbol}.
        </S.ModalHint>
      </S.ModalBody>
    </Modal>
  );
});
