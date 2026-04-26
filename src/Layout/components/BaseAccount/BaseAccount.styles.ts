import styled from 'styled-components';

export const CloseButton = styled.div`
  width: 24px;
  height: 24px;
  position: absolute;
  bottom: 100%;
  left: 100%;
  transform: translate(-40%, 30%);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 24px;
  background: ${(props) => (props.theme.mode === 'light' ? '#5a5a74' : '#3b3b44')};
  opacity: 0;
  transition: 0.5s;

  svg {
    opacity: 0.8;

    path {
      fill: #fff;
    }
  }

  &:hover {
    svg {
      opacity: 1;
    }
  }
`;

export const Root = styled.a`
  position: fixed;
  right: 24px;
  bottom: 40px;
  padding: 8px 8px 8px 16px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  background: #0000ff;
  font-family: Roboto;
  font-size: 18px;
  color: #fff;
  text-decoration: none;
  z-index: 100;
  cursor: pointer;

  .base-account-logo {
    margin-right: 8px;
    width: 16px;

    path {
      fill: #fff;
    }
  }

  .base-account-link {
    margin-left: 16px;
    opacity: 0.8;
    transition: 0.15s;

    path {
      fill: #fff;
    }
  }

  span {
    margin-right: 4px;
  }

  &:hover {
    text-decoration: underline;

    .base-account-link {
      opacity: 1;
    }

    ${CloseButton} {
      opacity: 1;
    }
  }

  @media (max-width: 1000px) {
    right: 18px;
    bottom: 80px;

    span {
      display: none;
    }

    ${CloseButton} {
      opacity: 1;
    }
  }

  @media (max-width: 600px) {
    bottom: 68px;
    font-size: 14px;

    .base-account-logo {
      margin-right: 6px;
      width: 12px;
    }

    .base-account-link {
      margin-left: 6px;
    }
  }
`;
