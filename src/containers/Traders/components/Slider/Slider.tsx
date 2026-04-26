import SliderComponent from '@mui/material/Slider';
import { isIOS } from 'react-device-detect';

import { googleEvent } from 'utils/helpers';

import * as S from './Slider.styles';

type Props = {
  id: string;
  value: number;
  onChange: (value: number) => void;
  steps: number[];
  toLabelFormat?: (value: number) => string;
  disabled: boolean;
  isMinFilter: boolean; // true for MIN filters, false for MAX
};

export const Slider = (props: Props) => {
  const {
    id,
    value,
    onChange,
    steps,
    toLabelFormat = (v) => String(v),
    disabled,
    isMinFilter,
  } = props;

  const stepToValue: Record<number, number> = {};
  const valueToStep: Record<number, number> = {};

  steps.forEach((v, i) => {
    stepToValue[i] = v;
    valueToStep[v] = i;
  });

  // Find closest step for current value
  const findClosestStep = (val: number): number => {
    if (val in valueToStep) return valueToStep[val];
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

  const currentStep = findClosestStep(value);
  const currentPercent = (currentStep / (steps.length - 1)) * 100;

  const handleChange = (event: Event, newValue: number | number[]) => {
    // Safari bug https://github.com/mui/material-ui/issues/31869
    if (event.type === 'mousedown' && isIOS) return;

    if (typeof newValue !== 'number') return;

    const actualValue = stepToValue[newValue];
    if (actualValue !== undefined && actualValue !== value) {
      onChange(actualValue);
    }
  };

  return (
    <S.Root>
      <S.ValueBadge
        style={{
          left: `calc(30px + ${currentPercent}% - ${currentPercent * 0.6}px)`,
        }}
      >
        {toLabelFormat(value)}
      </S.ValueBadge>
      <S.SliderWrapper isMinFilter={isMinFilter}>
        <SliderComponent
          value={currentStep}
          onChange={handleChange}
          min={0}
          max={steps.length - 1}
          step={1}
          valueLabelDisplay="off"
          disabled={disabled}
          onChangeCommitted={() => {
            googleEvent(`filter-change-${id}`);
          }}
        />
      </S.SliderWrapper>
    </S.Root>
  );
};
