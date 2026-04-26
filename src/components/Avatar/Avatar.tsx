import Skeleton from '@mui/material/Skeleton';
import { ReactNode } from 'react';

import BaseLogo from 'assets/images/chains2/base.svg';
import BscLogo from 'assets/images/chains2/bsc.svg';
import EthereumLogo from 'assets/images/chains2/ethereum.svg';
import { NoSsr } from 'components';
import { CHAINS } from 'consts';
import { store } from 'store';

import * as S from './Avatar.styles';

// INFO: base logo source https://github.com/base-org/brand-kit/tree/main

type Props = {
  size?: number;
  isLoading?: boolean;
  src?: string;
  name?: string;
};

const LOGO: Record<number, ReactNode> = {
  [CHAINS.ethereum.id]: <EthereumLogo />,
  [CHAINS.base.id]: <BaseLogo />,
  [CHAINS.bsc.id]: <BscLogo />,
};

const INITIAL_COLORS = [
  '#6366f1',
  '#8b5cf6',
  '#a855f7',
  '#ec4899',
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#14b8a6',
  '#06b6d4',
  '#3b82f6',
  '#2563eb',
];

function getColorForName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return INITIAL_COLORS[Math.abs(hash) % INITIAL_COLORS.length];
}

export const Avatar = (props: Props) => {
  const { chainId } = store.copyTradingStore;
  const { size = 24, isLoading, src, name } = props;

  let content: ReactNode;

  if (isLoading) {
    content = <Skeleton variant="circular" width={size} height={size} />;
  } else if (src) {
    content = <S.ProfileImg src={src} size={size} alt="" />;
  } else if (name) {
    const initial = name.charAt(0).toUpperCase();
    const bg = getColorForName(name);
    content = (
      <S.InitialCircle size={size} bg={bg}>
        <span>{initial}</span>
      </S.InitialCircle>
    );
  } else {
    const isPolymarket = chainId === CHAINS.polygon?.id;
    if (isPolymarket) {
      content = (
        <S.PmLogo size={size}>
          <span>P</span>
        </S.PmLogo>
      );
    } else {
      content = LOGO[chainId] ?? null;
    }
  }

  return (
    <NoSsr>
      <S.Root size={size}>{content}</S.Root>
    </NoSsr>
  );
};
