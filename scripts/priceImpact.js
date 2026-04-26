import fs from 'fs-extra';

import { API } from './config.js';

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const checkIfExist = async ({ chainId, address }) => {
  let exists = 'unknown';
  try {
    const response = await fetch(`${API}/chains/${chainId}/tokens/${address}`);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();

    exists = !!data[0];
  } catch (err) {
    // console.log(err);
  }
  await wait(5_000);
  return exists;
};

export const removeByPriceImpact = async (params) => {
  const { chainId, listName, stable, priceImpact: maxPriceImpact, isCopyTrading } = params;

  const tokensListStr = fs.readFileSync(`src/consts/tokensLists/${listName}`, 'utf8');
  const tokensList = JSON.parse(tokensListStr);
  const tokens = tokensList.tokens;

  const ctTokensMap = {};

  if (isCopyTrading) {
    try {
      const response = await fetch(`https://trading.wowmax.exchange/chains/${chainId}/prices`);
      if (!response.ok) {
        throw new Error();
      }
      const data = await response.json();
      data.forEach((t) => {
        ctTokensMap[t.address.toLowerCase()] = t.address.toLowerCase();
      });
    } catch {
      console.log('Failed to get copy trading');
    }
  }

  const newTokens = [];
  const tokensToDelete = [];
  const notExistInWowmax = [];
  let tokensWithoutAnswer = [];

  const check = async (t, isRetry) => {
    if (
      t.address === stable ||
      ctTokensMap[t.address] ||
      t.tags.includes('notDelete') ||
      t.tags.includes('native') ||
      t.tags.includes('wrappedNative')
    ) {
      newTokens.push(t);
      return;
    }
    try {
      const params = new URLSearchParams({
        amount: 1000,
        from: stable,
        to: t.address,
        usePMM: true,
        source: 'wowmax',
      });
      const response = await fetch(`${API}/chains/${chainId}/quote?${params.toString()}`);
      if (!response.ok) {
        throw new Error();
      }
      const data = await response.json();
      const priceImpact = data.priceImpact;

      console.log(t.symbol, t.address, priceImpact.toFixed(3));

      if (priceImpact > maxPriceImpact) {
        tokensToDelete.push(t.symbol);
      } else {
        newTokens.push(t);
      }
      tokensWithoutAnswer = tokensWithoutAnswer.filter((tok) => tok.address !== t.address);
    } catch (err) {
      // console.log(err);
      const exists = await checkIfExist({ chainId, address: t.address });
      if (exists === false) {
        tokensToDelete.push(t.symbol);
        notExistInWowmax.push(t.symbol);
        tokensWithoutAnswer = tokensWithoutAnswer.filter((tok) => tok.address !== t.address);
      } else {
        console.log('WARNING! Check token', chainId, t.symbol, t.address);
        if (!isRetry) {
          tokensWithoutAnswer.push(t);
        }
      }
    }
  };

  for (const t of tokens) {
    await check(t);
    await wait(4_000);
  }

  if (tokensWithoutAnswer.length) {
    console.log('retry', tokensWithoutAnswer.length);
    let counter = 0;

    while (tokensWithoutAnswer.length && counter < 5) {
      counter = counter + 1;
      for (const t of tokensWithoutAnswer) {
        await check(t, true);
        await wait(5_000);
      }
    }
  }

  console.log(
    'tokensWithoutAnswer',
    tokensWithoutAnswer.length,
    tokensWithoutAnswer.map((t) => `${t.symbol} ${t.address}`)
  );

  console.log('tokensToDelete', tokensToDelete.length, tokensToDelete);
  console.log('notExistInWowmax', notExistInWowmax.length, notExistInWowmax);

  console.log('tokensToSave', newTokens.length);

  const resultPath = `src/consts/tokensLists/${listName}`;

  if (!fs.existsSync(resultPath)) {
    await fs.writeFileSync(resultPath, '');
  }

  try {
    await fs.outputJson(
      resultPath,
      {
        ...tokensList,
        tokens: newTokens,
      },
      {
        spaces: 2,
      }
    );
  } catch {
    console.log('ERROR: failed to write', chainId);
  }

  await wait(3_000);
};
