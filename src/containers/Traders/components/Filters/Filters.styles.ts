import styled from 'styled-components';

import { resetButton } from 'styles/common';

/* ===== FILTERS ROOT ===== */
export const Root = styled.div`
  width: 100%;
  max-width: 400px;
  height: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 24px;
  border: 1px solid ${(props) => props.theme.colors.border};
  background: ${(props) =>
    props.theme.mode === 'light'
      ? '#fff'
      : 'linear-gradient(292deg, rgb(5 8 62 / 95%) 1.08%, rgb(41 15 96 / 95%) 99.55%)'};
  box-shadow: ${(props) => props.theme.colors.modal.shadow};
  overflow: hidden;
  touch-action: none;
`;

/* ===== SLIDERS CONTENT ===== */
export const SlidersContent = styled.div`
  flex: 1;
  padding: 20px 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: stretch;
  gap: 8px;
  touch-action: none;
  -webkit-overflow-scrolling: auto;

  @media (max-width: 600px) {
    padding: 20px 12px 16px;
    gap: 4px;
  }
`;

/* ===== FOOTER ===== */
export const Footer = styled.div`
  padding: 8px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: ${(props) => (props.theme.mode === 'light' ? '#1b1a4d' : '#281C82')};
`;

export const FooterButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  @media (max-width: 600px) {
    gap: 12px;
  }
`;

const buttonColor = '#ffffff';

export const SmartButton = styled.div`
  margin: -5px -8px;
  padding: 5px 8px;
  border-radius: 6px;
  display: flex;
  align-items: center;

  label {
    display: flex;
    align-items: center;
    font-family: 'Roboto';
    font-size: 14px;
    font-weight: 500;
    color: ${buttonColor};
    cursor: pointer;

    @media (max-width: 600px) {
      font-size: 13px;
    }
  }

  &:hover {
    background: rgba(255, 255, 255, 0.1);

    label span {
      color: ${buttonColor} !important;
    }
  }

  /* Override checkbox border */
  label > div {
    outline-color: ${buttonColor} !important;
  }

  /* Override checked checkbox */
  input:checked ~ div {
    background: ${buttonColor} !important;

    svg path {
      stroke: #1b1a4d !important;
    }
  }
`;

export const ResetButton = styled.button`
  ${resetButton}
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 6px;
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 500;
  color: ${buttonColor};
  transition: background 0.15s;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;

    path,
    polyline {
      stroke: ${buttonColor};
    }
  }

  @media (max-width: 600px) {
    font-size: 13px;
    padding: 4px 6px;

    svg {
      width: 18px;
      height: 18px;
    }
  }
`;

export const ApplyButton = styled.button`
  ${resetButton}
  width: 100%;
  max-width: 134px;
  min-height: 36px;
  padding: 5px 16px 4px;
  border-radius: 99px;
  background: #1657ff;
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 500;
  color: #fff;
  cursor: pointer;
  transition: background 0.2s;
  display: flex;
  justify-content: center;
  align-items: center;

  &:hover {
    background: #1248d9;
  }

  @media (max-width: 600px) {
    min-height: 34px;
  }
`;
