import Link from 'next/link';
import styled, { css } from 'styled-components';

export const Root = styled.div`
  min-width: 320px;

  @media (max-width: 600px) {
    min-width: 0px;
    padding-bottom: 32px;
  }
`;

export const Logo = styled.a`
  margin-bottom: 56px;
  display: flex;
  justify-content: center;
`;

export const Nav = styled.nav`
  width: 100%;

  ul {
    margin: 0;
    margin-bottom: -16px;
    padding: 0;
    width: 100%;
    height: 86px;
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    align-items: center;
  }

  li {
    margin: 0;
    margin-bottom: 16px;
    padding: 0;
    min-width: 100px;
    list-style-type: none;
  }
`;

export const NavIcon = styled.div`
  margin-right: 8px;
  width: 20px;
  display: flex;
  justify-content: center;

  svg {
    width: 18px;

    path {
      fill: ${(props) => props.theme.colors.text};
    }
  }

  &[data-link-caption='Swap'],
  &[data-link-caption='Statistics'],
  &[data-link-caption='Copy Trading'],
  &[data-link-caption='Docs'] {
    svg {
      width: 15px;
    }
  }

  &[data-link-caption='Audit'] {
    svg {
      margin: 0px -5px;
      width: 23px;
    }
  }
`;

export const NavLink = styled(Link)<{ $isActive: boolean }>`
  /* margin-right: 8px; */
  padding: 4px 0px;
  display: flex;
  align-items: center;
  font-size: 16px;
  color: ${(props) => props.theme.colors.text2};
  text-decoration: none;

  ${(props) =>
    props.$isActive &&
    css`
      color: ${props.theme.colors.accent2};

      span {
        position: relative;
      }

      span:after {
        content: '';
        display: block;
        width: 100%;
        height: 1px;
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        bottom: -4px;
        background: ${props.theme.colors.accent2};
      }

      ${NavIcon} svg path {
        fill: ${props.theme.colors.accent2};
      }
    `}
`;

export const Divider = styled.div`
  margin: 32px 0px;
  width: 100%;
  height: 1px;
  background: ${(props) => props.theme.colors.footer.mobileButtonsBorder};
`;

export const Toggles = styled.div`
  > * {
    margin-bottom: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 16px;

    &:last-child {
      margin-bottom: 0;
    }
  }
`;

export const Theme = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
`;
