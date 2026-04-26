import { useRef, useState } from 'react';

import ArrowIcon from 'assets/icons/arrow-down.svg';
import { chainById, viewChains } from 'components/ChainSwitcher/ChainSwitcher';
import * as S from 'components/ChainSwitcher/ChainSwitcher.styles';
import { useClickOutside } from 'hooks/useClickOutside';
import { store } from 'store';

import * as SS from './ChainsSelect.styles';

const ALL_CHAINS = 0;

type Props = {
  chainId: number;
  onSelect: (chainId: number) => void;
};

export const ChainsSelect = (props: Props) => {
  const { chainId, onSelect } = props;
  const { t } = store.commonStore;
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);

  useClickOutside(rootRef, () => setIsOpen(false));

  const handleChainSelect = async (chainId: number) => {
    onSelect(chainId);
    setIsOpen(false);
  };

  const Chains = () => (
    <>
      <SS.Chain key={0} onClick={() => handleChainSelect(0)} isSelected={chainId === 0} isAll>
        <span>{t('All chains')}</span>
        <SS.ChainSelectedIcon isActive={chainId === 0} />
      </SS.Chain>

      {viewChains.map((c) => {
        const isSelected = c.chain.id === chainId;
        return (
          <SS.Chain
            key={c.chain.id}
            onClick={() => handleChainSelect(c.chain.id)}
            isSelected={isSelected}
          >
            <S.ChainLogo>{c.Logo}</S.ChainLogo>
            <span>{c.title}</span>
            <SS.ChainSelectedIcon isActive={isSelected} />
          </SS.Chain>
        );
      })}
    </>
  );

  return (
    <S.Root ref={rootRef}>
      <S.Select chainId={chainId || null} onClick={() => setIsOpen(!isOpen)}>
        {chainId !== ALL_CHAINS && <S.ChainLogo>{chainById[chainId].Logo}</S.ChainLogo>}
        <span>{chainId === ALL_CHAINS ? t('All chains') : chainById[chainId].title}</span>
        <S.SelectArrow>
          <ArrowIcon />
        </S.SelectArrow>
      </S.Select>
      {isOpen && (
        <S.DesktopList>
          <Chains />
        </S.DesktopList>
      )}
    </S.Root>
  );
};
