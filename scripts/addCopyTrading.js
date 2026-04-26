import fs from 'fs-extra';

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const addCopyTrading = async (params) => {
  const { chainId, listName, geckoId } = params;

  const tokensListStr = fs.readFileSync(`src/consts/tokensLists/${listName}`, 'utf8');
  const tokensList = JSON.parse(tokensListStr);
  const tokens = tokensList.tokens;

  const existingTokensMap = {};
  tokens.forEach((t) => {
    existingTokensMap[t.address] = t;
  });

  let addresses = [];
  const newTokens = [];
  let isSuccess = false;

  const load = async () => {
    try {
      if (addresses.length === 0) {
        const response = await fetch(`https://trading.wowmax.exchange/chains/${chainId}/prices`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        data.forEach((t) => {
          const address = t.address.toLowerCase();
          if (
            !existingTokensMap[address] &&
            address !== '0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee'
          ) {
            addresses.push(address);
          }
        });
      }

      if (addresses.length === 0) {
        return true;
      }

      const MAX_TOKENS = 30;
      const pages = Math.ceil(addresses.length / MAX_TOKENS);
      for (let page = 1; page <= pages; page++) {
        const start = MAX_TOKENS * (page - 1);
        const addressesPart = addresses.slice(start, start + MAX_TOKENS);
        const addressesStr = addressesPart.join(',');

        const params = new URLSearchParams({
          include: '',
          duration: '24h',
        });
        const response = await fetch(
          `https://api.geckoterminal.com/api/v2/networks/${geckoId}/tokens/multi/${addressesStr}?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        console.log('tokens', page, data.data.length);

        data.data.forEach((t) => {
          const { address, name, symbol, decimals, image_url } = t.attributes;
          newTokens.push({
            address: address.toLowerCase(),
            symbol,
            name,
            decimals,
            chainId,
            logoURI: image_url || '',
            tags: [],
          });
        });
        await wait(3000);
      }
      return true;
    } catch (err) {
      return false;
    }
  };

  let counter = 0;

  while (!isSuccess && counter < 5) {
    counter = counter + 1;
    isSuccess = await load();
    if (!isSuccess) {
      await wait(5_000);
      console.log('retry');
    }
  }

  console.log(
    'newTokens',
    newTokens.length,
    newTokens.map((t) => t.symbol)
  );

  const allTokens = [...tokens, ...newTokens];
  console.log('allTokens', allTokens.length);

  const resultPath = `src/consts/tokensLists/${listName}`;

  if (!fs.existsSync(resultPath)) {
    await fs.writeFileSync(resultPath, '');
  }

  try {
    await fs.outputJson(
      resultPath,
      {
        ...tokensList,
        tokens: allTokens,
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
