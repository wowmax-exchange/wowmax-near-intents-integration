import styled, { css } from 'styled-components';

import { resetButton } from 'styles/common';

type RiskColor = 'green' | 'yellow' | 'red' | 'text';

const COLORS = {
  green: '#28ec99',
  yellow: '#fcff57',
  red: '#ff5858',
  text: '#BECCF6',
};

export const Root = styled.div`
  width: 100%;
  padding-bottom: 18px;

  @media (max-width: 600px) {
    padding-bottom: 32px;
  }
`;

export const Token = styled.div`
  margin-bottom: 16px;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  border-radius: 16px;
  background: ${(props) => props.theme.colors.tokenSelect.token};

  @media (max-width: 600px) {
    padding: 10px 14px;
  }
`;

export const TokenInfo = styled.div`
  margin-left: 12px;
  overflow: auto;
`;

export const TokenName = styled.div`
  margin-bottom: 4px;
  padding-top: 2px;
  font-size: 18px;
  font-family: 'Roboto';
  color: ${(props) => props.theme.colors.title};
  text-overflow: ellipsis;
  overflow: hidden;

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

export const Inline = styled.div`
  display: flex;
`;

export const TokenAmount = styled.div`
  font-size: 14px;
  text-overflow: ellipsis;
  overflow: hidden;
`;

export const TokenDollars = styled.div`
  margin-left: auto;
  padding-top: 2px;
  padding-left: 20px;
  font-size: 18px;
  color: ${(props) => props.theme.colors.title};
  text-align: right;

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

export const Risk = styled.div`
  margin: 0px -24px 16px;
  width: calc(100% + 48px);
  padding: 10px 24px;
  background: #242f68;

  @media (max-width: 600px) {
    margin: 0px -8px 16px;
    width: calc(100% + 16px);
    padding: 10px 16px;
  }

  @media (max-width: 500px) {
    padding: 10px 16px;
  }
`;

export const RiskMain = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
`;

export const RiskLeft = styled.div`
  flex-basis: 146px;
  margin-right: 16px;
  display: flex;
  justify-content: center;
`;

export const RiskLeftContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export const RiskValue = styled.div<{ color: RiskColor }>`
  margin-bottom: 7px;
  align-self: center;
  font-family: 'Roboto';
  font-size: 28px;
  font-weight: bold;
  color: ${(props) => COLORS[props.color]};
  white-space: nowrap;

  @media (max-width: 600px) {
    font-size: 26px;
  }

  @media (max-width: 500px) {
    font-size: 22px;
  }
`;

export const Bar = styled.div<{ percent: number; color: RiskColor }>`
  margin-bottom: 10px;
  height: 6px;
  width: 100%;
  border-radius: 4px;
  background: linear-gradient(
    to right,
    ${COLORS.green} 0%,
    ${COLORS.green} 13%,
    ${COLORS.yellow} 33%,
    ${COLORS.yellow} 43%,
    ${COLORS.red} 63%,
    ${COLORS.red} 100%
  );
  position: relative;

  &:after {
    content: '▲';
    position: absolute;
    top: 2px;
    left: ${(props) => props.percent}%;
    transform: translateX(-50%);
    font-size: 18px;
    color: ${(props) => COLORS[props.color]};
  }

  @media (max-width: 600px) {
    margin-bottom: 6px;
    height: 4px;

    &:after {
      top: 1px;
      font-size: 16px;
    }
  }
`;

export const RiskRight = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
`;

export const RiskLogo = styled.div`
  margin-bottom: 12px;
  display: flex;
  align-items: center;

  span {
    margin-right: 8px;
    font-family: Roboto;
    font-style: italic;
    color: #beccf6;
    font-size: 12px;
  }

  a {
    margin: -3px 0px;
    height: 20px;
    width: 85px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  @media (max-width: 600px) {
    margin-bottom: 8px;
  }
`;

export const RiskButtons = styled.div`
  margin-bottom: 5px;
  width: 100%;
  display: flex;
  justify-content: flex-end;

  @media (max-width: 600px) {
    margin-bottom: 3px;
    justify-content: space-evenly;
  }
`;

export const IssuesButton = styled.button<{ isOpen: boolean }>`
  ${resetButton};
  padding: 5px 4px 3px 8px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  transition: 0.15s;
  background: #ffffff30;
  font-size: 18px;
  color: #fff;
  white-space: nowrap;

  svg {
    margin-left: 4px;
    width: 20px;

    path {
      stroke: #fff;
    }
  }

  &:hover {
    background: #ffffff5e;
    color: #fff;

    svg path {
      stroke: #fff;
    }
  }

  ${(props) =>
    props.isOpen &&
    css`
      svg {
        transform: rotate(180deg);
      }
    `}

  @media (max-width: 600px) {
    padding: 4px 4px 2px 8px;
    font-size: 15px;

    svg {
      width: 16px;
    }
  }
`;

export const RiskLink = styled.a`
  margin-left: 16px;
  padding: 5px 6px 3px 8px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: 0.15s;
  background: #ffffff30;
  font-size: 18px;
  color: #fff;
  text-decoration: none;
  white-space: nowrap;

  svg {
    margin-top: -2px;
    margin-left: 6px;

    path {
      fill: #fff;
    }
  }

  &:hover {
    background: #ffffff5e;
    color: #fff;

    svg path {
      fill: #fff;
    }
  }

  @media (max-width: 600px) {
    padding: 4px 6px 2px 8px;
    font-size: 15px;

    svg {
      width: 16px;
    }
  }
`;

export const Issues = styled.div`
  margin-top: 24px;

  @media (max-width: 600px) {
    margin-top: 20px;
  }
`;

export const Issue = styled.div`
  margin-bottom: 16px;
  padding-bottom: 10px;
  border-bottom: 1px solid #4d5684;

  &:last-child {
    margin-bottom: 0;
    border-bottom: 0px;
  }
`;

export const IssueHeader = styled.div`
  margin-bottom: 10px;
  width: 100%;
  display: flex;
  align-items: center;

  @media (max-width: 600px) {
    margin-bottom: 8px;
  }
`;

export const IssueCaption = styled.span`
  margin-right: 16px;
  font-family: 'Roboto';
  font-weight: bold;
  font-size: 16px;
  color: #fff;

  @media (max-width: 600px) {
    font-size: 15px;
  }
`;

export const IssueSeverity = styled.span`
  font-family: 'Roboto';
  color: #beccf6;
  font-size: 12px;
`;

export const IssueText = styled.div`
  font-family: 'Roboto';
  color: #e8edfe;
`;

export const WarningWrapper = styled.div`
  margin-bottom: 16px;
`;

export const WarningContent = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const WarningText = styled.div`
  max-width: 364px;
  margin-bottom: 18px;
  font-family: 'Roboto';
  font-size: 18px;
  font-weight: 500;
  line-height: 1.5;
  color: ${(props) => props.theme.colors.title};
  text-align: center;

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

export const ScanLink = styled.a`
  display: flex;
  align-items: center;
  color: ${(props) => props.theme.colors.text};
  transition: 0.15s;
  cursor: pointer;

  svg {
    margin-left: 6px;

    path {
      fill: ${(props) => props.theme.colors.text};
      transition: 0.15s;
    }
  }

  span {
    padding-top: 2px;
    text-decoration: underline;
  }

  &:hover {
    color: ${(props) => props.theme.colors.title};

    svg path {
      fill: ${(props) => props.theme.colors.title};
    }
  }
`;

export const Text = styled.div`
  width: 100%;
  margin-bottom: 16px;
`;

export const Accept = styled.div`
  margin-bottom: 16px;

  span {
    font-family: 'Roboto';
    font-size: 18px;
    font-weight: 500;
    color: ${(props) => props.theme.colors.title};
  }
`;

export const Message = styled.div`
  font-size: 18px;
  text-align: center;
`;
