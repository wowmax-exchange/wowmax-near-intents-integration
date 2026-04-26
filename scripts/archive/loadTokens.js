/* eslint-disable @typescript-eslint/no-var-requires */
const axios = require('axios');
const fs = require('fs');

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
  const tokensList = fs.readFileSync(`src/consts/tokensLists/${tokensListName}`, 'utf8');
  const tokens = JSON.parse(tokensList).tokens.filter((t) => {
    if (
      !t.tags?.includes('native') &&
      (!t.logoURI || t.logoURI.includes('empty-token')) &&
      t.info.coinMarketCapId === 0
    )
      return false; // if can't display logo
    return true;
  });

  const chainId = tokens[0].chainId;
  const folderPath = `tokens/${chainId}`;

  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
  }

  tokens.forEach((token, j) => {
    let logoUrl;
    const imageName = `${token.symbol}_${token.address.toLowerCase()}.png`;

    if (token) {
      if (token.logoURI) {
        logoUrl = token.logoURI;
      }
      if (token.info.coinMarketCapId) {
        logoUrl = `https://s2.coinmarketcap.com/static/img/coins/128x128/${token.info.coinMarketCapId}.png`;
      }
    }

    const imagePath = `tokens/${chainId}/${imageName}`;
    if (fs.existsSync(imagePath)) return;

    setTimeout(() => {
      loadAndWriteFile(logoUrl, `tokens/${chainId}/${imageName}`);
    }, i * j * 500);
  });
});
