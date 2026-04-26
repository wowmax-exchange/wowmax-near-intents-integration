import { useRef, useCallback, useEffect, PointerEvent } from 'react';

import { Hint, HintId } from 'components';
import { hints } from 'components/Hint/consts';
import { googleEvent } from 'utils/helpers';

import * as S from './VerticalSlider.styles';

type Props = {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  steps: number[];
  toLabelFormat?: (value: number) => string;
  isMinFilter: boolean;
  hintId?: string;
  offValue: number;
};

export const VerticalSlider = (props: Props) => {
  const {
    id,
    label,
    value,
    onChange,
    steps,
    toLabelFormat = (v) => String(v),
    isMinFilter,
    hintId,
    offValue,
  } = props;

  const isActive = value !== offValue;

  const trackRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const valueRef = useRef(value);
  const onChangeRef = useRef(onChange);
  const stepsRef = useRef(steps);
  const idRef = useRef(id);

  // Keep refs in sync
  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    stepsRef.current = steps;
  }, [steps]);

  useEffect(() => {
    idRef.current = id;
  }, [id]);

  // Find closest step index for current value
  const findClosestStepIndex = (val: number): number => {
    let closest = 0;
    let minDiff = Math.abs(steps[0] - val);
    steps.forEach((step, i) => {
      const diff = Math.abs(step - val);
      if (diff < minDiff) {
        minDiff = diff;
        closest = i;
      }
    });
    return closest;
  };

  const currentStepIndex = findClosestStepIndex(value);
  const currentPercent = (currentStepIndex / (steps.length - 1)) * 100;

  // Convert Y position to step value (uses refs)
  const getValueFromY = useCallback((clientY: number): number => {
    if (!trackRef.current) return valueRef.current;

    const rect = trackRef.current.getBoundingClientRect();
    const trackHeight = rect.height;
    const relativeY = 1 - (clientY - rect.top) / trackHeight;
    const clampedY = Math.max(0, Math.min(1, relativeY));

    const currentSteps = stepsRef.current;
    const stepIndex = Math.round(clampedY * (currentSteps.length - 1));
    return currentSteps[stepIndex];
  }, []);

  // Use Pointer Events (unified mouse + touch)
  const handlePointerDown = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();

      // Capture pointer for tracking outside element
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      isDragging.current = true;

      const newValue = getValueFromY(e.clientY);
      if (newValue !== valueRef.current) {
        onChangeRef.current(newValue);
      }
    },
    [getValueFromY]
  );

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (!isDragging.current) return;
      e.preventDefault();
      e.stopPropagation();

      const newVal = getValueFromY(e.clientY);
      if (newVal !== valueRef.current) {
        onChangeRef.current(newVal);
      }
    },
    [getValueFromY]
  );

  const handlePointerUp = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;

    isDragging.current = false;
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    googleEvent(`filter-change-${idRef.current}`);
  }, []);

  // Split label: "Min. Trades" -> ["Min", "Trades"]
  const labelParts = label.replace('.', '').split(' ');
  const labelType = labelParts[0]; // "Min" or "Max"
  const labelName = labelParts.slice(1).join(' '); // "Trades", "Volume", etc.

  const hint = hintId ? hints[hintId as HintId] : null;

  return (
    <S.Root>
      <S.LabelWrapper hasHint={!!hint}>
        <S.LabelType>
          {labelType} {hint && <Hint id={hintId as HintId} />}
        </S.LabelType>
        <S.LabelName>{labelName}</S.LabelName>
      </S.LabelWrapper>
      <S.ValueBadge isActive={isActive}>{toLabelFormat(value)}</S.ValueBadge>
      <S.SliderTrack
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <S.TrackFill isMinFilter={isMinFilter} percent={currentPercent} />
        <S.Thumb percent={currentPercent} />
      </S.SliderTrack>
    </S.Root>
  );
};
