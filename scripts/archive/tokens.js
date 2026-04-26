/* eslint-disable @typescript-eslint/no-var-requires */
import { API } from '../config.js';

const axios = require('axios');

const tokens = [
  '0x3593d125a4f7849a1b059e64f4517a86dd60c95d',
  '0xd1d2eb1b1e90b638588728b4130137d262c87cae',
  '0x31c8eacbffdd875c74b94b077895bd78cf1e64a3',
  '0x6f40d4a6237c257fff2db00fa0510deeecd303eb',
  '0xa2cd3d43c775978a96bdbf12d733d5a1ed94fb18',
  '0xdef1ca1fb7fbcdc777520aa7f396b4e015f497ab',
  '0x5afe3855358e112b5647b952709e6165e1c1eeee',
  '0x58d97b57bb95320f9a05dc918aef65434969c2b2',
  '0xe0f63a424a4439cbe457d80e4f4b51ad25b2c56c',
  '0x44ff8620b8ca30902395a7bd3f2407e1a091bf73',
  '0xb62132e35a6c13ee1ee0f84dc5d40bad8d815206',
  '0x643c4e15d7d62ad0abec4a9bd4b001aa3ef52d66',
  '0x4c1746a800d224393fe2470c70a35717ed4ea5f1',
  '0xbdf43ecadc5cef51b7d1772f722e40596bc1788b',
];

const chainId = 1;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const load = async () => {
  const newTokens = [];
  const tokensToDelete = [];

  for (const t of tokens) {
    try {
      const result = await axios.get(`${API}/chains/${chainId}/tokens/${t}`);
      const data = result.data[0];

      if (data) {
        newTokens.push({
          address: data.address.toLowerCase(),
          symbol: data.symbol,
          name: data.name,
          decimals: data.decimals,
          chainId: chainId,
          logoURI: '',
          tags: ['hasLogo'],
        });
      } else {
        tokensToDelete.push(t);
      }
    } catch (err) {
      console.log(err);
    } finally {
      await sleep(500);
    }
  }

  console.log('tokensToDelete', tokensToDelete);

  console.log('newTokens', tokens.length, newTokens.length, newTokens);
};

load();
