import isEqual from 'lodash.isequal';
import { observer } from 'mobx-react-lite';
import { useEffect, useState } from 'react';

import ResetIcon from 'assets/icons/reset.svg';
import { Checkbox } from 'components';
import { store } from 'store';
import {
  FILTER_CONFIGS,
  FILTERS_EXTREMES,
  FILTERS_FIELDS,
  SMART_FILTERS,
  getFilterOffValue,
} from 'store/traders/consts';
import { FilterField, Filters } from 'types/copyTrading';
import { googleEvent } from 'utils/helpers';

import * as S from './Filters.styles';
import { VerticalSlider } from '../VerticalSlider/VerticalSlider';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const FiltersComponent = observer((props: Props) => {
  const { onClose } = props;
  const { chainId } = store.copyTradingStore;
  const { filters: storeFilters, period, applyFilters } = store.tradersStore;
  const { t } = store.commonStore;

  const [filters, setFilters] = useState<Filters>(storeFilters);

  const isSmart = isEqual(filters, SMART_FILTERS[chainId][period]);

  useEffect(() => {
    setFilters(storeFilters);
  }, [storeFilters]);

  const setFilter = (id: FilterField, value: number) => {
    const newFilters = { ...filters, [id]: value };
    setFilters(newFilters);
  };

  const handleApplyClick = () => {
    applyFilters(filters);
    onClose();
  };

  const handleSmartClick = () => {
    if (!isSmart) {
      // Включаем Smart - устанавливаем Smart фильтры
      setFilters(SMART_FILTERS[chainId][period]);
      googleEvent('filter-smart-on');
    } else {
      // Отключаем Smart - оставляем текущие фильтры как есть
      googleEvent('filter-smart-off');
    }
  };

  const handleResetClick = () => {
    setFilters(FILTERS_EXTREMES[period]);
    googleEvent('filter-clear');
  };

  return (
    <S.Root>
      <S.SlidersContent>
        {FILTERS_FIELDS.map((field) => {
          const config = FILTER_CONFIGS[field];
          const value = filters[field];
          const isMinFilter = config.type === 'min';
          const offValue = getFilterOffValue(field);

          return (
            <VerticalSlider
              key={field}
              id={field}
              label={String(t(config.label))}
              value={value}
              onChange={(v) => setFilter(field, v)}
              steps={config.steps}
              toLabelFormat={config.formatLabel}
              isMinFilter={isMinFilter}
              hintId={config.hint}
              offValue={offValue}
            />
          );
        })}
      </S.SlidersContent>

      <S.Footer>
        <S.FooterButtons>
          <S.SmartButton>
            <Checkbox checked={isSmart} onChange={handleSmartClick} text={t('Smart')} size={18} />
          </S.SmartButton>
          <S.ResetButton onClick={handleResetClick}>
            <ResetIcon /> <span>{t('Clear')}</span>
          </S.ResetButton>
        </S.FooterButtons>
        <S.ApplyButton onClick={handleApplyClick}>{t('Apply')}</S.ApplyButton>
      </S.Footer>
    </S.Root>
  );
});

export { FiltersComponent as Filters };
