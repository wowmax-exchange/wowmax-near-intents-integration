import { useState, useEffect, SyntheticEvent } from 'react';

import { Token } from 'types/crossChain';

import { LOGO_BY_ID } from './consts';
import * as S from './TokenLogo.styles';

type Props = {
  token?: Token | null;
  size?: number;
  symbol?: string;
};

export const TokenLogo = (props: Props) => {
  const { token, size = 24, symbol } = props;
  const [error, setError] = useState<SyntheticEvent<HTMLImageElement, Event> | null>(null);

  const src: string | null = token ? LOGO_BY_ID[token.assetId] || null : null;

  useEffect(() => {
    setError(null);
  }, [token]);

  return (
    <S.Root withWhiteBackground={false}>
      {!src || error ? (
        <S.Mock size={size}>{(token?.symbol || symbol || '?').slice(0, 1)}</S.Mock>
      ) : (
        <img
          src={src}
          alt={token?.symbol || 'Token icon'}
          height={size}
          width={size}
          loading="lazy"
          onError={(err) => setError(err)}
        />
      )}
    </S.Root>
  );
};
