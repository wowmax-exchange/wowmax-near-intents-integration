/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable import/no-unused-modules */
declare module '*.svg' {
  import { FC, SVGProps } from 'react';
  const content: FC<SVGProps<SVGElement>>;
  export default content;
}

declare module '*.svg?url' {
  const content: any;
  export default content;
}

declare global {
  interface Window {
    tronWeb?: TronWeb | undefined;
  }
}

type ObjectKeys<T> = T extends object
  ? (keyof T)[]
  : T extends number
  ? []
  : T extends Array<any> | string
  ? string[]
  : never;

type Entries<T> = {
  [K in keyof T]: [K, T[K]];
}[keyof T][];

interface ObjectConstructor {
  keys<T>(o: T): ObjectKeys<T>;
}

type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends (infer U)[]
    ? DeepPartial<U>[]
    : T[P] extends object | undefined
    ? DeepPartial<T[P]>
    : T[P];
};

type WithRequired<T, K extends keyof T> = T & { [P in K]-?: T[P] };
