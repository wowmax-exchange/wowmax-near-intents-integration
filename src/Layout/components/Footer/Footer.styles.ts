import Link from 'next/link';
import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.footer`
  padding: 4px 0px 8px;
  display: flex;
  justify-content: center;
`;

export const Nav = styled.nav`
  margin: 0px -14px;
  width: calc(100% + 28px);
  max-width: 612px;

  ul {
    margin: 0;
    padding: 0;
    display: flex;
    justify-content: space-between;
  }

  li {
    flex-basis: 80px;
    margin: 0px;
    display: flex;
    justify-content: center;
    list-style-type: none;
    white-space: nowrap;
  }
`;

export const NavIcon = styled.div`
  height: 28px;

  svg {
    width: 24px;

    path,
    rect {
      stroke: ${(props) => props.theme.colors.text};
    }
  }

  @media (max-width: 600px) {
    height: 26px;

    svg {
      width: 21px;
    }
  }
`;

export const NavLink = styled(Link)<{ $isActive?: boolean }>`
  ${resetButton}
  padding: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  font-family: 'Roboto';
  font-size: 14px;
  color: ${(props) => props.theme.colors.text};

  ${(props) =>
    props.$isActive &&
    css`
      color: ${props.theme.colors.accent2};

      ${NavIcon} svg {
        path,
        rect {
          stroke: ${props.theme.colors.accent2};
        }
      }
    `}

  @media (max-width: 600px) {
    font-size: 10px;
  }
`;
