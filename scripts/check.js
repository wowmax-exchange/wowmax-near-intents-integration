import fs from 'fs-extra';

import { config } from './config.js';

const tokensLists = fs.readdirSync('src/consts/tokensLists');

tokensLists.forEach((tokensListName, i) => {
  if (tokensListName.split('.')[1] !== 'json') return;

  const tokensListStr = fs.readFileSync(`src/consts/tokensLists/${tokensListName}`, 'utf8');
  const tokensList = JSON.parse(tokensListStr);
  const tokens = tokensList.tokens;

  const chainId = +tokens[0].chainId;

  if (!config[chainId]) return;
  console.log(config[chainId].listName, chainId, 'tokens:', tokens.length);

  // const newTokens = tokens.filter((t) => !t.tags.includes('hidden'));

  // fs.outputJson(
  //   `src/consts/tokensLists/${tokensListName}`,
  //   {
  //     ...tokensList,
  //     tokens: newTokens,
  //   },
  //   {
  //     spaces: 2,
  //   },
  //   (err) => {
  //     if (err) {
  //       console.log(err);
  //     }
  //   }
  // );
});
