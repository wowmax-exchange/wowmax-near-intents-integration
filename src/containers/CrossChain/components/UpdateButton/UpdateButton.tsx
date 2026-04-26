import { observer } from 'mobx-react-lite';

import { store } from 'store';
import { QUOTE_UPDATE_SEC } from 'store/crossChain/CrossChainStore';

import * as S from './UpdateButton.styles';

export const UpdateButton = observer(() => {
  const { quoteResponse, tokensResponse, updateQuote, isSwapping } = store.crossChainStore;

  const canUpdateByClick =
    (quoteResponse.data || quoteResponse.isError) && !quoteResponse.isLoading && !isSwapping;

  const canUpdateByTimer = quoteResponse.data && !quoteResponse.isLoading && !isSwapping;

  return (
    <S.Root onClick={updateQuote} disabled={!canUpdateByClick}>
      <S.Loader
        updateTimeSec={canUpdateByTimer ? QUOTE_UPDATE_SEC : null}
        isLoading={quoteResponse.isLoading || (!tokensResponse.data && tokensResponse.isLoading)}
      >
        <svg height="32" width="32">
          <circle cx="50%" cy="50%" r="50%" strokeWidth="100%" />
        </svg>
      </S.Loader>
    </S.Root>
  );
});
