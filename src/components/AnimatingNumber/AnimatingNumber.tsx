import { motion } from 'framer-motion';
import React, { useState, useRef, useEffect } from 'react';
import { useDebouncedCallback } from 'use-debounce';

import { NoSsr } from 'components/NoSsr/NoSsr';
import { usePrevious } from 'hooks/usePrevious';
import { bn } from 'utils/BigNumber';

import * as S from './AnimatingNumber.styles';

// Workaround for styled-components + React 18 children type conflict
const StyledRoot = S.Root as React.ComponentType<
  React.ComponentProps<typeof S.Root> & { children?: React.ReactNode }
>;

// INFO: source https://www.youtube.com/watch?v=hn3wEsGLr_Q&ab_channel=DarinDoria

type Delta = 'increase' | 'decrease' | '';

type NumberColumnProps = {
  digit: number;
  delta: Delta;
  shouldAnimate: boolean;
};

const NumberColumn = (props: NumberColumnProps) => {
  const { digit, delta, shouldAnimate } = props;
  const [animationClass, setAnimationClass] = useState('');
  const previousDigit = usePrevious(digit);
  const columnContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!shouldAnimate) return;
    setAnimationClass(previousDigit !== digit ? delta : '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [digit, delta]);

  return (
    <div className="ticker-column-container" ref={columnContainer}>
      <motion.div
        animate={{ y: `${digit * 10}%` }}
        transition={shouldAnimate ? undefined : { duration: 0 }}
        className={`ticker-column ${animationClass}`}
      >
        {[9, 8, 7, 6, 5, 4, 3, 2, 1, 0].map((num) => (
          <div key={num} className="ticker-digit">
            <span>{num}</span>
          </div>
        ))}
      </motion.div>
      <span className="number-placeholder">0</span>
    </div>
  );
};

type Props = {
  value: string;
  formatFunction: (value: string) => string;
  fontSize: number;
  height: number;
  align?: 'left' | 'right' | 'center';
  disableAnimation?: boolean;
};

export const AnimatingNumber = (props: Props) => {
  const { value, formatFunction, height, fontSize, align = 'left', disableAnimation } = props;
  const symbolsArray = [...formatFunction(value)];
  const previousValue = usePrevious(value);

  const rootRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const debouncedSetWidth = useDebouncedCallback(setWidth, 300);

  let delta: Delta = '';
  if (previousValue !== undefined) {
    if (bn(value).gt(previousValue)) delta = 'increase';
    if (bn(value).lt(previousValue)) delta = 'decrease';
  }

  useEffect(() => {
    const rootNode = rootRef.current;
    if (!rootNode) return;

    const resizeObserver = new ResizeObserver((entries) => {
      debouncedSetWidth(Math.floor(entries[0].contentRect.width));
    });
    resizeObserver.observe(rootNode);

    return () => {
      resizeObserver.unobserve(rootNode);
      resizeObserver.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rootRef.current]);

  useEffect(() => {
    if (!rootRef.current) return;
    setWidth(rootRef.current.clientWidth);
  }, [value]);

  const content = (
    <motion.div layout className="ticker-view">
      {symbolsArray.map((symbol, index) => {
        return /\d/.test(symbol) ? (
          <NumberColumn
            key={index}
            digit={+symbol}
            delta={delta}
            shouldAnimate={!disableAnimation && previousValue !== ''}
          />
        ) : (
          <div key={index}>{symbol === ' ' ? <>&nbsp;</> : symbol}</div>
        );
      })}
    </motion.div>
  );

  return (
    <NoSsr>
      <StyledRoot
        ref={rootRef}
        height={height}
        width={width}
        fontSize={fontSize}
        symbolsNumber={symbolsArray.length}
        align={align}
      >
        {content}
      </StyledRoot>
    </NoSsr>
  );
};
