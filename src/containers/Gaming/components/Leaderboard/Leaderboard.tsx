import { observer } from 'mobx-react-lite';
import { Fragment } from 'react';

import place1Img from 'assets/images/gaming/1-place.png';
import place2Img from 'assets/images/gaming/2-place.png';
import place3Img from 'assets/images/gaming/3-place.png';
import coinImg from 'assets/images/gaming/coin.png';
import { store } from 'store';
import { addSeparators } from 'utils/helpers';

import * as S from './Leaderboard.styles';
import * as GamingS from '../../Gaming.styles';

const leadersImages = [place1Img, place2Img, place3Img];

const MAX_LEADERS = 5;

export const Leaderboard = observer(() => {
  const { leaderboard } = store.gamingStore;
  const { isMobile, t } = store.commonStore;

  if (!leaderboard.data && leaderboard.isLoading) {
    return <GamingS.Message>...{t('Loading')}</GamingS.Message>;
  }

  if (leaderboard.isError) {
    return <GamingS.Message>{t('An error has occurred.')}</GamingS.Message>;
  }

  if (!leaderboard.data) return null;
  const { topAccounts, prevAccounts, account: myPosition, nextAccounts } = leaderboard.data;

  let leaders = topAccounts.slice(0, MAX_LEADERS);
  let neighbours = [...prevAccounts.slice(-2), myPosition, ...nextAccounts.slice(0, 1)];

  if (neighbours[0].rank <= MAX_LEADERS + 1) {
    leaders = topAccounts.slice(0, MAX_LEADERS + 4);
    neighbours = [];
  }

  const lists = [leaders, neighbours].filter((l) => l.length);

  return (
    <S.Root>
      {lists.map((list, i) => (
        <Fragment key={i}>
          <S.Table>
            <tbody>
              {list.map((el) => (
                <tr key={el.rank} data-my-position={el.rank === myPosition.rank ? true : undefined}>
                  <td>
                    <S.Cell>
                      {leadersImages[el.rank - 1] ? (
                        <img src={leadersImages[el.rank - 1].src} alt="coin" width={40} />
                      ) : (
                        <span>{addSeparators(el.rank, ',')}</span>
                      )}
                    </S.Cell>
                  </td>
                  <td>
                    <S.Cell>{`${el.address.slice(0, 6)}...${el.address.slice(-4)}`}</S.Cell>
                  </td>
                  <td>
                    <S.Cell>
                      <span>{addSeparators(el.experiencePoints, ',')}</span>
                      <img src={coinImg.src} alt="coin" height={isMobile ? 18 : 23} />
                    </S.Cell>
                  </td>
                </tr>
              ))}
            </tbody>
          </S.Table>
          <S.Dots>...</S.Dots>
        </Fragment>
      ))}
    </S.Root>
  );
});
