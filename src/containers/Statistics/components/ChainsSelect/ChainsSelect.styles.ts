import styled, { css } from 'styled-components';

import * as S from 'components/ChainSwitcher/ChainSwitcher.styles';

export const ChainSelectedIcon = styled(S.ChainSelectedIcon)<{ isActive: boolean }>`
  background: ${(props) =>
    props.theme.colors.stats.chainsSelect.icon || props.theme.colors.controlHovered};

  ${(props) =>
    props.isActive &&
    css`
      background: ${(props) => props.theme.colors.chainSwitcher.chainActiveIcon};
    `}
`;

export const Chain = styled(S.Chain)<{ isAll?: boolean }>`
  background: ${(props) => props.theme.colors.stats.chainsSelect.bg};

  &:hover {
    ${ChainSelectedIcon} {
      background: ${(props) => props.theme.colors.chainSwitcher.chainActiveIcon};
    }
  }

  ${(props) =>
    props.isAll &&
    css`
      border-bottom: 1px solid ${(props) => props.theme.colors.border};

      span {
        margin-left: 0;
      }
    `}

  @media (max-width: 600px) {
    ${S.ChainLogo} {
      width: 18px;
    }
  }
`;
