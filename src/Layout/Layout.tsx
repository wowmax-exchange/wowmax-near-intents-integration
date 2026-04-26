import { observer } from 'mobx-react-lite';
import TopLoader from 'nextjs-toploader';
import { useTheme } from 'styled-components';

import { Marquee, NoSsr, PulsingDot, SettingsModal } from 'components';
import { DepositModal, TransactionModal, WithdrawModal } from 'containers/CopyTradingModal';
import { store } from 'store';

import { Header, Footer, FooterMenu, BaseAccount, NoInternet } from './components';
import * as S from './Layout.styles';

type Props = { children: React.ReactNode };

export const Layout = observer(({ children }: Props) => {
  const { page, isMarqueeHidden, showMarquee, hideMarquee, isNoInternet } = store.commonStore;
  const theme = useTheme();

  const showMarqueeOnPage = ['swap'].includes(page);
  const hideBgImage = false; // page !== 'swap'

  return (
    <S.Root hideBgImage={hideBgImage} isWhite={page === 'trader'}>
      <TopLoader color={theme.colors.accent} height={2} />
      <S.HeaderWrapper>
        <S.Content>
          <Header />
        </S.Content>
      </S.HeaderWrapper>
      <S.Body>
        <S.Content>{isNoInternet ? <NoInternet /> : children}</S.Content>
      </S.Body>
      <NoSsr>
        <S.MarqueeWrapper>
          {isMarqueeHidden ? (
            <S.MarqueeDotButton hidden={!showMarqueeOnPage} onClick={showMarquee}>
              <PulsingDot />
            </S.MarqueeDotButton>
          ) : (
            <Marquee isPaused={!showMarqueeOnPage} onHide={hideMarquee} />
          )}
        </S.MarqueeWrapper>
      </NoSsr>
      <S.FooterWrapper>
        <S.Content>
          <Footer />
        </S.Content>
      </S.FooterWrapper>

      <BaseAccount />
      <FooterMenu />
      <SettingsModal />

      <DepositModal />
      <WithdrawModal />
      <TransactionModal />
    </S.Root>
  );
});
