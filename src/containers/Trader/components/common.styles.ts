import styled from 'styled-components';

export const Cell = styled.div`
  min-height: 38px;
  display: inline-flex;
  align-items: center;

  @media (max-width: 600px) {
    min-height: 32px;
  }
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;

  tbody tr:nth-child(2n - 1) {
    background: ${(props) => props.theme.colors.table.row};
  }

  tbody tr:hover {
    background: ${(props) => props.theme.colors.table.rowHovered};
  }

  th,
  td {
    padding: 4px 8px;
    font-family: 'Roboto';
  }

  th {
    padding-top: 8px;
    padding-bottom: 12px;
    font-size: 13px;
    font-weight: 700;
    color: ${(props) =>
      props.theme.mode === 'light' ? props.theme.colors.text : props.theme.colors.text2};
    white-space: nowrap;
  }

  td {
    font-size: 14px;
    color: ${(props) => props.theme.colors.text2};
    transition: background-color 0.1s;
  }

  th:first-child,
  td:first-child {
    border-top-left-radius: 16px;
    border-bottom-left-radius: 16px;
    padding-left: 16px;
  }

  th:last-child,
  td:last-child {
    border-top-right-radius: 16px;
    border-bottom-right-radius: 16px;
    padding-right: 16px;
  }

  @media (max-width: 600px) {
    tbody tr {
      border-bottom: 1px solid ${(props) => props.theme.colors.borderLight};
    }

    tbody tr:last-child {
      border-bottom: none;
    }

    tbody tr:nth-child(2n - 1),
    tbody tr:hover {
      background: transparent;
    }

    th {
      padding-bottom: 8px;
      font-size: 11px;
      font-weight: bold;
    }

    td {
      font-size: 12px;
    }

    th:first-child,
    td:first-child {
      border-top-left-radius: 0px;
      border-bottom-left-radius: 0px;
      padding-left: 0px;
    }

    th:first-child {
      padding-left: 4px;
    }

    th:last-child,
    td:last-child {
      border-top-right-radius: 0px;
      border-bottom-right-radius: 0px;
      padding-right: 0px;
    }

    th:last-child {
      padding-right: 4px;
    }
  }
`;
