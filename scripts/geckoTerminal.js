import fs from 'fs-extra';

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const MAX_PAGES = 10;
const MAX_ITEMS = 10;

const GECKO_DELAY = 5000;

export const addFromGeckoTerminal = async (params) => {
  const { chainId, listName, geckoId } = params;

  const tokensListStr = fs.readFileSync(`src/consts/tokensLists/${listName}`, 'utf8');
  const tokensList = JSON.parse(tokensListStr);

  const existingTokens = tokensList.tokens;
  const existingTokensMap = {};
  existingTokens.forEach((t) => {
    existingTokensMap[t.address] = t;
  });

  const newTokens = [];
  const addressesSet = new Set();

  for (let page = 1; page <= MAX_PAGES; page++) {
    const params = new URLSearchParams({
      page,
      include: 'base_token,quote_token',
      duration: '24h',
    });

    const response = await fetch(
      `https://api.geckoterminal.com/api/v2/networks/${geckoId}/trending_pools?${params.toString()}`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    console.log('trending_pools, page', page, data.data.length);

    data.data.forEach((pool) => {
      addressesSet.add(pool.relationships.base_token.data.id);
      addressesSet.add(pool.relationships.quote_token.data.id);
    });

    await wait(GECKO_DELAY);

    if (data.data.length < MAX_ITEMS) {
      break;
    }
  }

  for (let page = 1; page <= MAX_PAGES; page++) {
    const params = new URLSearchParams({
      page,
      include: 'base_token,quote_token',
      sort: 'h24_volume_usd_desc',
    });

    const response = await fetch(
      `https://api.geckoterminal.com/api/v2/networks/${geckoId}/pools?${params.toString()}`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    console.log('pools, page', page, data.data.length);

    data.data.forEach((pool) => {
      addressesSet.add(pool.relationships.base_token.data.id);
      addressesSet.add(pool.relationships.quote_token.data.id);
    });

    await wait(GECKO_DELAY);

    if (data.data.length < MAX_ITEMS) {
      break;
    }
  }

  const MAX_TOKENS = 30;

  const existingSet = new Set();

  const addressesArr = [...addressesSet]
    .map((t) => t.split(`${geckoId}_`)[1].toLowerCase())
    .filter((t) => {
      if (existingTokensMap[t]) {
        existingSet.add(t);
        return false;
      } else {
        return true;
      }
    });

  console.log('existing', existingSet.size);

  const tokensPages = Math.ceil(addressesArr.length / MAX_TOKENS);

  for (let page = 1; page <= tokensPages; page++) {
    const start = MAX_TOKENS * (page - 1);
    const addresses = addressesArr.slice(start, start + MAX_TOKENS);
    const addressesStr = addresses.join(',');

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
    await wait(GECKO_DELAY);
  }

  console.log(
    'newTokens',
    newTokens.length,
    newTokens.map((t) => t.symbol)
  );

  const allTokens = [...existingTokens, ...newTokens];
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

  await wait(GECKO_DELAY);
};
