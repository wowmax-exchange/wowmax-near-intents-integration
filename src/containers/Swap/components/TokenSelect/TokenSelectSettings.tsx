import { observer } from 'mobx-react-lite';

import TrashIcon from 'assets/icons/trash.svg';
import { CardDivider, TokenLogo } from 'components';
import { store } from 'store';
import { INITIAL_TOKENS } from 'store/swap/consts';
import { TokenInfo } from 'types';
import { cutAddress, cutTokenSymbol, getScanUrl } from 'utils/helpers';

import * as S from './TokenSelect.styles';

export const TokenSelectSettings = observer(() => {
  const { tokenIn, tokenOut, selectToken } = store.swapStore;
  const { chainId } = store.web3Store;
  const { customTokens, removeCustomToken } = store.commonStore;

  const onRemoveClick = (token: TokenInfo) => {
    const initial = INITIAL_TOKENS[chainId];
    if (tokenIn?.address === token.address && tokenOut) {
      const freeToken = tokenOut.address === initial.in ? initial.out : initial.in;
      selectToken('in', freeToken);
    }
    if (tokenOut?.address === token.address && tokenIn) {
      const freeToken = tokenIn.address === initial.in ? initial.out : initial.in;
      selectToken('out', freeToken);
    }
    removeCustomToken(token);
  };

  return (
    <S.ModalContent>
      <S.Title>Custom Tokens</S.Title>
      <CardDivider />
      <S.TokensWrapper>
        <S.Tokens>
          {customTokens.map((t) => {
            return (
              <S.Token key={t.address}>
                <TokenLogo token={t} size={40} />
                <S.TokenTexts>
                  <S.TokenName>{t.name}</S.TokenName>
                  <S.TokenAmount>
                    {cutTokenSymbol(t.symbol, 20)},{' '}
                    <a
                      href={getScanUrl(`/token/${t.address}`, chainId)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {cutAddress(t.address)}
                    </a>
                  </S.TokenAmount>
                </S.TokenTexts>
                <S.RemoveButton onClick={() => onRemoveClick(t)}>
                  <TrashIcon />
                </S.RemoveButton>
              </S.Token>
            );
          })}
        </S.Tokens>
      </S.TokensWrapper>
    </S.ModalContent>
  );
});
