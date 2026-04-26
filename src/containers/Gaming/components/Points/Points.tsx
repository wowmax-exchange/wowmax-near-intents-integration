import { observer } from 'mobx-react-lite';
import Link from 'next/link';
import { Address } from 'viem';
import { useReadContract } from 'wagmi';

import ArrowRight from 'assets/icons/arrow-right2.svg';
import coinBigImg from 'assets/images/gaming/coin-big.png';
import coinImg from 'assets/images/gaming/coin.png';
import leavesDecorImg from 'assets/images/gaming/leaves-decor.png';
import { TokenLogo } from 'components';
import { MANTA_X3_EVENT_ADDRESS, TOKEN_BY_ADDRESS } from 'consts';
import mantaX3EventAbi from 'consts/abi/mantaX3EventAbi.json';
import { store } from 'store';
import { EventToken } from 'types/gaming';
import { bn } from 'utils/BigNumber';
import { addSeparators, isDefined } from 'utils/helpers';

import * as S from './Points.styles';
import { OVERRIDE_TOKEN_VALUE } from '../../consts';
import * as GamingS from '../../Gaming.styles';
import { getSwapLink } from '../../helpers';

export const Points = observer(() => {
  const { hasGaming, gaming, closeTab, openTab } = store.gamingStore;
  const { isMobile, t } = store.commonStore;
  const { chainId } = store.web3Store;

  const contractAddress = MANTA_X3_EVENT_ADDRESS[chainId] || null;

  const eventTokensResult = useReadContract({
    abi: mantaX3EventAbi,
    address: contractAddress,
    functionName: 'getEventTokens',
    args: [],
    chainId,
    query: {
      enabled: hasGaming,
    },
  });

  const { eventTokens, error: eventTokensError } = (() => {
    if (eventTokensResult?.error) {
      return { eventTokens: null, error: eventTokensResult.error.message };
    }
    if (!eventTokensResult?.data) {
      return { eventTokens: null, error: null };
    }
    const [addresses, points] = eventTokensResult.data as [Address[], bigint[]];
    const eventTokens: EventToken[] = addresses.map((address, i) => ({
      address: address.toLowerCase() as Address,
      points: Number(points[i]),
    }));

    return { eventTokens, error: null };
  })();

  if (!gaming.data) return null;
  const { totalStatistics, rank } = gaming.data;

  if (eventTokensError) {
    return <GamingS.Message>{t('An error has occurred.')}</GamingS.Message>;
  }

  if (!eventTokens) {
    return <GamingS.Message>...{t('Loading')}</GamingS.Message>;
  }

  const tokensView = eventTokens
    .map((t, i) => {
      const token = TOKEN_BY_ADDRESS[chainId][t.address];
      if (!token) return null;
      return {
        token,
        points: t.points,
      };
    })
    .filter(isDefined)
    .sort((t1, t2) => (bn(t1.points).gte(t2.points) ? 1 : -1));

  return (
    <S.Root>
      <S.TotalNumber>
        <img
          src={coinBigImg.src}
          alt="coin"
          height={isMobile ? 66.6 : 90}
          width={isMobile ? 66.6 : 90}
        />
        <span>{addSeparators(totalStatistics.experiencePoints, ',')}</span>
      </S.TotalNumber>
      {!!rank && (
        <>
          <S.PositionBlock>
            <S.Position>
              <S.PositionDecor src={leavesDecorImg.src} alt="decor" height={76} width={35} />
              <span>{addSeparators(rank, ',')}th</span>
              <S.PositionDecor
                src={leavesDecorImg.src}
                alt="decor"
                height={76}
                width={35}
                isRight
              />
            </S.Position>
            <S.PositionText>
              {t('You are #{{num}} on {{leaderboard}}', {
                num: addSeparators(rank, ','),
                leaderboard: (
                  <S.LeaderbordButton onClick={() => openTab('leaderboard')}>
                    <span>{t('Leaderboard')}</span>
                  </S.LeaderbordButton>
                ),
              })}
            </S.PositionText>
          </S.PositionBlock>
          <S.Divider />
        </>
      )}
      <S.TableTitle>{t('Earn 3X points for swaps')}</S.TableTitle>
      <S.Table>
        <tbody>
          {tokensView.map(({ token, points }) => (
            <tr key={token.address}>
              <td>
                <S.Cell>
                  <TokenLogo size={isMobile ? 18 : 24} token={token} />
                  <span>
                    {OVERRIDE_TOKEN_VALUE[token.symbol] || 1}&nbsp;{token.symbol}
                  </span>
                </S.Cell>
              </td>
              <td>
                <S.Cell>
                  <ArrowRight />
                </S.Cell>
              </td>
              <td>
                <S.Cell>
                  <span>{addSeparators(points, ',')}</span>
                  <img src={coinImg.src} alt="coin" height={isMobile ? 18 : 23} />
                </S.Cell>
              </td>
              <td>
                <S.Cell>
                  <Link
                    href={getSwapLink(token.address, chainId) + window.location.search}
                    onClick={closeTab}
                  >
                    {t('Swap')}
                  </Link>
                </S.Cell>
              </td>
            </tr>
          ))}
        </tbody>
      </S.Table>
    </S.Root>
  );
});
