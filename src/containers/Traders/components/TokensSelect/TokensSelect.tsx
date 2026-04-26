import { useRef, useState } from 'react';
import { Address } from 'viem';

import ArrowIcon from 'assets/icons/arrow-down.svg';
import CopyIcon from 'assets/icons/copy.svg';
import { Checkbox2, CommonCheckbox2, SearchInput } from 'components';
import { TokenInfo } from 'types';

import * as S from './TokensSelect.styles';

type Props = {
  caption: string;
  tokens: TokenInfo[];
  isOpen: boolean;
  onToggle: () => void;
};

export const TokensSelect = (props: Props) => {
  const { caption, tokens, isOpen, onToggle } = props;
  const [selected, setSelected] = useState<Address[]>([]);
  const [searchValue, setSearchValue] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);

  const handleTokenSelect = (address: Address) => {
    if (selected.includes(address)) {
      setSelected(selected.filter((a) => a !== address));
    } else {
      setSelected([...selected, address]);
    }
  };

  const handleCommonCheckboxClick = () => {
    if (selected.length === tokens.length) {
      setSelected([]);
    } else {
      setSelected(tokens.map((t) => t.address));
    }
  };

  return (
    <S.Root ref={rootRef}>
      <S.Main>
        <CommonCheckbox2
          state={
            selected.length === 0 ? 'empty' : selected.length === tokens.length ? 'full' : 'part'
          }
          onClick={handleCommonCheckboxClick}
        />
        <S.Caption>
          {caption} ({tokens.length})
        </S.Caption>
        <S.SelectedAmount isZero={selected.length === 0}>{selected.length}</S.SelectedAmount>
        <S.ExpandButton isOpen={isOpen} onClick={onToggle}>
          <ArrowIcon />
        </S.ExpandButton>
      </S.Main>
      {isOpen && (
        <S.TokensWrapper>
          <S.Divider />
          <S.SearchInputWrapper>
            <SearchInput
              placeholder="Search name of paste address"
              value={searchValue}
              onChange={(ev) => setSearchValue(ev.target.value)}
            />
          </S.SearchInputWrapper>
          <S.TokensList>
            {tokens.map((t) => {
              const isSelected = selected.includes(t.address);
              return (
                <S.Token key={t.address}>
                  <Checkbox2
                    checked={isSelected}
                    caption={t.symbol}
                    onChange={() => handleTokenSelect(t.address)}
                  />
                  <S.CopyButton>
                    <CopyIcon />
                  </S.CopyButton>
                </S.Token>
              );
            })}
          </S.TokensList>
        </S.TokensWrapper>
      )}
    </S.Root>
  );
};
