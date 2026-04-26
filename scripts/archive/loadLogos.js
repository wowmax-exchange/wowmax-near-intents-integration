/* eslint-disable @typescript-eslint/no-var-requires */
const axios = require('axios');
const fs = require('fs');

const coinMarketCap = require('./coinMarketCapCoins.json');

const coinMarketCapMap = {};

coinMarketCap.data.forEach((t) => {
  // if (t.platform) {
  //   coinMarketCapMap[t.platform.token_address] = t.id;
  // }
  if (coinMarketCapMap[t.symbol]) return;
  coinMarketCapMap[t.symbol] = t.id;
});

const loadAndWriteFile = (url, path) => {
  axios
    .get(url, { responseType: 'arraybuffer' })
    .then((response) => {
      fs.writeFile(path, response.data, (err) => {
        if (err) {
          console.log(`Error: ${url} ${path}`, err?.message);
        }
      });
    })
    .catch((err) => {
      console.log(`Error: ${url} ${path}`, err?.message);
    });
};

const tokensLists = fs.readdirSync('src/consts/tokensLists');
tokensLists.forEach((tokensListName, i) => {
  if (tokensListName.split('.')[1] !== 'json') return;

  const tokensListStr = fs.readFileSync(`src/consts/tokensLists/${tokensListName}`, 'utf8');
  const tokensList = JSON.parse(tokensListStr);
  const tokens = tokensList.tokens;
  const chainId = tokens[0].chainId;

  // TODO remove
  if (chainId !== 59144) return;

  const folderPath = `public/tokens2/${chainId}`;

  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
  }

  tokens.forEach((token, j) => {
    const id = coinMarketCapMap[token.symbol];
    // const id = coinMarketCapMap[token.address];
    if (!id) return;

    const imageName = `${token.symbol}_${token.address.toLowerCase()}.png`;

    const logoUrl = `https://s2.coinmarketcap.com/static/img/coins/128x128/${id}.png`;

    // const imagePath = `tokens/${chainId}/${imageName}`;
    // if (fs.existsSync(imagePath)) return;

    setTimeout(() => {
      loadAndWriteFile(logoUrl, `${folderPath}/${imageName}`);
    }, i * j * 500);
  });
});
