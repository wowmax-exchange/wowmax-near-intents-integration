import React from 'react';
import styled from 'styled-components';

const Root = styled.label`
  display: flex;
  align-items: center;
  cursor: pointer;

  input {
    display: none;
  }

  span {
    margin-left: 10px;
    padding-top: 2px;
    color: ${(props) => props.theme.colors.title};
  }

  @media (max-width: 600px) {
    span {
      margin-left: 4px;
    }
  }
`;

type Props = { checked: boolean; caption?: string } & React.InputHTMLAttributes<HTMLInputElement>;

export const Checkbox2 = (props: Props) => {
  const { caption, checked, ...checkboxProps } = props;

  return (
    <Root>
      <input {...checkboxProps} checked={checked} type="checkbox" />

      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          className="checkbox2-border"
          d="M18 19H6C5.45 19 5 18.55 5 18V6C5 5.45 5.45 5 6 5H18C18.55 5 19 5.45 19 6V18C19 18.55 18.55 19 18 19ZM19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z"
          fill="#B9CEFC"
        />

        <path
          d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM10.71 16.29C10.32 16.68 9.69 16.68 9.3 16.29L5.71 12.7C5.32 12.31 5.32 11.68 5.71 11.29C6.1 10.9 6.73 10.9 7.12 11.29L10 14.17L16.88 7.29C17.27 6.9 17.9 6.9 18.29 7.29C18.68 7.68 18.68 8.31 18.29 8.7L10.71 16.29Z"
          fill={checked ? '#6570F6' : 'transparent'}
        />
      </svg>

      {caption && <span>{caption}</span>}
    </Root>
  );
};
