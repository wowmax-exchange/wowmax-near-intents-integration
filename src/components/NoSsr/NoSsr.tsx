import dynamic from 'next/dynamic';
import React from 'react';

type Props = { children: React.ReactNode };

export const NoSsr = dynamic(
  () => Promise.resolve((props: Props) => <React.Fragment>{props.children}</React.Fragment>),
  {
    ssr: false,
  }
);
