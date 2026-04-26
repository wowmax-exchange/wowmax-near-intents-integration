import { observer } from 'mobx-react-lite';
import { useRef, useState } from 'react';

import ArrowIcon from 'assets/icons/arrow-down.svg';
import ArbitrumLogo from 'assets/images/chains/arbitrum.svg';
import BaseLogo from 'assets/images/chains/base.svg';
import BlastLogo from 'assets/images/chains/blast.svg';
import BscLogo from 'assets/images/chains/bsc.svg';
import CronosLogo from 'assets/images/chains/cronos.svg';
import EthereumLogo from 'assets/images/chains/ethereum.svg';
import HyperLogo from 'assets/images/chains/hyper.svg';
import LineaLogo from 'assets/images/chains/linea.svg';
import MantaLogo from 'assets/images/chains/manta.svg';
import MetisLogo from 'assets/images/chains/metis.svg';
import PolygonLogo from 'assets/images/chains/polygon.svg';
// import OptimismLogo from 'assets/images/chains/optimism.svg';
import ScrollLogo from 'assets/images/chains/scroll.svg';
import SoneiumLogo from 'assets/images/chains/soneium.svg';
import Unit0Logo from 'assets/images/chains/unit0.svg';
import XLayerLogo from 'assets/images/chains/xLayer.svg';
import ZeroGLogo from 'assets/images/chains/zeroG.svg';
import ZetachainLogo from 'assets/images/chains/zetachain.svg';
import { Modal } from 'components';
import { CHAINS, SUPPORTED_CHAINS } from 'consts';
import { CT_CHAINS } from 'consts/copyTrading';
import { useClickOutside } from 'hooks/useClickOutside';
import { store } from 'store';

import * as S from './ChainSwitcher.styles';

// INFO: when add new chain remove width and height in svg file
// <svg width="24" height="24" viewBox="0 0 24 24"..  ->  <svg viewBox="0 0 24 24"..

const chains = [
  {
    chain: CHAINS.ethereum,
    title: 'Ethereum',
    Logo: <EthereumLogo />,
  },
  {
    chain: CHAINS.bsc,
    title: 'BNB Chain',
    Logo: <BscLogo />,
  },
  {
    chain: CHAINS.cronos,
    title: 'Cronos',
    Logo: <CronosLogo />,
  },
  {
    chain: CHAINS.base,
    title: 'Base',
    Logo: <BaseLogo />,
  },
  {
    chain: CHAINS.linea,
    title: 'Linea',
    Logo: <LineaLogo />,
  },
  {
    chain: CHAINS.scroll,
    title: 'Scroll',
    Logo: <ScrollLogo />,
  },
  {
    chain: CHAINS.manta,
    title: 'Manta Pacific',
    Logo: <MantaLogo />,
  },
  {
    chain: CHAINS.blast,
    title: 'Blast',
    Logo: <BlastLogo />,
  },
  {
    chain: CHAINS.metis,
    title: 'Metis',
    Logo: <MetisLogo />,
  },
  {
    chain: CHAINS.xLayer,
    title: 'X Layer',
    Logo: <XLayerLogo />,
  },
  {
    chain: CHAINS.arbitrum,
    title: 'Arbitrum',
    Logo: <ArbitrumLogo />,
  },
  {
    chain: CHAINS.zetachain,
    title: 'Zetachain',
    Logo: <ZetachainLogo />,
  },
  {
    chain: CHAINS.polygon,
    title: 'Polygon',
    Logo: <PolygonLogo />,
  },
  {
    chain: CHAINS.soneium,
    title: 'Soneium',
    Logo: <SoneiumLogo />,
  },
  {
    chain: CHAINS.unit0,
    title: 'Unit Zero',
    Logo: <Unit0Logo />,
  },
  {
    chain: CHAINS.hyper,
    title: 'Hyperliquid',
    Logo: <HyperLogo />,
  },
  {
    chain: CHAINS.zeroG,
    title: '0G',
    Logo: <ZeroGLogo />,
  },
  {
    chain: CHAINS.devnet,
    title: 'Devnet',
    Logo: <EthereumLogo />,
  },
] as const;

export const chainById: Record<number, (typeof chains)[number]> = {};
chains.forEach((c) => (chainById[c.chain.id] = c));

export const viewChains = [...chains]
  .sort((a, b) => (a.title < b.title ? -1 : 1))
  .filter((c) => SUPPORTED_CHAINS.includes(c.chain.id));

const ctViewChains = viewChains.filter((c) => CT_CHAINS.includes(c.chain.id));

export const ChainSwitcher = observer(() => {
  const { chainId: web3ChainId, setChainId: setWeb3ChainId } = store.web3Store;
  const { isCrossChain } = store.swapStore;
  const {
    chainId: ctChainId,
    isCopyTradingPage,
    setChainId: setCtChainId,
  } = store.copyTradingStore;
  const { isMobile, requestingChainId, t } = store.commonStore;

  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);

  const chainId = isCopyTradingPage ? ctChainId : web3ChainId;
  const currentChain = chainById[chainId];

  useClickOutside(rootRef, isMobile ? null : () => setIsOpen(false));

  const handleChainSelect = (chainId: number) => {
    setWeb3ChainId(chainId);
    if (CT_CHAINS.includes(chainId)) {
      setCtChainId(chainId);
    }
    setIsOpen(false);
  };

  const chains = isCopyTradingPage ? ctViewChains : viewChains;

  const Chains = () => (
    <>
      {chains.map((c) => (
        <S.Chain
          key={c.chain.id}
          onClick={() => handleChainSelect(c.chain.id)}
          isSelected={c === currentChain}
          disabled={!!requestingChainId}
        >
          <S.ChainLogo>{c.chain.id === requestingChainId ? <S.Loader /> : c.Logo}</S.ChainLogo>
          <span>{c.title}</span>
          {c === currentChain && <S.ChainSelectedIcon />}
        </S.Chain>
      ))}
    </>
  );

  return (
    <>
      <S.Root ref={rootRef}>
        <S.Select
          chainId={currentChain?.chain.id || null}
          onClick={() => setIsOpen(!isOpen)}
          disabled={isCrossChain}
        >
          {currentChain ? (
            <>
              <S.ChainLogo>{currentChain.Logo}</S.ChainLogo>
              <span>{currentChain.title}</span>
              <S.SelectArrow>
                <ArrowIcon />
              </S.SelectArrow>
            </>
          ) : (
            <>
              <span>{t('Select chain')}</span>
              <S.SelectArrow>
                <ArrowIcon />
              </S.SelectArrow>
            </>
          )}
        </S.Select>
        {isOpen && !isMobile && (
          <S.DesktopList>
            <Chains />
          </S.DesktopList>
        )}
      </S.Root>
      <Modal isOpen={isOpen && isMobile} onRequestClose={() => setIsOpen(false)} isSwipeable>
        <S.ModalContent>
          <S.ModalTitle>{t('Select Network')}</S.ModalTitle>
          <S.MobileList>
            <Chains />
          </S.MobileList>
        </S.ModalContent>
      </Modal>
    </>
  );
});
