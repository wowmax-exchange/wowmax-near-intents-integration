import { useState } from 'react';
import DatePickerComponent from 'react-datepicker';

import { store } from 'store';

import * as S from './DatePicker.styles';

export const DatePicker = () => {
  const { t } = store.commonStore;
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const onChange = (dates: [Date | null, Date | null]) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
  };

  const renderDayContents = (day: number) => {
    return <div className="react-datepicker__day-content">{day}</div>;
  };

  return (
    <S.Root>
      <DatePickerComponent
        selected={startDate}
        onChange={onChange}
        maxDate={new Date()}
        startDate={startDate || undefined}
        endDate={endDate || undefined}
        selectsRange
        showDisabledMonthNavigation
        dateFormat="d MMM yyyy"
        placeholderText={t('Select date range') as string}
        renderDayContents={renderDayContents}
        shouldCloseOnSelect={false} // TODO: remove?
        swapRange
      />
    </S.Root>
  );
};
