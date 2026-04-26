import { observer } from 'mobx-react-lite';

import { Button } from 'components';
import { Modal } from 'components/Modal/Modal';
import { store } from 'store';
import { TxStatus } from 'types/copyTrading';

import * as S from './TransactionModal.styles';

export const TransactionModal = observer(() => {
  const { txModal, closeTxModal } = store.copyTradingStore;

  const getActionTitle = (action: 'unfollow' | 'pause' | 'resume' | 'follow' | null) => {
    switch (action) {
      case 'follow':
        return 'Follow Wallets';
      case 'unfollow':
        return 'Delete Wallets';
      case 'pause':
        return 'Pause Wallets';
      case 'resume':
        return 'Resume Wallets';
      default:
        return 'Transaction';
    }
  };

  const getStatusMessage = (status: TxStatus) => {
    switch (status) {
      case 'pending':
        return 'Please confirm the transaction in your wallet...';
      case 'processing':
        return 'Transaction is being processed...';
      case 'success':
        return 'Transaction completed successfully!';
      case 'error':
        return 'Transaction failed';
      default:
        return '';
    }
  };

  return (
    <Modal isOpen={txModal.isOpen} closeTimeoutMS={0}>
      <S.ModalHeader>
        <S.ModalTitle>{getActionTitle(txModal.action)}</S.ModalTitle>
      </S.ModalHeader>

      <S.ModalBody>
        <S.TxStatusContainer>
          <S.TxStatusIcon status={txModal.status}>
            {txModal.status === 'pending' && '🔐'}
            {txModal.status === 'processing' && <S.Spinner />}
            {txModal.status === 'success' && '✅'}
            {txModal.status === 'error' && '❌'}
          </S.TxStatusIcon>
          <S.TxStatusText status={txModal.status}>
            {getStatusMessage(txModal.status)}
          </S.TxStatusText>
        </S.TxStatusContainer>

        <S.TxDetails>
          {txModal.action && (
            <S.TxDetailRow>
              <span>Action</span>
              <span style={{ textTransform: 'capitalize' }}>{txModal.action}</span>
            </S.TxDetailRow>
          )}
          {txModal.affectedWallets && (
            <S.TxDetailRow>
              <span>Wallets</span>
              <span>{txModal.affectedWallets?.length}</span>
            </S.TxDetailRow>
          )}
          {txModal.txHash && (
            <S.TxDetailRow>
              <span>Transaction</span>
              <a
                href={`https://bscscan.com/tx/${txModal.txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#7497FB' }}
              >
                {txModal.txHash.slice(0, 10)}...{txModal.txHash.slice(-8)}
              </a>
            </S.TxDetailRow>
          )}
          {txModal.error && <S.TxErrorMessage>{txModal.error}</S.TxErrorMessage>}
        </S.TxDetails>

        {(txModal.status === 'success' || txModal.status === 'error') && (
          <Button color="gradient" isFullWidth onClick={closeTxModal}>
            Close
          </Button>
        )}
      </S.ModalBody>
    </Modal>
  );
});
