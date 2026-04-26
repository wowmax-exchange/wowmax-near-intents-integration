/* eslint-disable @typescript-eslint/no-var-requires */
const fs = require('fs-extra');

const tokensLists = fs.readdirSync('src/consts/tokensLists');

const NO_TOKEN_LOGO_CHAINS = [];

const tokensExceptions = {
  59144: [
    '0x66627f389ae46d881773b7131139b2411980e09e', // USDC
  ],
  196: [
    '0x0e09d452c77a9ba4531e8b5db29873d48ed90eb9', // BabyOKB
    '0x1f06d9ee2dd6c58c03a1637a951b0de18d6f5e30', // DYOR
    '0x158a8e57686e8b4a6bcc795f07f5f25453befe3e', // XDO
    '0xc5b0b6bd5b7bf4dd5eb9f911c9613b89360e23a9', // BabyOK
    '0x8343308a2c4c5d301941328b7fa99ee11093fe62', // Smurf
    '0x2806543f3920bf7b74b22893cd7a70addedbb9cd', // OKXBABY
    '0x263ce73d5243a5192dabc34bb20fe33dccee1fb7', // XRUNES
  ],
};

tokensLists.forEach((tokensListName, i) => {
  if (tokensListName.split('.')[1] !== 'json') return;
  console.log(tokensListName);

  const tokensListStr = fs.readFileSync(`src/consts/tokensLists/${tokensListName}`, 'utf8');
  const tokensList = JSON.parse(tokensListStr);
  const tokens = tokensList.tokens;

  const newTokens = tokens.map((t) => {
    const chainId = +t.chainId;

    const hasLogo = fs.existsSync(
      `public/tokens/${t.chainId}/${t.symbol}_${t.address.toLowerCase()}.png`
    );
    const isShown = (() => {
      if (!/^[A-Za-z0-9$ +.]*$/.test(t.symbol)) return false; // Hide, if not latin or numbers
      if (!NO_TOKEN_LOGO_CHAINS.includes(+chainId)) {
        if (
          (t.name === 'Native Metis' && chainId === 1088) ||
          (!t.tags?.includes('native') &&
            (!t.logoURI || t.logoURI.includes('empty-token')) &&
            t.info.coinMarketCapId === 0)
        )
          return false; // if can't display logo
      }
      if (!t.info.coinGeckoId && t.info.hasGeckoTerminal === false) return false; // if can't get price
      if (tokensExceptions[+chainId]?.includes(t.address)) return false; // manual exceptions, remove duplicates

      return true;
    })();

    delete t.info;

    const tags = t.tags || [];
    if (hasLogo) tags.push('hasLogo');
    if (!isShown) tags.push('hidden');

    return {
      ...t,
      address: t.address.toLowerCase(),
      tags,
    };
  });

  fs.outputJson(
    `src/consts/tokensLists2/${tokensListName}`,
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
