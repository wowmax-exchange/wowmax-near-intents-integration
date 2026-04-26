import styled, { css } from 'styled-components';

import { Loader as LoaderComponent } from 'components/Button/Button.styles';
import { CHAINS } from 'consts';
import { cardTitle, resetButton } from 'styles/common';

const COLORS = {
  [CHAINS.ethereum.id]: 'linear-gradient(90deg, #2A37D4 0%, #5183E6 100%)',
  [CHAINS.bsc.id]: 'linear-gradient(90deg, #C69704 0%, #F0B90B 100%)',
  [CHAINS.cronos.id]: 'linear-gradient(90deg, #2EB77F 0%, #008AF0 100%)',
  [CHAINS.base.id]: 'linear-gradient(90deg, #0E2AF6 0%, #688CF7 100%)',
  [CHAINS.linea.id]: 'linear-gradient(90deg, #3DD0F5 0%, #3DD0F5 100%)',
  [CHAINS.scroll.id]: 'linear-gradient(90deg, #F08C38 0%, #F2A364 100%)',
  [CHAINS.manta.id]: 'linear-gradient(90deg, #4F27E9 0%, #3B8CF3 100%)',
  [CHAINS.blast.id]: 'linear-gradient(90deg, #393930 40%, #8B8B04 100%)',
  [CHAINS.metis.id]: 'linear-gradient(90deg, #0056FD 40%, #00D2FF 100%)',
  [CHAINS.xLayer.id]: 'linear-gradient(90deg, #232323 40%, #4b4b4b 100%)',
  [CHAINS.arbitrum.id]: 'linear-gradient(90deg, #005681 40%, #0a2651 100%)',
  [CHAINS.zetachain.id]: 'linear-gradient(90deg, #00815e 40%, #0a2651 100%)',
  [CHAINS.polygon.id]: 'linear-gradient(90deg, #57077f 40%, #0a2651 100%)',
  [CHAINS.soneium.id]: 'linear-gradient(90deg, #ffffff1c 40%, #000000 100%)',
  [CHAINS.unit0.id]: 'linear-gradient(90deg, #ffffff1c 40%, #000000 100%)',
  [CHAINS.hyper.id]: 'linear-gradient(90deg, #0f8f7f 40%, #3aa392 100%)',
  [CHAINS.zeroG.id]: 'linear-gradient(90deg, #9200E1 40%, #B75FFF 100%)',
  [CHAINS.devnet.id]: 'linear-gradient(90deg, grey 40%, grey 100%)',
};

const COLORS_LIGHTER = {
  [CHAINS.ethereum.id]: 'linear-gradient(90deg, #4B59FD 0%, #6C9DFD 100%)',
  [CHAINS.bsc.id]: 'linear-gradient(90deg, #E9B91F 0%, #FCCF3F 100%)',
  [CHAINS.cronos.id]: 'linear-gradient(90deg, #3ACE92 0%, #52B6FF 100%)',
  [CHAINS.base.id]: 'linear-gradient(90deg, #3B52FF 0%, #5A83FD 100%)',
  [CHAINS.linea.id]: '#3DD0F5',
  [CHAINS.scroll.id]: 'linear-gradient(90deg, #FF684B 0%, #F3A258 100%)',
  [CHAINS.manta.id]: 'linear-gradient(90deg, #3B8CF3 0%, #48D7F3 100%)',
  [CHAINS.blast.id]: 'linear-gradient(90deg, #303030 40%, #FCFC03 100%)',
  [CHAINS.metis.id]: 'linear-gradient(90deg, #78A6FF 40%, #00D2FF 100%)',
  [CHAINS.xLayer.id]: 'linear-gradient(90deg, #252525 40%, #7b7b7b 100%)',
  [CHAINS.arbitrum.id]: 'linear-gradient(90deg, #2e62a5 40%, #769feb 100%)',
  [CHAINS.zetachain.id]: 'linear-gradient(90deg, #45cd57 40%, #5f854b 100%)',
  [CHAINS.polygon.id]: 'linear-gradient(90deg, #731583 40%, #0a2651 100%)',
  [CHAINS.soneium.id]: 'linear-gradient(90deg, #00000096 40%, #000000 100%)',
  [CHAINS.unit0.id]: 'linear-gradient(90deg, #000000ff 40%, #ffffff 100%)',
  [CHAINS.hyper.id]: 'linear-gradient(90deg, #36b1a2 40%, #72cbbd 100%)',
  [CHAINS.zeroG.id]: 'linear-gradient(90deg, #CB8AFF 40%, #D5A3FF 100%)',
  [CHAINS.devnet.id]: 'linear-gradient(90deg, grey 40%, grey 100%)',
};

export const Root = styled.div`
  position: relative;
  z-index: 10;
`;

export const ChainLogo = styled.div`
  width: 18px;
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    width: 100%;
    height: auto;
    transition: 0.15s;

    path {
      fill: ${(props) => props.theme.colors.text};
    }
  }

  > * {
    margin: 0;
  }

  @media (max-width: 600px) {
    width: 24px;
  }
`;

export const SelectArrow = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;

  svg {
    height: 16px;
    width: 16px;

    path {
      stroke: #fff;
    }
  }
`;

export const Select = styled.button<{ chainId: number | null }>`
  ${resetButton};
  min-width: 180px;
  height: 36px;
  padding: 0px 10px;
  display: flex;
  align-items: center;
  border-radius: 100px;
  outline: 1px solid transparent;
  outline-offset: -1px;
  color: #fff;
  cursor: pointer;
  transition: 0.15s;

  background: ${(props) => {
    if (!props.chainId) return props.theme.colors.gradient;
    return (props.theme.mode === 'light' ? COLORS_LIGHTER : COLORS)[props.chainId];
  }};

  ${ChainLogo} {
    width: 18px;

    svg path {
      fill: #fff;
    }
  }

  span {
    margin: 0px 4px 0px 8px;
    padding-top: 2px;
  }

  :hover,
  :focus {
    outline-color: ${(props) => props.theme.colors.chainSwitcher.hoveredBorder};
    transition: 0.15s;
  }

  :disabled {
    opacity: 0.2;
    filter: grayscale(70%);
  }

  @media (max-width: 600px) {
    min-width: 160px;
  }
`;

export const Chain = styled.button<{ isSelected?: boolean }>`
  ${resetButton};
  height: 36px;
  width: 100%;
  padding: 6px 10px;
  display: flex;
  align-items: center;
  background: transparent;
  color: ${(props) => props.theme.colors.text};
  transition: 0.15s;
  cursor: pointer;

  img {
    width: 16px;
  }

  span {
    margin-left: 8px;
    padding-top: 2px;
    text-align: left;
  }

  :hover {
    background: ${(props) => props.theme.colors.chainSwitcher.chainActive};
    color: ${(props) => props.theme.colors.textHovered};
    transition: 0.15s;

    svg path {
      fill: ${(props) => props.theme.colors.title};
    }
  }

  :disabled {
    cursor: default;
    opacity: 0.8;
  }

  ${(props) =>
    props.isSelected &&
    css`
      pointer-events: none;
      background: ${(props) => props.theme.colors.chainSwitcher.chainActive} !important;
      color: ${(props) => props.theme.colors.title};

      ${ChainLogo} {
        svg path {
          fill: ${(props) => props.theme.colors.title};
        }
      }
    `}
`;

export const ChainSelectedIcon = styled.div`
  flex-shrink: 0;
  margin-left: auto;
  width: 16px;
  height: 16px;
  background: ${(props) => props.theme.colors.chainSwitcher.chainActiveIcon};
  mask-image: url('/images/icons/check.svg');
  mask-size: contain;
`;

export const DesktopList = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  width: 100%;
  border-radius: 18px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => props.theme.colors.chainSwitcher.bg};
  box-shadow: ${(props) => props.theme.colors.chainSwitcher.shadow};
  backdrop-filter: blur(15px);
  overflow: hidden;
`;

export const MobileList = styled.div`
  margin: -4px;
  width: calc(100% + 8px);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;

  ${Chain} {
    margin: 4px;
    width: calc(50% - 8px);
    min-height: 56px;
    padding: 16px 8px 16px 16px;
    border-radius: 16px;
    background: ${(props) => props.theme.colors.chainSwitcher.chain};
    font-size: 16px;

    span {
      margin-left: 14px;
      margin-right: 8px;
    }
  }
`;

export const ModalContent = styled.div``;

export const ModalTitle = styled.div`
  ${cardTitle}
  margin-bottom: 16px;
  text-align: left;
`;

export const Loader = styled(LoaderComponent)`
  margin: 0;
`;
