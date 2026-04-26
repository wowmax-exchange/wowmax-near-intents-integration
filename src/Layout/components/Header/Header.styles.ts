import Link from 'next/link';
import styled, { css } from 'styled-components';

export const Root = styled.header`
  width: 100%;
  height: 60px;
  display: flex;
  align-items: center;

  @media (max-width: 600px) {
    height: auto;
    padding: 10px 0px 10px;
  }
`;

export const Logo = styled.a`
  &.wowmax-logo_small {
    display: none;
  }

  @media (max-width: 1300px) {
    &.wowmax-logo_big {
      display: none;
    }

    &.wowmax-logo_small {
      display: block;
    }
  }

  @media (max-width: 1000px) {
    display: none !important;
  }
`;

export const Nav = styled.nav`
  margin: 0px 40px;
  flex-basis: 460px;

  ul {
    margin: 0;
    padding: 0;
    display: flex;
    justify-content: space-around;
    align-items: center;
  }

  li {
    position: relative;
    list-style-type: none;
    white-space: nowrap;
  }

  @media (max-width: 1200px) {
    margin: 0px 20px 0px 0px;
  }

  @media (max-width: 1000px) {
    display: none;
  }
`;

export const NavLink = styled(Link)<{ $isActive: boolean }>`
  padding: 4px;
  display: block;
  font-size: 18px;
  color: ${(props) => props.theme.colors.text2};
  text-decoration: none;
  position: relative;
  transition: 0.15s;

  &:hover {
    color: ${(props) => props.theme.colors.accent2};
  }

  ${(props) =>
    props.$isActive &&
    css`
      color: ${props.theme.colors.accent2};

      &:after {
        content: '';
        display: block;
        width: calc(100% - 8px);
        height: 1px;
        position: absolute;
        left: 4px;
        bottom: -4px;
        background: ${props.theme.colors.accent2};
      }
    `}
`;

export const Buttons = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  @media (max-width: 1000px) {
    flex-grow: 1;
  }

  @media (max-width: 600px) {
    padding-right: 0;
  }
`;

export const ChainSwitcherWrapper = styled.div`
  margin-right: 8px;
`;

export const WalletButtonWrapper = styled.div`
  margin-right: 8px;
  flex-shrink: 0;

  @media (max-width: 600px) {
    margin-right: 0px;
  }
`;

export const ThemeSwitcherWrapper = styled.div`
  margin-right: 8px;

  @media (max-width: 600px) {
    display: none;
  }
`;

export const LangWrapper = styled.div`
  margin-right: 8px;

  @media (max-width: 600px) {
    display: none;
  }
`;

export const HeaderMenuWrapper = styled.div`
  @media (max-width: 600px) {
    display: none;
  }
`;
