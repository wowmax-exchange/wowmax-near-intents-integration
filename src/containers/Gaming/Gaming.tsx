import { observer } from 'mobx-react-lite';

import CloseIcon from 'assets/icons/close.svg';
import pointsCoinImg from 'assets/images/gaming/coin.png';
import { store } from 'store';
import { GamingTab } from 'types/gaming';
import { addSeparators } from 'utils/helpers';

import { Booster, Invite, Leaderboard, Level, Points } from './components';
import { DAILY_BOOSTERS } from './consts';
import * as S from './Gaming.styles';

const parentTabs: Partial<Record<GamingTab, GamingTab>> = {
  invite: 'booster',
  leaderboard: 'points',
} as const;

export const Gaming = observer(() => {
  const { gaming, activeTab, openTab, closeTab } = store.gamingStore;
  const { t } = store.commonStore;

  const { totalStatistics, dailyStatistics, level } = gaming.data || {};

  const onClose = () => {
    const parentTab = activeTab && parentTabs[activeTab];
    if (parentTab) {
      openTab(parentTab);
    } else {
      closeTab();
    }
  };

  return (
    <S.Root>
      <S.Tabs>
        <S.LevelButton isActive={activeTab === 'level'} onClick={() => openTab('level')}>
          <span>
            {t('Level')} {level}
          </span>
        </S.LevelButton>
        <S.PointsButton isActive={activeTab === 'points'} onClick={() => openTab('points')}>
          <img src={pointsCoinImg.src} height={24} width={24} alt="points" />
          <span>{totalStatistics && addSeparators(totalStatistics.experiencePoints, ',')}</span>
        </S.PointsButton>
        <S.BoosterButton
          isActive={activeTab === 'booster' || activeTab === 'invite'}
          activeStep={dailyStatistics ? DAILY_BOOSTERS.indexOf(+dailyStatistics.booster) : 0}
          onClick={() => openTab('booster')}
        >
          {DAILY_BOOSTERS.filter((el) => el !== 100).map((el) => (
            <span key={el} />
          ))}
        </S.BoosterButton>
      </S.Tabs>
      {activeTab && (
        <S.Card>
          {(() => {
            if (gaming.isError) {
              return <S.Message>{t('An error has occurred.')}</S.Message>;
            }

            if (gaming.isLoading && !gaming.data) {
              return <S.Message>...{t('Loading')}</S.Message>;
            }

            if (activeTab === 'level') {
              return (
                <>
                  <S.CardTitle>{t('Your level')}</S.CardTitle>
                  <Level />
                </>
              );
            }

            if (activeTab === 'points') {
              return (
                <>
                  <S.CardTitle>{t('Your points')}</S.CardTitle>
                  <Points />
                </>
              );
            }

            if (activeTab === 'leaderboard') {
              return (
                <>
                  <S.CardTitle>{t('Leaderboard')}</S.CardTitle>
                  <Leaderboard />
                </>
              );
            }

            if (activeTab === 'booster') {
              return (
                <>
                  <S.CardTitle>{t('Daily Point Booster')}</S.CardTitle>
                  <Booster />
                </>
              );
            }

            if (activeTab === 'invite') {
              return <Invite />;
            }

            return null;
          })()}
          <S.CloseButton isLight={activeTab === 'invite'} onClick={onClose}>
            <CloseIcon />
          </S.CloseButton>
        </S.Card>
      )}
    </S.Root>
  );
});
