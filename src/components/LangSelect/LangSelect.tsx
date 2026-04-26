/* eslint-disable import/no-unused-modules */
import { observer } from 'mobx-react-lite';
import { useRef, useState } from 'react';

import ArrowDown from 'assets/icons/arrow-down.svg';
import EnIcon from 'assets/icons/langs/en.svg';
import KoIcon from 'assets/icons/langs/ko.svg';
import RuIcon from 'assets/icons/langs/ru.svg';
import { Popover } from 'components';
import { store } from 'store';
import { Lang } from 'types';

import * as S from './LangSelect.styles';

// INFO: icons source https://atuin.ru/blog/flagi-stran-mira-na-svg/

const langs = [
  {
    id: 'en',
    caption: 'En',
    Icon: <EnIcon />,
  },
  {
    id: 'ko',
    caption: 'Ko',
    Icon: <KoIcon />,
  },
  // {
  //   id: 'ru',
  //   caption: 'Ru',
  // },
] as const;

const langsMap = {} as Record<Lang, (typeof langs)[number]>;
langs.forEach((l) => (langsMap[l.id] = l));

export const LangSelect = observer(() => {
  const { lang, setLang } = store.commonStore;
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const handleSelect = (lang: Lang) => {
    setLang(lang);
    setIsOpen(false);
  };

  return (
    <S.Root ref={rootRef}>
      <S.Select isOpen={isOpen} onClick={() => setIsOpen(!isOpen)}>
        {/* <span>{langsMap[lang].caption}</span> */}
        <S.Flag>{langsMap[lang].Icon}</S.Flag>

        <ArrowDown />
      </S.Select>
      <Popover
        open={isOpen}
        onClose={() => setIsOpen(false)}
        anchorEl={rootRef.current}
        align="right"
      >
        <S.List>
          {langs.map((l) => (
            <S.Item key={l.id} isSelected={l.id === lang} onClick={() => handleSelect(l.id)}>
              <S.Flag>{langsMap[l.id].Icon}</S.Flag>
              <span>{langsMap[l.id].caption}</span>
              <S.SelectedIcon />
            </S.Item>
          ))}
        </S.List>
      </Popover>
    </S.Root>
  );
});
