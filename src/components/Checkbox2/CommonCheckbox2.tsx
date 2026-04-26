import React from 'react';
import styled from 'styled-components';

import { resetButton } from 'styles/common';

const Root = styled.button`
  ${resetButton}
`;

type Props = {
  state: 'empty' | 'full' | 'part';
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const CommonCheckbox2 = (props: Props) => {
  const { state, ...buttonProps } = props;

  return (
    <Root {...buttonProps}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M18 19H6C5.45 19 5 18.55 5 18V6C5 5.45 5.45 5 6 5H18C18.55 5 19 5.45 19 6V18C19 18.55 18.55 19 18 19ZM19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z"
          fill="#B9CEFC"
        />

        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M3.40112 20.1979L20.1979 3.40112C20.6841 3.76686 21 4.34833 21 4.99998V19C21 20.1 20.1 21 19 21H4.99998C4.34832 21 3.76686 20.6841 3.40112 20.1979Z"
          fill={state === 'part' ? '#6570F6' : 'transparent'}
        />

        <path
          d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3Z"
          fill={state === 'full' ? '#6570F6' : 'transparent'}
        />
      </svg>
    </Root>
  );
};
