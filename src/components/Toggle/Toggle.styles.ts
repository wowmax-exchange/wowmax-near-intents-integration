import styled from 'styled-components';

export const Root = styled.label`
  cursor: pointer;
  position: relative;
`;

export const RoundWrapper = styled.div`
  width: 26px;
  height: 26px;
  position: relative;
  left: 0px;
  transition: 0.3s;

  :before {
    content: '';
    width: 100%;
    height: 100%;
    border-radius: 99px;
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    background: ${(props) => props.theme.colors.themeSwitcher.hoveredRound};
    opacity: 0.15;
    transition: 0.2s;
  }
`;

export const Round = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 99px;
  background: #fff;
  position: relative;
  z-index: 1;
`;

export const Button = styled.div`
  width: 58px;
  height: 30px;
  padding: 2px;
  border-radius: 99px;
  background: ${(props) => props.theme.colors.themeSwitcher.bg};
  transition: 0.3s;
  text-align: left;

  :hover {
    background: ${(props) => props.theme.colors.settings.radioHovered};

    ${RoundWrapper} {
      :before {
        width: calc(100% + 15px);
        height: calc(100% + 15px);
      }
    }
  }
`;

export const Input = styled.input`
  position: absolute;
  opacity: 0;
  z-index: -1;

  &:checked ~ ${Button} {
    background: ${(props) => props.theme.colors.green};

    ${RoundWrapper} {
      left: calc(100% - 26px);
    }
  }
`;
