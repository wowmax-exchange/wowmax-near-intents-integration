import { observer } from 'mobx-react-lite';

import WalletIcon from 'assets/icons/wallet.svg';
import { Button, DataView } from 'components';
import { useHandleConnectClick } from 'hooks';
import { store } from 'store';
import { cutAddress } from 'utils/helpers';

import { Activity } from './components/Activity/Activity';
import { CopiedWallets } from './components/CopiedWallets/CopiedWallets';
import { OpenPositions } from './components/OpenPositions/OpenPositions';
import { Settings } from './components/Settings/Settings';
import * as S from './Portfolio.styles';

export const Portfolio = observer(() => {
  const { account } = store.web3Store;
  const { openCopyModal } = store.copyFormStore;
  const {
    portfolio,
    portfolioResponse,
    wallets,
    positions,
    trades,
    tradesResponse,
    fetchPortfolio,
    updatePortfolio,
    tab,
    setTab,
  } = store.portfolioStore;
  const { isError } = portfolioResponse;
  const isLoading = portfolioResponse.isLoading && !portfolio;

  const closedPositionsCount = tradesResponse.data?.pagination?.total ?? trades.length;

  // Bot status (can integrate with GET /health endpoint later)
  const isOnline = true;

  // Show a warning banner when the user has followed leaders but holds zero
  // USDC on their proxy wallet. Without a balance the bot cannot execute any
  // trades, and users otherwise see no indication of why nothing happens.
  const showNoBalanceBanner = Boolean(portfolio && portfolio.deposit === 0 && wallets.length > 0);

  const { handleConnectClick } = useHandleConnectClick();

  return (
    <S.Root>
      {/* Status Header */}
      {isError && (
        <S.EmptyState>
          <div>❌</div>
          <div>Error loading data</div>
          <S.BlueButton onClick={() => fetchPortfolio()} style={{ marginTop: '16px' }}>
            Retry
          </S.BlueButton>
        </S.EmptyState>
      )}
      <S.StatusHeader>
        <S.StatusTop>
          <S.BotTitle>
            🤖 Copy Bot
            <S.StatusBadge isOnline={isOnline}>{isOnline ? 'ONLINE' : 'OFFLINE'}</S.StatusBadge>
          </S.BotTitle>
          <S.AddressInfo>
            <span>Chain: Polygon</span>
            <span>•</span>
            {account && (
              <S.AddressLink
                href={`https://polygonscan.com/address/${account}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {cutAddress(account, 4)}
              </S.AddressLink>
            )}
          </S.AddressInfo>
          <Button
            size="small"
            onClick={() => updatePortfolio()}
            disabled={portfolioResponse.isLoading || !account}
          >
            Refresh
          </Button>
        </S.StatusTop>

        <S.StatusCards>
          <S.StatusCard>
            <S.StatusCardLabel>Balance</S.StatusCardLabel>
            <S.StatusCardValue>
              {isLoading ? (
                '...'
              ) : portfolio ? (
                <DataView
                  value={portfolio.deposit + portfolio.openPositionsValue}
                  type="dollars"
                  toFixed={2}
                />
              ) : (
                '—'
              )}
            </S.StatusCardValue>
            {portfolio && (
              <S.StatusCardSubvalue>
                Proxy: {cutAddress(portfolio.proxyWallet, 4)}
              </S.StatusCardSubvalue>
            )}
          </S.StatusCard>
          <S.StatusCard>
            <S.StatusCardLabel>Deposit</S.StatusCardLabel>
            <S.StatusCardValue>
              {isLoading ? (
                '...'
              ) : portfolio ? (
                <DataView value={portfolio.deposit} type="dollars" toFixed={2} />
              ) : (
                '—'
              )}
            </S.StatusCardValue>
          </S.StatusCard>
          <S.StatusCard>
            <S.StatusCardLabel>Open Positions</S.StatusCardLabel>
            <S.StatusCardValue>
              {isLoading ? (
                '...'
              ) : portfolio ? (
                <DataView value={portfolio.openPositionsValue} type="dollars" toFixed={2} />
              ) : (
                '—'
              )}
            </S.StatusCardValue>
          </S.StatusCard>
          <S.StatusCard>
            <S.StatusCardLabel>Total PnL</S.StatusCardLabel>
            <S.StatusCardValue>
              {isLoading ? (
                '...'
              ) : portfolio ? (
                <DataView value={portfolio.totalPnl} type="dollars" toFixed={2} hasSign hasColor />
              ) : (
                '—'
              )}
            </S.StatusCardValue>
          </S.StatusCard>
          <S.StatusCard>
            <S.StatusCardLabel>ROI</S.StatusCardLabel>
            <S.StatusCardValue>
              {isLoading ? (
                '...'
              ) : portfolio ? (
                <DataView value={portfolio.roi} hasSign hasColor toFixed={1} type="percent" />
              ) : (
                '—'
              )}
            </S.StatusCardValue>
          </S.StatusCard>
        </S.StatusCards>

        <S.StatusBottom>
          <S.StatusButtons>
            <S.BlueButton onClick={() => openCopyModal('deposit')}>+ Deposit</S.BlueButton>
            <Button color="grey" onClick={() => openCopyModal('withdraw')}>
              − Withdraw
            </Button>
          </S.StatusButtons>

          <S.StatusMeta>
            <S.StatusMetaItem>
              Positions: <strong>{positions.length}</strong>
            </S.StatusMetaItem>
            <S.StatusMetaItem>
              Leaders: <strong>{wallets.length}</strong>
            </S.StatusMetaItem>
          </S.StatusMeta>
        </S.StatusBottom>
      </S.StatusHeader>

      {showNoBalanceBanner && (
        <S.DepositBanner>
          <S.DepositBannerIcon aria-hidden>⚠️</S.DepositBannerIcon>
          <S.DepositBannerContent>
            <S.DepositBannerTitle>No balance on Proxy Wallet</S.DepositBannerTitle>
            <S.DepositBannerText>
              Your copy bot won&apos;t execute any trades until USDC is deposited. You currently
              follow {wallets.length} {wallets.length === 1 ? 'leader' : 'leaders'} and the bot will
              start copying their trades as soon as funds arrive.
            </S.DepositBannerText>
          </S.DepositBannerContent>
          <S.BlueButton onClick={() => openCopyModal('deposit')}>Deposit</S.BlueButton>
        </S.DepositBanner>
      )}

      {/* Tabs */}
      <S.TabsContainer>
        <S.Tabs>
          <S.Tab isActive={tab === 'wallets'} onClick={() => setTab('wallets')}>
            Copied Wallets ({wallets.length})
          </S.Tab>
          <S.Tab isActive={tab === 'positions'} onClick={() => setTab('positions')}>
            Open Positions ({positions.length})
          </S.Tab>
          <S.Tab isActive={tab === 'activity'} onClick={() => setTab('activity')}>
            Closed Positions
            {closedPositionsCount > 0 ? ` (${closedPositionsCount})` : ''}
          </S.Tab>
          <S.Tab isActive={tab === 'settings'} onClick={() => setTab('settings')}>
            Settings
          </S.Tab>
        </S.Tabs>
      </S.TabsContainer>

      {account && (
        <S.TabContent>
          {tab === 'positions' && <OpenPositions />}
          {tab === 'wallets' && <CopiedWallets />}
          {tab === 'activity' && <Activity />}
          {tab === 'settings' && <Settings />}
        </S.TabContent>
      )}

      {!account && (
        <S.ConnectWalletWrapper>
          <Button onClick={handleConnectClick} isFullWidth>
            <WalletIcon /> Connect wallet
          </Button>
        </S.ConnectWalletWrapper>
      )}
    </S.Root>
  );
});
