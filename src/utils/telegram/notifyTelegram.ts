import axios from 'axios';
import { Address, Chain } from 'viem';

import { cutAddress, getScanUrl } from 'utils/helpers';

type Params = {
  successMessage: string;
  chain: Chain;
  account: Address;
  transactionHash: `0x${string}`;
};

// succeed swap
export const notifyTelegram = async (params: Params) => {
  const tg = window.Telegram?.WebApp;
  const chatId = tg?.initDataUnsafe?.user?.id;
  if (!chatId) return;

  const { successMessage, chain, account, transactionHash: hash } = params;
  const accountLink = getScanUrl(`/address/${account}`, chain.id);
  const transactionLink = getScanUrl(`/tx/${hash}`, chain.id);
  const hashText = `${hash.substring(0, 3)}...${hash.substring(hash.length - 3)}`;

  const message = [
    `🎉 ${successMessage}!`,
    `Network: ${chain.name}`,
    `Your wallet: <a href="${accountLink}">${cutAddress(account)}</a>`,
    `Transaction: <a href="${transactionLink}">${hashText}</a>`,
  ].join('\n');

  try {
    await axios.post('https://tg-bot.wowmax.exchange/swap-succeed', {
      chatId,
      message,
    });
  } catch (err: any) {
    console.log(err.message);
  }
};
