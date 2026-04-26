import dayjs from 'dayjs';
import { useRef, useState } from 'react';
import DatePickerComponent, { DatePickerProps } from 'react-datepicker';

import { Button } from 'components';
import { store } from 'store';

import * as S from './DatePicker.styles';
import { isFullDayRemaining } from './helpers';

type CommonDateProps = {
  onApply: () => void;
  onReset: () => void;
  isApplyDisabled: boolean;
  isResetDisabled: boolean;
};

const OneDate = (props: CommonDateProps & DatePickerProps) => {
  const { onApply, onReset, isApplyDisabled, isResetDisabled, selected, startDate, endDate } =
    props;
  const ref = useRef<DatePickerComponent>(null);

  const renderDayContents = (day: number, date: Date) => {
    const isSelected =
      !selected &&
      ((!!startDate && dayjs(date).isSame(startDate, 'day')) ||
        (!!endDate && dayjs(date).isSame(endDate, 'day')));

    return (
      <S.Day
        data-selected={isSelected}
        data-date={date}
        data-startDate={startDate}
        isSelected={isSelected}
      >
        {day}
      </S.Day>
    );
  };

  const apply = () => {
    onApply();
    ref.current?.setOpen(false);
  };

  const reset = () => {
    onReset();
  };

  return (
    <S.DatePicker hasValue={!!selected}>
      <DatePickerComponent
        ref={ref}
        // showDisabledMonthNavigation
        dateFormat="d MMM, HH:mm"
        placeholderText="Select date"
        renderDayContents={renderDayContents}
        shouldCloseOnSelect={false}
        showTimeInput
        isClearable
        {...props}
      >
        <S.Buttons>
          <Button onClick={reset} disabled={isApplyDisabled} size="small" color="grey" isFullWidth>
            Reset all
          </Button>
          <Button onClick={apply} disabled={isResetDisabled} size="small" isFullWidth>
            Apply
          </Button>
        </S.Buttons>
      </DatePickerComponent>
    </S.DatePicker>
  );
};

const DAY = 1000 * 60 * 60 * 24;

export const DatePicker = () => {
  const { from, to, applyTime } = store.ctStatsStore;
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const apply = () => {
    applyTime(startDate, endDate);
  };

  const reset = () => {
    if (from !== null || to !== null) {
      applyTime(null, null);
    }
    setStartDate(null);
    setEndDate(null);
  };

  const handleStartChange = (date: Date | null) => {
    setStartDate(date);
    if (date && endDate && date?.getTime() > endDate?.getTime()) {
      setEndDate(null);
    }
    if (!date && from) {
      applyTime(null, endDate);
    }
  };

  const handleEndChange = (date: Date | null) => {
    if (date && isFullDayRemaining(date)) {
      setEndDate(new Date(date.getTime() + DAY - 1));
    } else {
      setEndDate(date);
    }
    if (date && startDate && date?.getTime() < startDate?.getTime()) {
      setStartDate(null);
    }
    if (!date && to) {
      applyTime(startDate, null);
    }
  };

  const commonProps: CommonDateProps & DatePickerProps = {
    onApply: apply,
    onReset: reset,
    isApplyDisabled:
      from?.getTime() === startDate?.getTime() && to?.getTime() === endDate?.getTime(),
    isResetDisabled: startDate === null && endDate === null,
    startDate: startDate || undefined,
    endDate: endDate || undefined,
    maxDate: new Date(),
  };

  return (
    <S.Root>
      <S.Date>
        <S.Caption>From:</S.Caption>
        <OneDate selected={startDate} onChange={handleStartChange} selectsStart {...commonProps} />
      </S.Date>
      <S.Date>
        <S.Caption>To:</S.Caption>
        <OneDate selected={endDate} onChange={handleEndChange} selectsEnd {...commonProps} />
      </S.Date>
    </S.Root>
  );
};
