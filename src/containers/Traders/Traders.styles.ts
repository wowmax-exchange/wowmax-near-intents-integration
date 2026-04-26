import Link from 'next/link';
import { isSafari } from 'react-device-detect';
import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div`
  width: 100%;
  max-width: 1264px;
  margin: 24px auto 80px;
  position: relative;
  z-index: 1;

  @media (max-width: 1000px) {
    margin: 0px 0px 20px;
  }

  @media (max-width: 600px) {
    margin: 0px 0px 20px;
  }
`;

export const MobileTitle = styled.h2`
  display: none;
  margin: 0;
  margin-right: auto;
  position: relative;
  font-size: 22px;

  @media (max-width: 1000px) {
    display: block;
  }

  @media (max-width: 1000px) {
    font-size: 20px;
  }
`;

export const Header = styled.div`
  width: 100%;
  margin-bottom: 16px;
  padding: 0px 16px 12px 16px;
  display: flex;
  justify-content: space-between;
  z-index: 20;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};

  @media (max-width: 1000px) {
    width: calc(100% + 40px);
    margin: 0px -20px 16px;
    padding: 12px 20px;
    flex-direction: column;
    position: sticky;
    top: 16px;
    background: ${(props) => props.theme.body.bgColor};
    border-bottom: 1px solid ${(props) => props.theme.colors.border};
  }

  @media (max-width: 600px) {
    width: calc(100% + 16px);
    margin: 0px -8px 16px;
    padding: 8px 8px;
    top: ${isSafari ? '16px' : '8px'};
  }
`;

export const HeaderLeft = styled.div`
  flex-grow: 1;
  display: flex;

  @media (max-width: 1000px) {
    order: 3;
    max-width: 400px;
    min-width: fit-content;
    margin: 0 auto;
    padding-top: 12px;
  }
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;

  @media (max-width: 1000px) {
    display: none;
  }
`;

export const ModalAnchor = styled.div`
  position: absolute;
  left: 0;
  top: 12px;

  @media (max-width: 600px) {
    top: 0px;
  }
`;

export const SortSelectWrapper = styled.div`
  margin-right: 6px;
  display: block;
`;

export const PeriodSelectWrapper = styled.div`
  margin-right: 6px;
`;

export const FiltersNumber = styled.div<{ hidden?: boolean }>`
  margin-left: 8px;
  width: 18px;
  height: 18px;
  border-radius: 18px;
  display: ${(props) => (props.hidden ? 'none' : 'flex')};
  align-items: center;
  justify-content: center;
  background: ${(props) => props.theme.colors.blue};
  font-family: 'Roboto';
  font-size: 11px;
  font-weight: 500;
  color: #fff;
`;

export const FiltersButton = styled.button<{ isActive?: boolean }>`
  ${resetButton}
  margin-right: 6px;
  flex-shrink: 0;
  height: 36px;
  padding: 0px 8px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  background: ${(props) =>
    props.isActive ? props.theme.colors.accent : props.theme.colors.button.grey.bg};
  font-family: 'Roboto';
  font-size: 16px;
  color: ${(props) => (props.isActive ? '#fff' : props.theme.colors.button.grey.text)};
  transition: 0.15s;

  span {
  }

  svg {
    margin-right: 6px;
    width: 16px;
    height: 16px;

    path {
      fill: ${(props) => (props.isActive ? '#fff' : props.theme.colors.button.grey.text)};
      transition: 0.15s;
    }
  }

  &:hover {
    background: ${(props) =>
      props.isActive ? props.theme.colors.accent : props.theme.colors.button.grey.hovered};
    color: ${(props) => (props.isActive ? '#fff' : props.theme.colors.title)};

    svg path {
      fill: ${(props) => (props.isActive ? '#fff' : props.theme.colors.title)};
    }
  }

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }

  @media (max-width: 600px) {
    height: 32px;
    font-size: 14px;
  }

  @media (max-width: 370px) {
    span {
      display: none;
    }

    svg {
      margin-right: 0;
    }
  }
`;

export const FavoriteButton = styled.button<{ isActive: boolean }>`
  ${resetButton}
  display: flex;
  flex-shrink: 0;
  height: 36px;
  width: 36px;
  border-radius: 8px;
  justify-content: center;
  align-items: center;
  background: ${(props) => props.theme.colors.button.grey.bg};
  transition: 0.15s;

  svg {
    width: 16px;
    height: 16px;

    path {
      transition: 0.15s;
    }
  }

  @media (hover: hover) {
    &:hover {
      background: ${(props) => props.theme.colors.button.grey.hovered};
    }
  }

  ${(props) =>
    props.isActive
      ? css`
          svg path {
            fill: ${(props) => props.theme.colors.blue};
            stroke: transparent;
          }

          @media (hover: hover) and (min-width: 600px) {
            &:hover {
              svg path {
                fill: ${(props) => props.theme.colors.button.grey.text};
                stroke: transparent;
              }
            }
          }
        `
      : css`
          svg path {
            fill: transparent;
            stroke: ${(props) => props.theme.colors.button.grey.text};
          }

          @media (hover: hover) and (min-width: 600px) {
            &:hover {
              svg path {
                fill: ${(props) => props.theme.colors.blue};
                stroke: transparent;
              }
            }
          }
        `}

  @media (max-width: 1000px) {
    margin-left: auto;
  }

  @media (max-width: 600px) {
    height: 32px;
    width: 32px;
  }
`;

export const SearchInputWrapper = styled.div`
  margin-right: 6px;
  width: 100%;
  max-width: 410px;
  flex-shrink: 1;

  @media (max-width: 1000px) {
    display: none;
  }
`;

export const FAQ = styled.a`
  margin-left: 6px;
  flex-shrink: 0;
  height: 36px;
  padding: 0px 10px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${(props) => props.theme.colors.form.notification.bg.success};
  font-size: 16px;
  color: ${(props) => props.theme.colors.title};
  transition: 0.15s;
  text-decoration: none;

  span {
    padding-top: 2px;
  }

  svg {
    margin-right: 8px;
    width: 16px;
    height: 16px;

    path {
      fill: ${(props) => props.theme.colors.button.grey.text};
      transition: 0.15s;
    }
  }

  &:hover {
    text-decoration: underline;
  }

  /* Desktop only - hide on tablet */
  &[data-desktop-only] {
    margin-right: 4px;

    @media (max-width: 1000px) {
      display: none;
    }
  }

  @media (max-width: 600px) {
    height: 32px;
    padding: 0px 8px;
    font-size: 14px;

    svg {
      margin-right: 6px;
      width: 14px;
      height: 14px;
    }
  }
`;

/* Search button - show on tablet (not just mobile) */
export const SearchButton = styled.button<{ isOpen: boolean; isActive: boolean }>`
  ${resetButton}
  display: none;
  margin-right: 4px;
  flex-shrink: 0;
  height: 36px;
  width: 36px;
  border-radius: 8px;
  justify-content: center;
  align-items: center;
  position: relative;
  background: ${(props) => props.theme.colors.button.grey.bg};
  transition: 0.15s;

  svg {
    width: 16px;
    height: 16px;

    path {
      stroke: ${(props) => props.theme.colors.button.grey.text};
      transition: 0.15s;
    }
  }

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }

  ${(props) =>
    props.isOpen &&
    css`
      background: ${(props) => props.theme.colors.button.grey.hovered};

      svg path {
        stroke: ${(props) => props.theme.colors.button.grey.hoveredText};
      }
    `}

  ${(props) =>
    props.isActive &&
    css`
      &:after {
        content: '';
        width: 8px;
        height: 8px;
        border-radius: 8px;
        position: absolute;
        top: -1px;
        right: -1px;
        background: ${(props) => props.theme.colors.blue};
      }
    `}

  /* Show on tablet, not just mobile */
  @media (max-width: 1000px) {
    display: flex;
  }

  @media (max-width: 600px) {
    height: 32px;
    width: 32px;
  }
`;

/* Mobile search wrapper - show on tablet too */
export const MobileSearchWrapper = styled.div`
  display: none;
  order: 4;
  margin-top: 8px;
  width: 100%;

  input {
    background: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#000')};
  }

  @media (max-width: 1000px) {
    display: block;
    max-width: 400px;
    margin: 8px auto 0;
  }
`;

export const PortfolioWrapper = styled.div`
  display: flex;
  align-items: center;

  > span {
    margin-right: 8px;
    font-size: 18px;
    color: ${(props) => props.theme.colors.text2};
    white-space: nowrap;
  }

  @media (max-width: 600px) {
    > span {
      display: none;
    }
  }
`;

export const Portfolio = styled(Link)`
  height: 36px;
  min-width: 100px;
  padding: 0px 12px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  background: ${(props) =>
    props.theme.mode === 'light' ? '#ffffffcc' : props.theme.colors.button.grey.bg};
  border: 2px solid ${(props) => props.theme.colors.accent};
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: bold;
  color: ${(props) => props.theme.colors.title};
  text-decoration: none;
  transition: 0.15s;

  &:visited {
    color: ${(props) => props.theme.colors.title};
  }

  svg {
    margin-right: 8px;
    width: 18px;
    height: 18px;

    path {
      fill: ${(props) => props.theme.colors.text};
    }
  }

  &:hover {
    background: ${(props) =>
      props.theme.mode === 'light' ? '#fff' : props.theme.colors.button.grey.hovered};
  }

  @media (max-width: 600px) {
    margin-right: 0px;
    height: 32px;
    min-width: 80px;
    padding: 0px 8px 0px 8px;
    font-size: 14px;
  }
`;

export const MobileWalletsAmount = styled.div`
  display: none;
  order: 2;
  margin-bottom: 0;
  padding: 16px 0 0;
  font-family: 'Roboto';
  width: 100%;

  b {
    color: ${(props) => props.theme.colors.title};
  }

  > span:first-child {
    flex: 1;
  }

  ${FAQ} {
    height: 32px;
    padding: 0px 10px;
    font-size: 14px;

    svg {
      margin-right: 6px;
      width: 14px;
      height: 14px;
    }
  }

  @media (max-width: 1000px) {
    padding-top: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    max-width: 400px;
    min-width: fit-content;
    margin: 0 auto;
  }

  @media (max-width: 600px) {
    max-width: 360px;
  }
`;

export const CategoryRow = styled.div`
  display: flex;
  gap: 6px;
  padding: 0 16px 12px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 1000px) {
    padding: 0 20px 12px;
  }
  @media (max-width: 600px) {
    padding: 0 8px 8px;
  }
`;

export const CategoryChip = styled.button<{ isActive: boolean }>`
  ${resetButton}
  white-space: nowrap;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
  border: 1px solid ${(p) => (p.isActive ? p.theme.colors.accent : p.theme.colors.border)};
  background: ${(p) => (p.isActive ? p.theme.colors.accent : 'transparent')};
  color: ${(p) => (p.isActive ? '#fff' : p.theme.colors.text)};

  &:hover {
    border-color: ${(p) => p.theme.colors.accent};
  }
`;

export const Divider = styled.div`
  display: none;
`;

export const DesktopTraders = styled.div`
  @media (max-width: 1000px) {
    display: none;
  }
`;

export const CardWrapper = styled.div`
  width: 100%;
  max-width: 400px;
`;

export const Cards = styled.div`
  margin: -16px -16px 32px;
  width: calc(100% + 32px);
  display: flex;
  flex-wrap: wrap;
  justify-content: center;

  > * {
    margin: 16px;
  }

  @media (max-width: 600px) {
    margin: 0px;
    width: 100%;
    flex-direction: column;
    align-items: center;

    > * {
      margin: 0px;
      margin-bottom: 20px;
    }
  }
`;

export const InfiniteScrollLoader = styled.div`
  width: 100%;
  padding: 10px 0px;
  font-size: 18px;
  text-align: center;
  position: relative;

  i {
    position: absolute;
    bottom: 0px;
    width: 0px;
    height: 400px;
  }
`;

export const Message = styled.div`
  margin: 0 auto;
  width: 100%;
  max-width: 600px;
  padding: 100px 0px 100px;
  font-size: 22px;
  font-family: 'Adam', 'Roboto', sans-serif;
  color: ${(props) => props.theme.colors.title};
  text-align: center;
  white-space: pre-wrap;
  word-wrap: break-word;

  img {
    margin: 32px auto 0px;
    width: 160px;
  }

  @media (max-width: 600px) {
    font-size: 18px;
  }
`;

export const EmptyCard = styled.div`
  width: 400px;
  height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 24px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#020B2A')};

  @media (max-width: 600px) {
    width: 100%;
    max-width: 400px;
    box-shadow: 0px 4px 25px 0px rgba(5, 75, 255, 0.1);
  }
`;

export const Footer = styled.div`
  display: flex;
  justify-content: space-between;

  @media (max-width: 1000px) {
    justify-content: center;
  }
`;

export const FooterBanner = styled.div`
  margin-right: 20px;
  padding: 12px 16px;
  border-radius: 8px;
  background: #1b1a4d;
  font-family: 'Roboto';
  font-size: 16px;
  color: #fff;

  b {
    color: #49e7a5;
  }

  a {
    color: #49e7a5;
  }
`;

export const FooterTitle = styled.h2`
  margin: 0;
  font-family: 'Roboto';
  font-size: 18px;
  color: ${(props) => props.theme.colors.text2};

  b {
    color: ${(props) => props.theme.colors.title};
  }

  @media (max-width: 1000px) {
    display: none;
  }
`;

export const PositiveStat = styled.span`
  color: ${(props) => props.theme.colors.green};
  font-weight: 500;
`;

export const NegativeStat = styled.span`
  color: ${(props) => props.theme.colors.red};
  font-weight: 500;
`;
