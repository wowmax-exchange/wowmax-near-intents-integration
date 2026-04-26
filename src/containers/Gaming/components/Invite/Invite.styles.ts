import styled from 'styled-components';

export const Root = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Header = styled.div`
  margin: -33px -32px 24px -32px;
  border-top-left-radius: 26px;
  border-top-right-radius: 26px;
  padding: 32px;
  display: flex;
  align-items: center;
  background: ${(props) => props.theme.colors.gaming.invite.gradient};
  overflow: hidden;

  @media (max-width: 600px) {
    margin: -25px -8px 16px -8px;
    padding: 24px 16px;
  }
`;

export const Title = styled.div`
  font-size: 34px;
  color: #fff;

  b {
    margin: -4px 0px -1px -16px;
    padding: 4px 13px 1px 16px;
    border-radius: 99px;
    background: #fff;
    color: ${(props) => props.theme.colors.gaming.invite.percent};
    font-weight: normal;
  }

  @media (max-width: 600px) {
    font-size: 22px;

    b {
      margin: -4px 0px -1px 0px;
      padding: 4px 13px 1px 16px;
    }
  }
`;

export const HeaderImage = styled.img`
  margin: -24px -30px -55px -15px;

  @media (max-width: 600px) {
    margin: -34px -37px -99px -34px;
    transform: scale(0.82);
  }
`;

export const Statistics = styled.div`
  margin-bottom: 24px;
  width: 100%;
  display: flex;
  flex-direction: column;

  @media (max-width: 600px) {
    margin-bottom: 16px;
  }
`;

export const StatisticsItem = styled.div`
  margin-bottom: 16px;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const StatisticsCaption = styled.div`
  font-size: 18px;

  @media (max-width: 600px) {
    font-size: 16px;
  }
`;

export const StatisticsValue = styled.div`
  font-size: 24px;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    font-size: 22px;
  }
`;

export const Divider = styled.div`
  margin-bottom: 24px;
  width: 100%;
  height: 1px;
  background: ${(props) => props.theme.colors.gaming.card.divider};

  @media (max-width: 600px) {
    margin-bottom: 16px;
  }
`;

export const SectionTitle = styled.div`
  margin-bottom: 16px;
  font-size: 24px;
  color: ${(props) => props.theme.colors.title};

  @media (max-width: 600px) {
    font-size: 22px;
  }
`;

export const Bonuses = styled.div`
  margin-bottom: 16px;
  width: 100%;
  display: flex;
  justify-content: space-between;
`;

export const Bonus = styled.div`
  width: calc(50% - 8px);
  padding: 16px;
  border-radius: 16px;
  display: flex;
  align-items: flex-start;
  background: ${(props) => props.theme.colors.gaming.invite.bonus};
  font-size: 16px;

  @media (max-width: 600px) {
    width: calc(50% - 4px);
    padding: 16px 8px;
  }
`;

export const BonusImage = styled.img`
  margin-right: 16px;

  @media (max-width: 600px) {
    margin-right: 8px;
    transform: scale(0.77);
  }
`;

export const BonusTexts = styled.div``;

export const BonusPoints = styled.div`
  margin-bottom: 8px;
  display: flex;
  align-items: center;

  span {
    padding-top: 2px;
    font-family: 'Roboto';
    font-size: 18px;
    font-weight: bold;
    color: ${(props) => props.theme.colors.title};
  }

  img {
    margin-left: 8px;
  }
`;

export const BonusesText = styled.div`
  margin-bottom: 24px;
  font-size: 16px;

  @media (max-width: 600px) {
    margin-bottom: 16px;
  }
`;

export const Link = styled.div`
  margin-bottom: 8px;
  width: 100%;
  padding: 17px 16px 15px;
  border-radius: 16px;
  position: relative;
  font-size: 16px;
  background: ${(props) => props.theme.colors.gaming.invite.link};
  border: 1px solid ${(props) => props.theme.colors.gaming.invite.linkBorder};
  white-space: nowrap;
  overflow: hidden;

  &:after {
    content: '';
    display: block;
    height: 100%;
    width: 107px;
    position: absolute;
    top: 0;
    right: -1px;
    border-top-right-radius: 99px;
    border-bottom-right-radius: 99px;
    background: linear-gradient(
      270deg,
      ${(props) => props.theme.colors.gaming.invite.link} 17%,
      rgba(216, 229, 255, 0) 100%
    );
  }
`;
