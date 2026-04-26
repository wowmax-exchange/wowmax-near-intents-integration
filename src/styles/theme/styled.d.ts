/* eslint-disable import/no-unused-modules */
/* eslint-disable @typescript-eslint/no-empty-interface */
import 'styled-components';
import { Theme } from './types';

declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
}

// Fix for styled-components + React 18 type incompatibility
declare module 'react' {
  interface DOMAttributes<T> {
    children?: React.ReactNode | undefined;
  }
}
