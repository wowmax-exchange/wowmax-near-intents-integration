import { store } from 'store';
import { bn } from 'utils/BigNumber';

export const changeMessage = (message: string) => {
  if (!message) return '';
  const t = store.commonStore.t;

  if (message === 'Failed to get quote') {
    return t('No exchange route found');
  }

  if (message.includes('Amount is too low')) {
    const assetIn = store.crossChainStore.assetIn;
    if (!assetIn) return message;
    const matches = message.match(/\d+/);
    const amount = matches ? +matches[0] : null;
    if (!amount) return message;
    const amountHuman = bn(amount).toSignificant(assetIn.decimals, { roundUp: true });
    return t('The amount is too small, try at least {{amount}}', {
      amount: `${amountHuman} ${assetIn.symbol}`,
    });
  }

  return message;
};
