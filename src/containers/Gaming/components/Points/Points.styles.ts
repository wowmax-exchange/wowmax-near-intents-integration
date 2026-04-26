import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

export const Root = styled.div`
  width: 100%;
`;

export const TotalNumber = styled.div`
  margin-bottom: 24px;
  width: 100%;
  padding: 24px 16px;
  border-radius: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${(props) => props.theme.colors.gaming.points.amountBg};

  img {
    margin: 0px 5px -15px -10px;
  }

  span {
    padding-top: 8px;
    font-size: 63px;
    color: ${(props) => props.theme.colors.title};
  }

  @media (max-width: 600px) {
    margin-bottom: 16px;

    img {
      margin: 0px 5px -10px -10px;
    }

    span {
      font-size: 42px;
    }
  }
`;

export const PositionBlock = styled.div`
  margin-bottom: 24px;
`;

export const Position = styled.div`
  margin-bottom: 16px;
  display: flex;
  justify-content: center;
  align-items: center;

  span {
    margin: 0 16px;
    font-family: 'Roboto';
    font-size: 32px;
    color: ${(props) => props.theme.colors.title};
  }
`;

export const PositionDecor = styled.img<{ isRight?: boolean }>`
  ${(props) =>
    props.isRight &&
    css`
      transform: scaleX(-1);
    `}
`;

export const PositionText = styled.div`
  font-family: 'Roboto';
  font-size: 16px;
  line-height: 1.5;
  text-align: center;
`;

export const LeaderbordButton = styled.button`
  ${resetButton};
  margin-left: 4px;
  display: inline-block;
  position: relative;

  span {
    position: relative;
    background: ${(props) => props.theme.colors.form.max};
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    line-height: 100%;
    color: ${(props) => props.theme.colors.form.maxHovered};
    text-transform: uppercase;
    z-index: 1;
  }

  &:before {
    content: '';
    position: absolute;
    top: -6px;
    left: -6px;
    width: calc(100% + 12px);
    height: calc(100% + 12px);
    border-radius: 99px;
    background: transparent;
    transition: 0.15s;
  }

  :hover {
    span {
      background: ${(props) => props.theme.colors.form.maxHovered};
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    &:before {
      background: ${(props) => props.theme.colors.controlHovered};
    }
  }
`;

export const Divider = styled.div`
  margin-bottom: 24px;
  width: 100%;
  height: 1px;
  background: ${(props) => props.theme.colors.gaming.card.divider};
`;

export const TableTitle = styled.h3`
  margin: 0;
  margin-bottom: 24px;
  font-size: 24px;
  color: ${(props) => props.theme.colors.title};
  text-align: center;

  @media (max-width: 600px) {
    margin-bottom: 16px;
  }
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;

  tr:nth-child(2n - 1) {
    background: ${(props) => props.theme.colors.gaming.table.row};
  }

  td:nth-child(1) {
    border-top-left-radius: 16px;
    border-bottom-left-radius: 16px;
    padding-left: 8px;

    img {
      margin-right: 8px;
    }

    span {
      padding-top: 1px;
      font-family: 'Roboto';
    }
  }

  td:nth-child(2) {
    justify-content: center;

    svg {
      width: 14px;
      height: 14px;

      path {
        fill: ${(props) => props.theme.colors.gaming.table.arrow};
      }
    }
  }

  td:nth-child(3) {
    text-align: right;

    img {
      margin-left: 8px;
    }

    span {
      padding-top: 1px;
      font-family: 'Roboto';
      font-size: 16px;
      font-weight: bold;
      color: ${(props) => props.theme.colors.title};
    }
  }

  td:nth-child(4) {
    border-bottom-right-radius: 16px;
    border-top-right-radius: 16px;
    padding-right: 8px;
    text-align: right;

    a {
      display: inline-block;
      height: 32px;
      padding: 8px 16px 6px;
      border-radius: 99px;
      background: ${(props) => props.theme.colors.gaming.table.button};
      color: ${(props) => props.theme.colors.text};
      text-decoration: none;
      transition: 0.2s;

      &:hover {
        color: ${(props) => props.theme.colors.title};
      }
    }
  }
`;

export const Cell = styled.div`
  height: 48px;
  display: inline-flex;
  align-items: center;
`;
