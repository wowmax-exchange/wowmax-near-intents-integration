/* eslint-disable @typescript-eslint/no-var-requires */
import { API } from '../config.js';

const axios = require('axios');
const fs = require('fs-extra');

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const tokensLists = fs.readdirSync('src/consts/tokensLists');

tokensLists.forEach(async (tokensListName, i) => {
  if (tokensListName.split('.')[1] !== 'json') return;

  const tokensListStr = fs.readFileSync(`src/consts/tokensLists/${tokensListName}`, 'utf8');
  const tokensList = JSON.parse(tokensListStr);
  const tokens = tokensList.tokens;
  const chainId = tokens[0].chainId;

  const newTokens = [];
  const tokensToDelete = [];

  for (const t of tokens) {
    if (t.tags.includes('native') || t.tags.includes('wrappedNative')) {
      newTokens.push(t);
      continue;
    }

    try {
      const result = await axios.get(`${API}/chains/${chainId}/tokens/${t.address}`);

      if (result.data[0]) {
        newTokens.push(t);
      } else {
        tokensToDelete.push(t);
      }
    } catch (err) {
      console.log(err);
    } finally {
      await sleep(500);
    }
  }

  console.log(
    'tokensToDelete',
    tokensToDelete.map((t) => t.symbol)
  );
  console.log('newTokens', tokens.length, newTokens.length);

  fs.outputJson(
    `src/consts/tokensLists/${tokensListName}`,
    {
      ...tokensList,
      tokens: newTokens,
    },
    {
      spaces: 2,
    },
    (err) => {
      if (err) {
        console.log(err);
      }
    }
  );
});
