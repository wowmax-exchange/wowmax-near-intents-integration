import Link from 'next/link';
import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div`
  position: relative;
`;

export const Select = styled.button<{ isOpen: boolean }>`
  ${resetButton};
  height: 36px;
  padding: 4px 8px 4px 6px;
  border-radius: 99px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: ${(props) => props.theme.colors.button.grey.bg};
  transition: 0.15s;

  svg:first-child {
    margin-left: 6px;
    width: 22px;
    transition: stroke 0.15s;

    path,
    rect {
      stroke: ${(props) => props.theme.colors.text};
    }
  }

  svg:last-child {
    margin-left: 6px;
    width: 16px;
    transition: stroke 0.15s;

    path {
      stroke: ${(props) => props.theme.colors.button.grey.text};
    }
  }

  &:hover {
    background: ${(props) => props.theme.colors.button.grey.hovered};

    span {
      color: ${(props) => props.theme.colors.title};
    }

    svg:first-child {
      path,
      rect {
        stroke: ${(props) => props.theme.colors.title};
      }
    }

    svg:last-child path {
      stroke: ${(props) => props.theme.colors.title};
    }
  }

  ${(props) =>
    props.isOpen &&
    css`
      svg:first-child {
        path,
        rect {
          stroke: ${(props) => props.theme.colors.title};
        }
      }

      svg:last-child {
        transform: rotate(180deg);
      }
    `}

  @media (max-width: 600px) {
    height: 30px;
    width: 58px;
    padding: 2px 4px 2px 10px;

    span {
      font-size: 14px;
    }
  }
`;

export const SelectedIcon = styled.div`
  flex-shrink: 0;
  margin-left: auto;
  width: 16px;
  height: 16px;
  background: transparent;
  mask-image: url('/images/icons/check.svg');
  mask-size: contain;
  transition: 0.15s;
`;

export const Menu = styled.div`
  padding: 8px 16px 16px;
  border-radius: 18px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#172347')};
  box-shadow: ${(props) => props.theme.colors.notifications.shadow};
  backdrop-filter: blur(15px);
  overflow: hidden;
`;

export const Nav = styled.nav`
  margin: 0px -16px;
  width: calc(100% + 32px);
`;

export const NavIcon = styled.div`
  margin-right: 16px;
  width: 20px;
  display: flex;
  justify-content: center;

  svg {
    width: 20px;

    path {
      fill: ${(props) => props.theme.colors.text};
    }
  }

  &[data-link-caption='Swap'],
  &[data-link-caption='Statistics'],
  &[data-link-caption='Copy Trading'],
  &[data-link-caption='Docs'] {
    svg {
      width: 18px;
    }
  }

  &[data-link-caption='Audit'] {
    svg {
      margin: 0px -5px;
      width: 27px;
    }
  }
`;

export const NavLink = styled(Link)<{ $isActive: boolean }>`
  height: 36px;
  width: 100%;
  padding: 4px 12px;
  display: flex;
  align-items: center;
  font-size: 18px;
  background: transparent;
  color: ${(props) => props.theme.colors.text2};
  text-decoration: none;
  position: relative;
  transition: 0.15s;

  span {
    margin-right: 16px;
  }

  &:hover {
    background: ${(props) => (props.theme.mode === 'light' ? '#ecf3ff' : '#2C417A')};
    color: ${(props) => props.theme.colors.accent2};

    ${NavIcon} {
      svg path {
        fill: ${(props) => props.theme.colors.accent2};
      }
    }
  }

  ${(props) =>
    props.$isActive &&
    css`
      background: ${(props) => (props.theme.mode === 'light' ? '#ecf3ff' : '#2C417A')};
      pointer-events: none;

      ${SelectedIcon} {
        background: ${(props) => props.theme.colors.chainSwitcher.chainActiveIcon} !important;
      }
    `}
`;

export const List = styled.ul`
  margin: 0;
  padding: 0;
`;

export const Item = styled.li`
  list-style-type: none;
`;

export const Divider = styled.div`
  margin: 8px -16px 16px;
  width: calc(100% + 32px);
  height: 1px;
  background: ${(props) => props.theme.colors.border};
`;

export const Marquee = styled.div`
  display: flex;
  align-items: center;

  > span {
    margin-right: 16px;
    flex-basis: 90px;
    text-align: left;
    color: ${(props) => props.theme.colors.text};
  }
`;
