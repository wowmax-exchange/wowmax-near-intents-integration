import { observer } from 'mobx-react-lite';
import Image from 'next/image';

import NotificationDangerIcon from 'assets/icons/notifications/danger.svg';
import SettingIcon from 'assets/icons/settings.svg';
import NearIntentsLogo from 'assets/images/near.svg';
import soneiumImg from 'assets/images/soneium.webp';
import { NoSsr } from 'components';
import { CHAINS, IS_TELEGRAM_APP } from 'consts';
import { CrossChain, Gaming } from 'containers';
import { UpdateButton as UpdateButtonCrossChain } from 'containers/CrossChain/components';
import { store } from 'store';

import { UpdateButton as UpdateButtonWOWMAX } from './components';
import { Swap } from './Swap';
import * as S from './Swap.styles';

export const SwapRoot = observer(() => {
  const { chainId } = store.web3Store;
  const { t } = store.commonStore;
  const { isCrossChain, setIsCrossChain, openSettings, hasSettingsWarning } = store.swapStore;
  const { hasGaming, activeTab: activeGamingTab } = store.gamingStore;

  return (
    <S.Root>
      {hasGaming && !isCrossChain && (
        <S.GamingWrapper>
          <Gaming />
        </S.GamingWrapper>
      )}
      <S.Form hidden={!!activeGamingTab}>
        <S.Header>
          {IS_TELEGRAM_APP ? (
            <S.Title>{t('Swap')}</S.Title>
          ) : (
            <S.Tabs>
              <S.Tab isActive={!isCrossChain} onClick={() => setIsCrossChain(false)}>
                {t('Swap')}
              </S.Tab>
              <S.Tab isActive={isCrossChain} onClick={() => setIsCrossChain(true)}>
                {t('Cross-chain')}
              </S.Tab>
            </S.Tabs>
          )}
          {/* <NoSsr>
            <S.FiatButton
              onClick={buyOrSellFiat}
              disabled={!canBuyOrSellFiat}
              data-tooltip-id={'fiat-button'}
            >
              {t('Buy & Sell')}
            </S.FiatButton>
            <Tooltip id="fiat-button" place="bottom" hidden={canBuyOrSellFiat}>
              {t('Unavailable on {{chain}} chain', { chain: chain.name })}
            </Tooltip>
          </NoSsr> */}
          <S.HeaderButtons>
            <S.UpdateButtonWrapper>
              {isCrossChain ? <UpdateButtonCrossChain /> : <UpdateButtonWOWMAX />}
            </S.UpdateButtonWrapper>
            <S.SettingsButton onClick={openSettings}>
              <SettingIcon />
              {hasSettingsWarning && (
                <NoSsr>
                  <NotificationDangerIcon className="settings-button__warning" />
                </NoSsr>
              )}
            </S.SettingsButton>
          </S.HeaderButtons>
        </S.Header>
        {isCrossChain ? <CrossChain /> : <Swap />}
      </S.Form>
      {isCrossChain && (
        <S.Powered>
          <span>{t('Powered by')}</span>
          <a href="https://www.near.org/intents" target="_blank" rel="noopener noreferrer">
            <NearIntentsLogo /> Near Intents
          </a>
        </S.Powered>
      )}
      {chainId === CHAINS.soneium.id && !isCrossChain && (
        <S.SoneiumBanner
          href="https://x.com/soneium/status/2011697524353224851"
          target="_blank"
          rel="noreferrer noopener"
        >
          <Image src={soneiumImg.src} alt="Soneium" width={780} height={345} />
        </S.SoneiumBanner>
      )}
    </S.Root>
  );
});
