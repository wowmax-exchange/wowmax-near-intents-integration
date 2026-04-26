import copy from 'copy-to-clipboard';
import { observer } from 'mobx-react-lite';
import { toast } from 'react-toastify';

import coinImg from 'assets/images/gaming/coin.png';
import giftDarkThemeImg from 'assets/images/gaming/gift-dark-theme.png';
import giftLightThemeImg from 'assets/images/gaming/gift-light-theme.png';
import megaphoneDarkThemeImg from 'assets/images/gaming/megaphone-dark-theme.png';
import megaphoneLightThemeImg from 'assets/images/gaming/megaphone-light-theme.png';
import { Button } from 'components';
import { LOCATION_SEARCH, NATIVE_TOKENS } from 'consts';
import { store } from 'store';
import { addSeparators } from 'utils/helpers';

import * as S from './Invite.styles';
import { getSwapLink } from '../../helpers';

export const Invite = observer(() => {
  const { gaming } = store.gamingStore;
  const { chainId, account } = store.web3Store;
  const { themeMode, t } = store.commonStore;

  if (!gaming.data) return null;
  const { totalStatistics } = gaming.data;

  const swapPath = getSwapLink(NATIVE_TOKENS[chainId].address, chainId);
  const link = `${window.location.origin}${swapPath}?${LOCATION_SEARCH.REFERRER}=${account}`;

  const handleCopyClick = () => {
    copy(link);
    toast.info(t('Link copied'));
  };

  return (
    <S.Root>
      <S.Header>
        <S.Title>
          {t('Invite your friends and earn {{percent}} on top of their earnings', {
            percent: <b>6.9%</b>,
          })}
        </S.Title>
        <S.HeaderImage
          src={themeMode === 'dark' ? megaphoneDarkThemeImg.src : megaphoneLightThemeImg.src}
          alt="megaphone"
          width={200}
          height={234.5}
        />
      </S.Header>
      <S.Statistics>
        <S.StatisticsItem>
          <S.StatisticsCaption>{t('Your invited friends')}:</S.StatisticsCaption>
          <S.StatisticsValue>{totalStatistics.referrersCount}</S.StatisticsValue>
        </S.StatisticsItem>
        <S.StatisticsItem>
          <S.StatisticsCaption>{t('Your earned points')}:</S.StatisticsCaption>
          <S.StatisticsValue>
            {addSeparators(totalStatistics.referralReward, ',')}
          </S.StatisticsValue>
        </S.StatisticsItem>
      </S.Statistics>
      <S.Divider />
      <S.SectionTitle>{t('Welcome Bonus')}</S.SectionTitle>
      <S.Bonuses>
        {(['For you', 'For the friend'] as const).map((text) => (
          <S.Bonus key={text}>
            <S.BonusImage
              src={themeMode === 'dark' ? giftDarkThemeImg.src : giftLightThemeImg.src}
              alt="gift"
              height={38}
              width={35}
            />
            <S.BonusTexts>
              <S.BonusPoints>
                <span>+1,000</span>
                <img src={coinImg.src} alt="coin" height={20} width={20} />
              </S.BonusPoints>
              <div>{t(text)}</div>
            </S.BonusTexts>
          </S.Bonus>
        ))}
      </S.Bonuses>
      <S.BonusesText>{t('after your friend makes the first swap')}</S.BonusesText>
      <S.Divider />
      <S.SectionTitle>{t('Share your referral link')}:</S.SectionTitle>
      <S.Link>{link}</S.Link>
      <Button isFullWidth onClick={handleCopyClick}>
        {t('Copy')}
      </Button>
    </S.Root>
  );
});
