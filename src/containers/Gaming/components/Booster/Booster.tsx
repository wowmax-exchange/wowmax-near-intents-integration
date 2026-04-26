import { observer } from 'mobx-react-lite';
import Link from 'next/link';
import { ReactNode } from 'react';
import { Address } from 'viem';

import coinImg from 'assets/images/gaming/coin.png';
import { CHAINS, TOKEN_BY_ADDRESS } from 'consts';
import { store } from 'store';
import { Quest, QuestType } from 'types/gaming';
import { bn } from 'utils/BigNumber';
import { addSeparators, isDefined } from 'utils/helpers';

import * as S from './Booster.styles';
import { DAILY_BOOSTERS } from '../../consts';
import { getSwapLink } from '../../helpers';

const NOMIS_CHAINS = {
  [CHAINS.linea.id]: 'linea',
  [CHAINS.manta.id]: 'manta',
};

type Step = 0 | 1 | 2 | 3 | 4;

type TableRowData = {
  id: string;
  type: QuestType;
  text: ReactNode;
  progressPercent: number;
  points: string;
  buttonText: ReactNode;
  onClick: () => void;
  link: string | null;
  isActive: boolean;
};

export const Booster = observer(() => {
  const { gaming, openTab, closeTab, boosterPeriod, setBoosterPeriod } = store.gamingStore;
  const { chainId, nativeToken } = store.web3Store;
  const { isMobile, t } = store.commonStore;

  if (!gaming.data) return null;
  const { dailyStatistics, totalStatistics } = gaming.data;

  const getQuestData = (quest: Quest): TableRowData | null => {
    const type: QuestType = quest.questType;
    const common: TableRowData = {
      id: quest.questType + quest.token,
      type,
      text: '',
      buttonText: t('Swap'),
      onClick: closeTab,
      link: null,
      progressPercent: Math.min(+quest.progress.toFixed(2), 100),
      points: quest.reward,
      isActive: quest.isActive,
    };

    if (type === QuestType.TokensCount) {
      return {
        ...common,
        text: t('Swap {{num}} tokens', { num: addSeparators(quest.value, ',') }),
      };
    }

    if (type === QuestType.SwapsCount) {
      return {
        ...common,
        text: t('Make {{num}} swaps', { num: addSeparators(quest.value, ',') }),
      };
    }

    if (type === QuestType.TokenValue) {
      const token =
        quest.token === '0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee'
          ? nativeToken
          : TOKEN_BY_ADDRESS[chainId][quest.token as Address];
      if (!token) return null;

      return {
        ...common,
        text: `${t('Swap')} 
        ${bn(quest.value).toView(token.decimals, { separator: ',' })} ${token.symbol}`,
        link: getSwapLink(token.address, chainId) + window.location.search,
      };
    }

    if (type === QuestType.NomisScore) {
      return {
        ...common,
        text: (
          <>
            {t('Swap with')}{' '}
            <a
              href={`https://nomis.cc/${NOMIS_CHAINS[chainId] || ''}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Nomis Score
            </a>
          </>
        ),
      };
    }

    if (type === QuestType.InviteFriend) {
      return {
        ...common,
        text:
          +quest.value === 1
            ? t('Invite 1 friend')
            : t('Invite {{num}} friends', {
                num: +quest.value,
              }),
        buttonText: t('Invite'),
        onClick: () => openTab('invite'),
      };
    }
    return common;
  };

  const activeStep = DAILY_BOOSTERS.indexOf(+dailyStatistics.booster) as Step;
  const quests = boosterPeriod === 'daily' ? dailyStatistics.quests : totalStatistics.quests;

  return (
    <S.Root>
      <S.Stepper step={activeStep}>
        {DAILY_BOOSTERS.filter((b) => b !== 100).map((booster, i) => (
          <S.Step key={booster} currentStep={(i + 1) as Step} activeStep={activeStep}>
            x{booster / 100}
          </S.Step>
        ))}
      </S.Stepper>
      <S.Toggles>
        <S.Toggle isActive={boosterPeriod === 'daily'} onClick={() => setBoosterPeriod('daily')}>
          {t('Daily Boosters')}
        </S.Toggle>
        <S.Toggle
          isActive={boosterPeriod === 'monthly'}
          onClick={() => setBoosterPeriod('monthly')}
        >
          {t('Bonuses')}
        </S.Toggle>
      </S.Toggles>
      <S.Table>
        <tbody>
          {quests
            .map(getQuestData)
            .filter(isDefined)
            .filter((q) => q.isActive)
            .map((el) => (
              <tr key={el.id + boosterPeriod}>
                <td>
                  <S.Cell>
                    <S.Progress data-progress={el.progressPercent}>
                      <span>{el.text}</span>
                      <S.ProgressBar percent={el.progressPercent}>
                        <div />
                      </S.ProgressBar>
                    </S.Progress>
                  </S.Cell>
                </td>
                <td>
                  <S.Cell>
                    <span>+{addSeparators(el.points, ',')}</span>
                    <img src={coinImg.src} alt="coin" height={isMobile ? 18 : 23} />
                  </S.Cell>
                </td>
                <td>
                  <S.Cell>
                    {el.link ? (
                      <Link href={el.link} onClick={el.onClick}>
                        {el.buttonText}
                      </Link>
                    ) : (
                      <button onClick={el.onClick} data-text={el.buttonText}>
                        {el.buttonText}
                      </button>
                    )}
                  </S.Cell>
                </td>
              </tr>
            ))}
        </tbody>
      </S.Table>
    </S.Root>
  );
});
