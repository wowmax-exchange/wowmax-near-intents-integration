import styled, { css } from 'styled-components';

import { cardTitle, withDecoratedScroll } from 'styles/common';

export const Header = styled.div`
  padding-right: 60px;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;

  @media (max-width: 600px) {
    padding-right: 0px;
  }
`;

export const Title = styled.div`
  ${cardTitle}
  width: auto;
`;

export const UpdateButtonWrapper = styled.div`
  margin: -10px 30px -10px 6px;
`;

export const Amounts = styled.div`
  flex-shrink: 0;
  display: flex;
  align-items: center;

  @media (max-width: 600px) {
    width: 100%;
    margin-top: 16px;
  }
`;

export const Amount = styled.div`
  display: flex;
  align-items: center;
  font-size: 16px;
  font-family: 'Roboto';
  color: ${(props) => props.theme.colors.title};

  span {
    margin-left: 8px;
  }
`;

export const AmountsArrow = styled.div`
  margin: 0px 8px;

  svg path {
    stroke: ${(props) => props.theme.colors.text};
  }
`;

export const RoutingWrapper = styled.div`
  ${withDecoratedScroll}
  margin: 0px -24px -24px 0px;
  padding: 0px 24px 24px 0px;
  max-width: calc(100vw - 58px);
  max-height: calc(100vh - 128px);
  max-height: calc(100svh - 128px);

  text-align: center;
  overflow: auto;

  @media (max-width: 600px) {
    margin: 0px -16px -16px 0px;
    padding: 0px 16px 16px 0px;
    max-width: calc(100vw - 50px);
    max-height: calc(100vh - 168px);
    max-height: calc(100svh - 168px);
  }
`;

export const Routing = styled.div`
  display: inline-flex;
  align-items: center;
`;

export const Blocks = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: stretch;
`;

export const Block = styled.div<{ position: 'left' | 'right' }>`
  width: calc(50% - 20px);
  display: flex;
  flex-direction: column;
  justify-content: center;

  ${(props) =>
    props.position === 'left'
      ? css`
          align-items: flex-start;
        `
      : css`
          align-items: flex-end;
        `}
`;

export const RoutingLine = styled.div`
  margin: 0px 10px;
  width: 1px;
  align-self: stretch;
  flex-shrink: 0;
  background: linear-gradient(transparent, ${(props) => props.theme.colors.text}, transparent);
  opacity: 0.7;

  @media (max-width: 600px) {
    margin: 0px 6px;
  }
`;

export const RouteArrow = styled.div`
  flex-shrink: 0;
  align-self: center;
  display: flex;
  align-items: center;

  svg path {
    stroke: ${(props) => props.theme.colors.text};
  }
`;

export const RoutePercent = styled.div`
  padding-left: 3px;
  transform: rotate(180deg);
  writing-mode: vertical-rl;
  font-size: 14px;
  color: ${(props) => props.theme.colors.text};

  @media (max-width: 600px) {
    padding-left: 0px;
  }
`;

export const RouteItem = styled.div`
  margin: 4px 6px;
  padding: 8px;
  align-self: stretch;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) => props.theme.colors.routing.token};

  @media (max-width: 600px) {
    margin: 4px;
    padding: 6px;

    .decorated-border__corner {
      border-width: 1.5px;
    }
  }
`;

export const RouteItemToken = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
  font-family: 'Roboto';
  font-size: 16px;
  color: ${(props) => props.theme.colors.title};

  a {
    font-size: 14px;
    color: ${(props) => props.theme.colors.text};
    transition: 0.15s;

    &:hover {
      color: ${(props) => props.theme.colors.textHovered};
    }
  }

  span {
    padding-top: 2px;
  }

  > :first-child {
    margin-right: 8px;
  }

  @media (max-width: 600px) {
    margin-bottom: 5px;
  }
`;

export const Dexes = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Dex = styled.div`
  flex-grow: 1;
  padding: 6px 8px 4px;
  margin-bottom: 8px;
  border-radius: 8px;
  background: ${(props) => props.theme.colors.routing.dex};
  font-size: 14px;
  color: ${(props) => props.theme.colors.text};

  :last-child {
    margin-bottom: 0;
  }

  @media (max-width: 600px) {
    padding: 6px 6px 4px;
  }
`;

export const RouteRow = styled.div`
  display: flex;
`;

export const RouteColumn = styled.div`
  display: flex;
  flex-direction: column;
`;
