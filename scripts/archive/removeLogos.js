/* eslint-disable @typescript-eslint/no-var-requires */
const fs = require('fs-extra');

const tokensLists = fs.readdirSync('src/consts/tokensLists');
const logosToRemoveMap = {};

tokensLists.forEach((tokensListName, i) => {
  if (tokensListName.split('.')[1] !== 'json') return;

  const tokensListStr = fs.readFileSync(`src/consts/tokensLists/${tokensListName}`, 'utf8');
  const tokensList = JSON.parse(tokensListStr);
  const tokens = tokensList.tokens;
  const chainId = tokens[0].chainId;

  const logosToExist = tokens.map((t) => `${t.symbol}_${t.address.toLowerCase()}.png`);
  const logosToRemove = [];

  const logos = fs.readdirSync(`public/tokens/${chainId}`);

  logos.forEach((l) => {
    if (!logosToExist.includes(l)) {
      logosToRemove.push(l);
      fs.unlinkSync(`public/tokens/${chainId}/${l}`, (err) => {
        if (err) {
          console.log(chainId, l);
        }
      });
    }
  });

  logosToRemoveMap[chainId] = logosToRemove;
});

const logosToRemoveMapCount = {};
Object.entries(logosToRemoveMap).forEach(([chainId, tokens]) => {
  logosToRemoveMapCount[chainId] = tokens.length;
});

console.log('logosToRemoveMap', logosToRemoveMap);
console.log('logosToRemoveMapCount', logosToRemoveMapCount);
