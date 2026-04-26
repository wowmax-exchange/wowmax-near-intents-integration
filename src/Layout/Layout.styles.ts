import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

import { Root as Header } from './components/Header/Header.styles';

export const Root = styled.div<{ hideBgImage: boolean; isWhite: boolean }>`
  width: 100%;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  background-color: ${(props) => props.theme.body.bgColor};
  background-image: url(${(props) => `/images/${props.theme.body.bgImage}`});
  background-position: center;
  background-attachment: fixed;
  background-size: cover;
  position: relative;

  @media (max-width: 1000px) {
    padding: 60px 0px 65px;
  }

  @media (max-width: 600px) {
    padding: 53px 0px 58px;
  }

  ${(props) =>
    props.hideBgImage &&
    css`
      @media (max-width: 1880px) {
        background-image: none;
      }

      @media (max-height: 800px) {
        background-image: none;
      }
    `}

  ${(props) =>
    props.isWhite &&
    props.theme.mode === 'light' &&
    css`
      @media (max-width: 600px) {
        background-image: none;
        background-color: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#041150')};
      }
    `}
`;

export const Content = styled.div`
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 20px;

  @media (max-width: 600px) {
    padding: 0 8px;
  }
`;

export const HeaderWrapper = styled.div`
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => (props.theme.mode === 'light' ? props.theme.colors.bg : '#030514')};
  position: relative;
  z-index: 10;

  @media (max-width: 1000px) {
    width: 100%;
    position: fixed;
    top: 0;
    background: ${(props) => props.theme.body.bgColor};
  }

  @media (max-width: 600px) {
    ${Header} {
      padding: 8px 0px;
    }
  }
`;

export const Body = styled.main`
  flex-grow: 1;
  width: 100%;
  display: flex;

  ${Content} {
    flex-grow: 1;
    display: flex;
  }
`;

export const FooterWrapper = styled.div`
  display: none;
  position: fixed;
  z-index: 10;
  bottom: 0;
  left: 0;
  width: 100vw;
  border-top: 1px solid ${(props) => props.theme.colors.footer.mobileButtonsBorder};
  border-bottom: 1px solid ${(props) => props.theme.colors.footer.mobileButtonsBorder};
  background: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#000')};

  @media (max-width: 1000px) {
    display: block;
  }
`;

export const Message = styled.h2`
  width: 100%;
  max-width: 800px;
  margin: 30vh auto;
  margin: 30svh auto;
  font-size: 40px;
  text-align: center;
`;

export const MarqueeWrapper = styled.div`
  width: 100%;
  position: relative;
`;

export const MarqueeDotButton = styled.button`
  ${resetButton};
  padding: 6px;
  border-top-right-radius: 16px;
  background: #242f68;

  @media (max-width: 1000px) {
    display: none;
  }
`;
