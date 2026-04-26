import { observer } from 'mobx-react-lite';
import Link from 'next/link';
import { useState } from 'react';

import LinkIcon from 'assets/icons/link2.svg';
import TrashIcon from 'assets/icons/trash.svg';
import { Avatar, Modal } from 'components';
import { useHandleConnectClick } from 'hooks';
import { useFollow } from 'hooks/meme';
import { store } from 'store';
import { cutAddress } from 'utils/helpers';
import { LocaleKey } from 'utils/i18n/types';

import * as S from './CartModal.styles';

export const CartModal = observer(() => {
  const { account } = store.web3Store;
  const { chainId } = store.copyTradingStore;
  const { cart, cartAddresses, isCartOpen, closeCart, clearCart, removeFromCart } =
    store.tradersStore;
  const { portfolio, portfolioResponse, fetchPortfolio } = store.portfolioStore;
  const { t } = store.commonStore;
  const { handleConnectClick } = useHandleConnectClick();

  const follow = useFollow();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleConfirmCopy = async () => {
    if (cart.length === 0) return;
    setIsSubmitting(true);
    const isSuccess = await follow(cartAddresses);
    setIsSubmitting(false);
    if (isSuccess) {
      closeCart();
      clearCart();
    }
  };

  const formatValue = (value: number | null, prefix = '', suffix = ''): string => {
    if (value === null) return '—';
    const formatted = value >= 1000 ? `${(value / 1000).toFixed(1)}K` : value.toFixed(0);
    return `${prefix}${formatted}${suffix}`;
  };

  return (
    <Modal
      isOpen={isCartOpen}
      onRequestClose={closeCart}
      isBottomOnMobile
      isSwipeable
      maxWidth={480}
    >
      <S.Root>
        <S.Header>
          <S.Title>{t('Selected Traders' as LocaleKey)}</S.Title>
          <S.Subtitle>
            {cart.length} {cart.length === 1 ? t('trader' as LocaleKey) : t('traders' as LocaleKey)}{' '}
            {t('selected for copy' as LocaleKey)}
          </S.Subtitle>
        </S.Header>

        <S.List>
          {cart.length === 0 ? (
            <S.EmptyState>{t('No traders selected' as LocaleKey)}</S.EmptyState>
          ) : (
            cart.map((trader) => (
              <S.TraderItem key={trader.address}>
                <Avatar size={40} />
                <S.TraderInfo>
                  <S.TraderAddress>
                    {trader.profileName || cutAddress(trader.address)}
                  </S.TraderAddress>
                  <S.TraderStats>
                    <S.Stat isPositive={trader.roi > 0} isNegative={trader.roi < 0}>
                      ROI: {trader.roi > 0 ? '+' : ''}
                      {trader.roi.toFixed(1)}%
                    </S.Stat>
                    <S.Stat
                      isPositive={trader.profit_loss !== null && trader.profit_loss > 0}
                      isNegative={trader.profit_loss !== null && trader.profit_loss < 0}
                    >
                      PnL:{' '}
                      {formatValue(
                        trader.profit_loss,
                        trader.profit_loss && trader.profit_loss > 0 ? '+$' : '$'
                      )}
                    </S.Stat>
                    <span>
                      WR: {trader.winrate !== null ? `${Math.round(trader.winrate)}%` : '—'}
                    </span>
                  </S.TraderStats>
                  <Link href={`/copy-trading/${chainId}/${trader.address}`} passHref legacyBehavior>
                    <S.ViewTraderLink onClick={(e) => e.stopPropagation()}>
                      {t('View profile' as LocaleKey)} <LinkIcon />
                    </S.ViewTraderLink>
                  </Link>
                </S.TraderInfo>
                <S.RemoveButton
                  onClick={() => removeFromCart(trader.address)}
                  title={t('Remove from cart' as LocaleKey).toString()}
                >
                  <TrashIcon />
                </S.RemoveButton>
              </S.TraderItem>
            ))
          )}
        </S.List>

        {cart.length > 0 && (
          <S.Footer>
            <S.Summary>
              <S.SummaryLabel>{t('Total traders' as LocaleKey)}:</S.SummaryLabel>
              <S.SummaryValue>{cart.length}</S.SummaryValue>
            </S.Summary>
            <S.Actions>
              <S.ClearButton
                color="grey"
                variant="outlined"
                onClick={clearCart}
                hidden={isSubmitting}
              >
                {t('Clear all' as LocaleKey)}
              </S.ClearButton>
              {(() => {
                if (!account) {
                  return (
                    <S.ConfirmButton onClick={handleConnectClick}>
                      {t('Connect wallet')}
                    </S.ConfirmButton>
                  );
                }

                if (isSubmitting) {
                  return <S.ConfirmButton isLoading>{t('Submitting')}</S.ConfirmButton>;
                }

                if (!portfolio && portfolioResponse.isLoading) {
                  return <S.ConfirmButton isLoading>{t('Loading')}</S.ConfirmButton>;
                }

                if (!portfolio) {
                  return (
                    <S.ConfirmButton onClick={() => fetchPortfolio()}>
                      {t('Reload' as LocaleKey)}
                    </S.ConfirmButton>
                  );
                }

                // Note: previously there was a branch here that blocked
                // Copy Selected when portfolio.deposit was 0 and instead
                // opened the deposit modal. That created a dead-end: users
                // who wanted to queue up leaders before funding couldn't.
                // The backend does not require any balance to follow —
                // wallet.leaders can hold any number of leaders regardless
                // of proxy-wallet USDC. The bot simply won't execute trades
                // until funds arrive. A 'No balance' banner on the portfolio
                // page informs users when that's the case.
                return (
                  <S.ConfirmButton onClick={handleConfirmCopy}>
                    {t('Copy Selected' as LocaleKey)} ({cart.length})
                  </S.ConfirmButton>
                );
              })()}
            </S.Actions>
          </S.Footer>
        )}
      </S.Root>
    </Modal>
  );
});
