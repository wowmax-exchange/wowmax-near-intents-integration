import { useState } from 'react';
import { Address, isAddress } from 'viem';

import { Button, Modal } from 'components';
import { useFollow } from 'hooks/meme';

import * as S from './AddWallet.styles';

type Props = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

export const AddWallet = (props: Props) => {
  const { isOpen, setIsOpen } = props;
  const [value, setValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const follow = useFollow();

  const handleAddClick = async () => {
    setIsSubmitting(true);
    const isSuccess = await follow([value as Address]);
    setIsSubmitting(false);
    if (isSuccess) {
      setIsOpen(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onRequestClose={() => setIsOpen(false)} maxWidth={480}>
      <S.ModalHeader>
        <S.ModalTitle>Add Wallet to Copy</S.ModalTitle>
      </S.ModalHeader>

      <S.ModalBody>
        <S.InputGroup>
          <S.InputLabel>Leader Address</S.InputLabel>
          <S.InputWrapper>
            <input
              type="text"
              placeholder="0x..."
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </S.InputWrapper>
        </S.InputGroup>

        {(() => {
          if (isSubmitting) {
            return (
              <Button isFullWidth isLoading>
                Submitting
              </Button>
            );
          }

          if (!value) {
            return (
              <Button isFullWidth disabled>
                Enter address
              </Button>
            );
          }

          if (!isAddress(value)) {
            return (
              <Button isFullWidth disabled>
                Incorrect value
              </Button>
            );
          }

          return (
            <Button isFullWidth onClick={handleAddClick}>
              Add Wallet
            </Button>
          );
        })()}
      </S.ModalBody>
    </Modal>
  );
};
