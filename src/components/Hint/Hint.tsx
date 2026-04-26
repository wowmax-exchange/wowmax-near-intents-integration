import Tooltip from '@mui/material/Tooltip';

import InfoIcon from 'assets/icons/info2.svg';
import { store } from 'store';

import { hints } from './consts';
import * as S from './Hint.styles';

export type HintId = keyof typeof hints;

export const hasHint = (id: string) => !!hints[id as HintId];

type Props = {
  id: HintId;
};

export const Hint = (props: Props) => {
  const { id } = props;
  const { t } = store.commonStore;
  const { title, text } = hints[id];

  const content = (
    <>
      <S.Title>{t(title)}</S.Title>
      <S.Text>{t(text)}</S.Text>
    </>
  );

  return (
    <Tooltip title={content} enterTouchDelay={0} leaveTouchDelay={10_000}>
      <S.Root data-hint={id}>
        <InfoIcon />
      </S.Root>
    </Tooltip>
  );
};
