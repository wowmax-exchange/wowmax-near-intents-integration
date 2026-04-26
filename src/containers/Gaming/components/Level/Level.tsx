import { observer } from 'mobx-react-lite';

import levelImg from 'assets/images/gaming/level.png';
import { store } from 'store';
import { addSeparators } from 'utils/helpers';

import * as S from './Level.styles';
import { LEVELS } from '../../consts';

export const Level = observer(() => {
  const { gaming } = store.gamingStore;
  const { isMobile, t } = store.commonStore;

  if (!gaming.data) return null;
  const { level, totalStatistics } = gaming.data;
  const points = +totalStatistics.experiencePoints;
  const nextLevelPoints = LEVELS[level - 1];

  return (
    <S.Root>
      <S.ImageWrapper>
        <img src={levelImg.src} alt="level" height={isMobile ? 200 : 244} />
        <span>{level}</span>
      </S.ImageWrapper>
      <S.Divider />
      <S.Text>
        {t('You need {{points}} more points to reach level{{nbsp}}{{level}}', {
          points: <b>{addSeparators(nextLevelPoints - points, ',')}</b>,
          nbsp: <>&nbsp;</>,
          level: level + 1,
        })}
      </S.Text>
      <S.ProgressBar percent={(points / nextLevelPoints) * 100}>
        <div />
      </S.ProgressBar>
      <S.ProgressCaption>
        {addSeparators(points, ',')} / {addSeparators(nextLevelPoints, ',')}
      </S.ProgressCaption>
    </S.Root>
  );
});
