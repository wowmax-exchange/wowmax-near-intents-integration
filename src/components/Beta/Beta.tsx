import { Tooltip } from '@mui/material';

import CloseIcon from 'assets/icons/close.svg';
import { store } from 'store';

import * as S from './Beta.styles';

export const Beta = () => {
  const { t } = store.commonStore;

  const Content = (
    <>
      <p>
        {t(
          'Performance data is based on historical and on-chain activity and does not guarantee future results. Use at your own risk.'
        )}
      </p>
      <p>
        {t(
          'WOWMAX is not responsible for any financial losses resulting from copied trades. Please do your own research before investing.'
        )}
      </p>
      <S.CloseButton
      // onClick={() => (window.document.activeElement as HTMLElement)?.blur();}
      >
        <CloseIcon />
      </S.CloseButton>
    </>
  );

  return (
    <Tooltip
      title={Content}
      slots={{ tooltip: S.BetaTooltip }}
      slotProps={{
        popper: { modifiers: [{ name: 'offset', options: { offset: [0, 56] } }] },
      }}
      enterTouchDelay={0}
      leaveTouchDelay={30_000}
    >
      <S.Beta>{t('New')}</S.Beta>
    </Tooltip>
  );
};
