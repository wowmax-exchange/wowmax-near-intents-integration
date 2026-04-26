import { CHAINS } from 'consts';

export const needWhiteBackground = {
  [CHAINS.ethereum.id]: [
    '0x163f8c2467924be0ae7b5347228cabf260318753', // WLD
    '0xf57e7e7c23978c3caec3c3548e3d615c346e79ff', // IMX
    '0x967da4048cd07ab37855c090aaf366e4ce1b9f48', // OCEAN
    '0xba100000625a3754423978a60c9317c58a424e3d', // BAL
  ],
  [CHAINS.bsc.id]: [
    '0x2222227e22102fe3322098e4cbfe18cfebd57c95', // TLM
  ],
  [CHAINS.unit0.id]: [
    '0x0000000000000000000000000000000000000000', // UNITO
    '0xcf43f7703d9b4e8835f977ef364b4014fa7e856e', // WUNITO
  ],
};
