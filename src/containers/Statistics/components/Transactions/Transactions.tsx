import axios from 'axios';
import dayjs from 'dayjs';
import { observer } from 'mobx-react-lite';
import { ReactNode, useEffect, useRef, useState } from 'react';

import ArrowIcon from 'assets/icons/arrow-right2.svg';
import { NoSsr } from 'components';
import { chainById } from 'components/ChainSwitcher/ChainSwitcher';
import { CHAIN_BY_ID, initialRequestState, WOWMAX_API_URL } from 'consts';
import { useClickOutside } from 'hooks';
import { store } from 'store';
import { RequestState } from 'types';
import { StatsTransaction } from 'types/statistics';
import { bn } from 'utils/BigNumber';
import { cutAddress, cutHash, getScanUrl, toDollars } from 'utils/helpers';
import { LocaleKey } from 'utils/i18n/types';

import * as S from './Transactions.styles';
import { ChainsSelect } from '../ChainsSelect/ChainsSelect';

const UPDATE_MS = 10 * 1000; // 10 sec

const MAX_SYMBOL_LENGTH = 8;

const ALL_CHAINS = 0;

const NATIVE = '0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee';

const cutSymbol = (symbol: string) =>
  `${symbol.slice(0, MAX_SYMBOL_LENGTH)}${symbol.length > MAX_SYMBOL_LENGTH ? '...' : ''}`;

type TableColumn = {
  caption?: LocaleKey;
  textCaption?: string;
  getCaption?: () => React.ReactNode;
  pair?: 'left' | 'right';
  width: number;
  align?: 'right' | 'left' | 'center';
  mobileAlign?: 'right' | 'left' | 'center';
  getValue: (tr: StatsTransaction, isMobile?: boolean) => ReactNode;
  hideOnMobile?: boolean;
  mobileOnly?: boolean;
};

const table: TableColumn[] = [
  {
    caption: 'Chain',
    width: 100,
    align: 'left',
    mobileAlign: 'center',
    getValue: (tr) => {
      const chain = chainById[tr.chainID];
      if (!chain) return tr.chainID;
      return (
        <S.Chain>
          {chainById[tr.chainID].Logo}
          <span>{chainById[tr.chainID].title}</span>
        </S.Chain>
      );
    },
  },
  {
    caption: 'Value',
    width: 100,
    align: 'right',
    getValue: (tr) =>
      toDollars(bn(tr.tokenIn.amountWei).fromDecimals(tr.tokenIn.decimals).mul(tr.tokenIn.price), {
        separator: ',',
      }),
  },
  {
    caption: 'From',
    pair: 'left',
    width: 75,
    getValue: (tr) => bn(tr.tokenIn.amountWei).toView(tr.tokenIn.decimals, { separator: ',' }),
    hideOnMobile: true,
  },
  {
    caption: 'From',
    pair: 'right',
    width: 75,
    getValue: (tr) => (
      <S.SymbolLink
        href={getScanUrl(`/token/${tr.tokenIn.address}`, tr.chainID)}
        target="_blank"
        rel="noopener noreferrer"
        as={tr.tokenIn.address === NATIVE ? 'div' : 'a'}
      >
        {cutSymbol(tr.tokenIn.symbol)}
      </S.SymbolLink>
    ),
  },
  {
    textCaption: 'Arrow',
    getCaption: () => null,
    width: 20,
    getValue: () => (
      <S.Arrow>
        <ArrowIcon />
      </S.Arrow>
    ),
    mobileOnly: true,
  },
  {
    caption: 'To',
    pair: 'left',
    width: 50,
    getValue: (tr) => bn(tr.tokenOut.amountWei).toView(tr.tokenOut.decimals, { separator: ',' }),
    hideOnMobile: true,
  },
  {
    caption: 'To',
    pair: 'right',
    width: 50,
    getValue: (tr) => (
      <S.SymbolLink
        href={getScanUrl(`/token/${tr.tokenOut.address}`, tr.chainID)}
        target="_blank"
        rel="noopener noreferrer"
        as={tr.tokenOut.address === NATIVE ? 'div' : 'a'}
      >
        {cutSymbol(tr.tokenOut.symbol)}
      </S.SymbolLink>
    ),
  },
  {
    caption: 'Time',
    width: 150,
    getValue: (tr, isMobile) => {
      if (isMobile) {
        if (dayjs(tr.time).isSame(dayjs(), 'day')) {
          return dayjs(tr.time).format('HH:mm');
        } else {
          return dayjs(tr.time).format('DD MMM');
        }
      }
      return dayjs(tr.time).format('ddd, DD MMM YYYY, HH:mm');
    },
  },
  {
    caption: 'Wallet',
    width: 75,
    getValue: (tr) => (
      <a
        href={getScanUrl(`/address/${tr.wallet}`, tr.chainID)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {cutAddress(tr.wallet)}
      </a>
    ),
    hideOnMobile: true,
  },
  {
    caption: 'TX hash',
    width: 75,
    getValue: (tr, isMobile) => (
      <a href={getScanUrl(`/tx/${tr.hash}`, tr.chainID)} target="_blank" rel="noopener noreferrer">
        {isMobile ? (
          <>
            TX
            <S.LinkIcon />
          </>
        ) : (
          cutHash(tr.hash)
        )}
      </a>
    ),
  },
  {
    caption: 'Gas',
    width: 50,
    getValue: (tr) => toDollars(tr.gasCostUSD),
    hideOnMobile: true,
  },
] as const;

export const Transactions = observer(() => {
  const { isMobile, t } = store.commonStore;
  const [chainId, setChainId] = useState(ALL_CHAINS);
  const [state, setState] = useState<RequestState<StatsTransaction[]>>(initialRequestState);
  const [newTransactionsLength, setNewTransactionsLength] = useState(0);
  const [activeTransaction, setActiveTransaction] = useState<string | null>(null);
  const tableRef = useRef<HTMLTableElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useClickOutside(tableRef, () => setActiveTransaction(null));

  const setPartialState = (newState: Partial<RequestState<StatsTransaction[]>>) => {
    setState({ ...state, ...newState });
  };

  const fetch = async (isUpdate: boolean) => {
    abortControllerRef.current?.abort();
    if (isUpdate && state.data?.length === 0) return;

    try {
      abortControllerRef.current = new AbortController();
      setPartialState({ isLoading: true });
      setNewTransactionsLength(0);

      const response = await axios.get<StatsTransaction[]>(
        `${WOWMAX_API_URL}/statistics/transactions${
          chainId !== ALL_CHAINS ? '?chainId=' + chainId : ''
        }`,
        {
          signal: abortControllerRef.current?.signal,
        }
      );
      const data = response.data.filter((t) => !!CHAIN_BY_ID[t.chainID]);
      const newLength = !isUpdate ? 0 : data.findIndex((tr) => tr.hash === state.data?.[0].hash);
      setNewTransactionsLength(Math.max(0, newLength));

      setPartialState({ isLoading: false, isError: false, data });
    } catch (err) {
      console.log(err);
      setPartialState({ isLoading: false, isError: true, ...(isUpdate ? {} : { data: null }) });
    }
  };

  useEffect(() => {
    fetch(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chainId]);

  useEffect(() => {
    const timer = setTimeout(() => fetch(true), UPDATE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.data]);

  return (
    <S.Root>
      <S.Header>
        <S.TitleBlock>
          <S.Title>{t('Latest Transactions')}</S.Title>
        </S.TitleBlock>
        {/* <S.DatePickerWrapper>
            <DatePicker />
          </S.DatePickerWrapper> */}
        <S.ChainsSelectWrapper>
          <ChainsSelect chainId={chainId} onSelect={setChainId} />
        </S.ChainsSelectWrapper>
      </S.Header>
      {state.isError && (
        <S.Message>
          {t('An error has occurred.')}
          {(state.data || []).length > 0 && t('New transactions not shown')}
        </S.Message>
      )}
      <NoSsr>
        <S.Table ref={tableRef}>
          <thead>
            <tr>
              {table.map((col) => {
                if (isMobile && col.hideOnMobile) return null;
                if (!isMobile && col.mobileOnly) return null;
                if (!isMobile && col.pair === 'right') return null;

                let align = (isMobile ? col.mobileAlign : col.align) || col.align || 'center';
                let colSpan = undefined;

                if (!isMobile && col.pair === 'left') {
                  align = 'center';
                  colSpan = 2;
                }

                return (
                  <th
                    key={(col.textCaption || col.caption || '').toString() + col.pair}
                    data-column={col.textCaption || col.caption}
                    align={align}
                    colSpan={colSpan}
                  >
                    {col.getCaption ? col.getCaption() : t(col.caption)}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {(state.data || []).map((transaction, i) => (
              <tr
                key={i}
                data-new={i < newTransactionsLength ? 'true' : undefined}
                data-active={transaction.hash === activeTransaction}
                onClick={() => {
                  setActiveTransaction(
                    transaction.hash === activeTransaction ? null : transaction.hash
                  );
                }}
              >
                {table.map((col) => {
                  if (isMobile && col.hideOnMobile) return null;
                  if (!isMobile && col.mobileOnly) return null;

                  let align = (isMobile ? col.mobileAlign : col.align) || col.align || 'center';
                  let style = undefined;

                  if (!isMobile && col.pair === 'left') {
                    align = 'right';
                    style = { paddingRight: 2 };
                  }
                  if (!isMobile && col.pair === 'right') {
                    align = 'left';
                    style = { paddingLeft: 2 };
                  }

                  return (
                    <td
                      key={(col.caption || '').toString() + col.pair}
                      data-column={col.textCaption || col.caption}
                      width={isMobile ? undefined : col.width}
                      align={align}
                      style={style}
                    >
                      {col.getValue(transaction, isMobile)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </S.Table>
      </NoSsr>
    </S.Root>
  );
});
