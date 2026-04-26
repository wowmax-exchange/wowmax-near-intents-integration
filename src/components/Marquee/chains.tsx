import ArbitrumLogo from 'assets/images/chains2/arbitrum.svg';
import BaseLogo from 'assets/images/chains2/base.svg';
import BlastLogo from 'assets/images/chains2/blast.svg';
import BscLogo from 'assets/images/chains2/bsc.svg';
import CronosLogo from 'assets/images/chains2/cronos.svg';
import EthereumLogo from 'assets/images/chains2/ethereum.svg';
import HyperLogo from 'assets/images/chains2/hyper.svg';
import LineaLogo from 'assets/images/chains2/linea.svg';
import MantaLogo from 'assets/images/chains2/manta.svg';
import MetisLogo from 'assets/images/chains2/metis.svg';
import PolygonLogo from 'assets/images/chains2/polygon.svg';
import ScrollLogo from 'assets/images/chains2/scroll.svg';
import SoneiumLogo from 'assets/images/chains2/soneium.svg';
import Unit0Logo from 'assets/images/chains2/unit0.svg';
import XLayerLogo from 'assets/images/chains2/xLayer.svg';
import ZeroGLogo from 'assets/images/chains2/zeroG.svg';
import ZetachainLogo from 'assets/images/chains2/zetachain.svg';
import { CHAINS } from 'consts';

export const chains = [
  {
    chain: CHAINS.ethereum,
    Logo: <EthereumLogo />,
  },
  {
    chain: CHAINS.bsc,
    Logo: <BscLogo />,
  },
  {
    chain: CHAINS.cronos,
    Logo: <CronosLogo />,
  },
  {
    chain: CHAINS.base,
    Logo: <BaseLogo />,
  },
  {
    chain: CHAINS.linea,
    Logo: <LineaLogo />,
  },
  {
    chain: CHAINS.scroll,
    Logo: <ScrollLogo />,
  },
  {
    chain: CHAINS.manta,
    Logo: <MantaLogo />,
  },
  {
    chain: CHAINS.blast,
    Logo: <BlastLogo />,
  },
  {
    chain: CHAINS.metis,
    Logo: <MetisLogo />,
  },
  {
    chain: CHAINS.xLayer,
    Logo: <XLayerLogo />,
  },
  {
    chain: CHAINS.arbitrum,
    Logo: <ArbitrumLogo />,
  },
  {
    chain: CHAINS.zetachain,
    Logo: <ZetachainLogo />,
  },
  {
    chain: CHAINS.polygon,
    Logo: <PolygonLogo />,
  },
  {
    chain: CHAINS.soneium,
    Logo: <SoneiumLogo />,
  },
  {
    chain: CHAINS.unit0,
    Logo: <Unit0Logo />,
  },
  {
    chain: CHAINS.hyper,
    Logo: <HyperLogo />,
  },
  {
    chain: CHAINS.zeroG,
    Logo: <ZeroGLogo />,
  },
  {
    chain: CHAINS.devnet,
    Logo: <EthereumLogo />,
  },
] as const;

// NOTE: add colored icon or not add at all
