import Link from 'next/link';
import styled, { css } from 'styled-components';

export const Root = styled.div`
  width: 100%;
  max-width: 1210px;
  margin: 80px auto;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 1000px) {
    margin: 20px 0px 30px;
  }

  @media (max-width: 600px) {
    margin: 20px 0px;
  }
`;

export const TitleBlock = styled.div`
  width: 100%;
  margin-bottom: 80px;
  display: flex;
  align-items: center;

  @media (max-width: 1000px) {
    margin-bottom: 40px;
    flex-direction: column;
  }

  @media (max-width: 600px) {
    margin-bottom: 32px;
  }
`;

export const TitleBlockLeft = styled.div`
  width: 100%;

  @media (max-width: 1000px) {
    margin-bottom: 32px;
  }

  @media (max-width: 600px) {
    display: none;
  }
`;

export const TitleBlockRight = styled.div`
  width: 100%;
`;

export const ToSwapLink = styled(Link)`
  padding-top: 4px;
  display: flex;
  align-items: center;
  font-size: 20px;
  color: ${(props) => props.theme.colors.text};
  text-decoration: none;
  transition: 0.15s;

  span {
    padding-top: 2px;
  }

  svg {
    margin-right: 8px;

    path {
      fill: ${(props) => props.theme.colors.text};
      transition: 0.15s;
    }
  }

  &:hover {
    color: ${(props) => props.theme.colors.title};

    svg path {
      fill: ${(props) => props.theme.colors.title};
    }
  }

  @media (max-width: 600px) {
    font-size: 18px;

    svg {
      margin-right: 4px;
    }
  }
`;

export const Title = styled.h1`
  margin: 0;
  /* margin-bottom: 80px; */
  flex-shrink: 0;
  font-size: 46px;

  @media (max-width: 1000px) {
    /* margin-bottom: 40px; */
    font-size: 38px;
  }

  @media (max-width: 600px) {
    /* margin-bottom: 32px; */
    font-size: 32px;
  }
`;

export const TotalsWrapper = styled.div`
  width: 100%;
  margin-bottom: 100px;
  display: flex;
  justify-content: center;

  @media (max-width: 1000px) {
    margin-bottom: 80px;
  }

  @media (max-width: 600px) {
    margin-bottom: 40px;
  }
`;

export const ChartsWrapper = styled.div`
  width: 100%;
  margin-bottom: 100px;
  border-radius: 28px;
  display: flex;
  background: ${(props) => props.theme.colors.stats.blockBg};
  box-shadow: ${(props) => props.theme.colors.form.shadow};
  backdrop-filter: blur(8px);

  ${(props) =>
    props.theme.mode === 'dark' &&
    css`
      border: 1px solid ${props.theme.colors.border};
    `}

  @media (max-width: 1000px) {
    max-width: 660px;
    margin-bottom: 80px;
    flex-direction: column;
    background: transparent;
    box-shadow: none;
    backdrop-filter: none;
    border: none;

    > :first-child {
      margin-bottom: 40px;
    }
  }

  @media (max-width: 600px) {
    margin-bottom: 60px;
  }
`;

export const ChartDivider = styled.div`
  margin: 24px 0px;
  width: 1px;
  height: calc(100% - 48px);
  flex-shrink: 0;
  background-color: ${(props) => props.theme.colors.borderLight};

  @media (max-width: 1000px) {
    display: none;
  }
`;

export const TransactionsWrapper = styled.div`
  width: 100%;
`;
