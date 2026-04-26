import styled, { css } from 'styled-components';

import { MessageType } from 'types';

export const Root = styled.div<{ type: MessageType }>`
  width: 100%;
  min-height: 50px;
  padding: 10px 15px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 16px;
  background: ${(props) => props.theme.colors.form.notification.bg[props.type]};
  color: ${(props) => props.theme.colors.title};
  font-family: Roboto;
  font-size: 15px;
  line-height: 1.4;

  @media (max-width: 600px) {
    font-size: 14px;
  }
`;

export const Content = styled.div`
  width: 100%;
  padding-left: 28px;
  position: relative;
  display: flex;
`;

export const Icon = styled.div<{ type: MessageType; size: 'default' | 'large' }>`
  position: absolute;
  top: 0;
  left: -2px;

  svg {
    width: 18px;
    height: 18px;
    display: block;

    ${(props) =>
      props.size === 'large' &&
      css`
        width: 26px;
        height: 26px;
      `}

    path {
      fill: ${(props) => props.theme.colors.form.notification.icon[props.type]};
    }
  }
`;
