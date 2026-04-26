import styled from 'styled-components';

export const Root = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;

  tr:nth-child(2n - 1) {
    background: ${(props) => props.theme.colors.gaming.table.row};
  }

  tr[data-my-position='true'] {
    background: ${(props) => props.theme.colors.button.gradient.bg};

    &,
    * {
      color: #fff !important;
    }
  }

  td {
    padding: 8px 4px;
  }

  td:nth-child(1) {
    border-top-left-radius: 16px;
    border-bottom-left-radius: 16px;
    padding-left: 16px;
    padding-right: 8px;

    span {
      min-width: 40px;
      color: ${(props) => props.theme.colors.title};
      text-align: center;
    }
  }

  td:nth-child(2) {
  }

  td:nth-child(3) {
    border-bottom-right-radius: 16px;
    border-top-right-radius: 16px;
    padding-right: 8px;
    padding-left: 8px;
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

  @media (max-width: 600px) {
    td:nth-child(1) {
      padding-left: 8px;
    }
  }
`;

export const Cell = styled.div`
  min-height: 32px;
  display: inline-flex;
  align-items: center;
`;

export const Dots = styled.div`
  display: flex;
  justify-content: center;
  padding: 16px 0px 28px;
  font-size: 32px;
  line-height: 0px;
`;
