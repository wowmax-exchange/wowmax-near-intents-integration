import { StaticImageData } from 'next/image';

import AdiLogo from 'assets/near/chains/adi.png';
import AptosLogo from 'assets/near/chains/aptos.svg?url';
import ArbitrumLogo from 'assets/near/chains/arbitrum.svg?url';
import AvaxLogo from 'assets/near/chains/avax.png';
import BaseLogo from 'assets/near/chains/base.svg?url';
import BchLogo from 'assets/near/chains/bch.png';
import BeraLogo from 'assets/near/chains/bera.png';
import BitcoinLogo from 'assets/near/chains/bitcoin.png';
import BscLogo from 'assets/near/chains/bsc.svg?url';
import CardanoLogo from 'assets/near/chains/cardano.png';
import DogeLogo from 'assets/near/chains/doge.png';
import EthereumLogo from 'assets/near/chains/evm.svg?url';
import GnosisLogo from 'assets/near/chains/gnosis.png';
import LtcLogo from 'assets/near/chains/ltc.png';
import MonadLogo from 'assets/near/chains/monad.png';
import NearLogo from 'assets/near/chains/near.svg?url';
import OpLogo from 'assets/near/chains/op.png';
import PolygonLogo from 'assets/near/chains/polygon.png';
import SolanaLogo from 'assets/near/chains/solana.svg?url';
import StarknetLogo from 'assets/near/chains/starknet.png';
import StellarLogo from 'assets/near/chains/stellar.svg?url';
import SuiLogo from 'assets/near/chains/sui.png';
import TonLogo from 'assets/near/chains/ton.svg?url';
import TronLogo from 'assets/near/chains/tron.png';
import XLayerLogo from 'assets/near/chains/xLayer.png';
import XrpLogo from 'assets/near/chains/xrp.png';
import ZecLogo from 'assets/near/chains/zec.png';
import { ChainId } from 'types/crossChain';

import * as S from './ChainLogo.styles';

const CHAIN_ICON: Record<ChainId, StaticImageData> = {
  eth: EthereumLogo,
  base: BaseLogo,
  arb: ArbitrumLogo,
  btc: BitcoinLogo,
  sol: SolanaLogo,
  ton: TonLogo,
  doge: DogeLogo,
  xrp: XrpLogo,
  zec: ZecLogo,
  gnosis: GnosisLogo,
  bera: BeraLogo,
  bsc: BscLogo,
  pol: PolygonLogo,
  tron: TronLogo,
  sui: SuiLogo,
  op: OpLogo,
  avax: AvaxLogo,
  cardano: CardanoLogo,
  near: NearLogo,
  aptos: AptosLogo,
  stellar: StellarLogo,
  ltc: LtcLogo,
  monad: MonadLogo,
  xlayer: XLayerLogo,
  adi: AdiLogo,
  bch: BchLogo,
  starknet: StarknetLogo,
};

type Props = {
  chainId: ChainId;
  size?: number;
};

const withWhiteBackground: ChainId[] = ['cardano', 'gnosis', 'aptos'];

export const ChainLogo = (props: Props) => {
  const { chainId, size = 24 } = props;

  return (
    <S.Root withWhiteBackground={withWhiteBackground.includes(chainId)} size={size}>
      {CHAIN_ICON[chainId] ? (
        <img
          src={CHAIN_ICON[chainId].src}
          alt={chainId}
          height={size}
          width={size}
          loading="lazy"
        />
      ) : (
        <S.Mock size={size}>{chainId.slice(0, 3)}</S.Mock>
      )}
    </S.Root>
  );
};
