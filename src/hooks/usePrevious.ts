/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef } from 'react';

export const usePrevious = <T>(value: T): T | undefined => {
  const ref = useRef<T>();

  useEffect(() => {
    ref.current = value;
  });

  return ref.current;
};

export const usePreviousEffect = <TInputs extends unknown[]>(
  fn: (inp: [...TInputs]) => ReturnType<typeof useEffect>,
  inputs: [...TInputs]
) => {
  const previousInputsRef = useRef(inputs);

  useEffect(() => {
    fn(previousInputsRef.current);
    previousInputsRef.current = [...inputs];
  }, inputs);
};

export const useWhatChangedEffect = <TInputs extends unknown[]>(
  fn: (inp: boolean[]) => ReturnType<typeof useEffect>,
  inputs: [...TInputs]
) => {
  const previousInputsRef = useRef(inputs);

  useEffect(() => {
    fn(previousInputsRef.current.map((prev, i) => prev !== inputs[i]));
    previousInputsRef.current = [...inputs];
  }, inputs);
};
