import { addCopyTrading } from './addCopyTrading.js';
import { CHAINS } from './config.js';
import { addFromGeckoTerminal } from './geckoTerminal.js';
import { removeByPriceImpact } from './priceImpact.js';

// const COPY_TRADING = [1, 56, 8453];
const COPY_TRADING = [];

const RUN_ONLY = [];
// const RUN_ONLY = [1, 56, 8453];

for (let chain of CHAINS) {
  if (RUN_ONLY.length && !RUN_ONLY.includes(chain.chainId)) continue;

  const { chainId, geckoId, stable, priceImpact, REMOVE, ADD } = chain;
  const name = chain.listName;
  const listName = `${name}TokensList.json`;

  if (ADD && geckoId) {
    console.log(`\n\nSTART ADD ${chainId} ${name}
    `);
    await addFromGeckoTerminal({ chainId, listName, geckoId });
  }

  if (REMOVE) {
    console.log(`\n\nSTART REMOVE ${chainId} ${name}
    `);
    await removeByPriceImpact({ chainId, listName, stable, priceImpact });
  }

  if ((ADD || REMOVE) && geckoId && COPY_TRADING.includes(chainId)) {
    console.log(`\n\nSTART ADD COPY TRADING ${chainId} ${name}
    `);
    await addCopyTrading({ chainId, listName, geckoId });
  }

  console.log(`\nFINISH ${chainId} ${name}
    `);
}
