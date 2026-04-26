// import { observer } from 'mobx-react-lite';
// import { useEffect, useRef, useState } from 'react';
// import {
//   Cell,
//   CellProps,
//   Pie,
//   PieChart as PieChartComponent,
//   ResponsiveContainer,
//   Tooltip,
//   TooltipProps,
// } from 'recharts';
// import { ValueType, NameType } from 'recharts/types/component/DefaultTooltipContent';

// import LinkIcon from 'assets/icons/link2.svg';
// import PieChartIcon from 'assets/icons/pie-chart.svg';
// import { CopyButton, DataView, TokenLogo } from 'components';
// import { TOKEN_BY_ADDRESS } from 'consts';
// import { store } from 'store';
// import { TokenInfo } from 'types';
// import { Asset } from 'types/copyTrading';
// import { getScanUrl } from 'utils/helpers';
// import { LocaleKey } from 'utils/i18n/types';

// import * as S from './Assets.styles';

// // INFO: highlight on hover https://github.com/recharts/recharts/issues/1231#issuecomment-1237958802

// type TokenView = Asset & {
//   index: number;
//   token: TokenInfo | null;
//   percent: number;
//   chartViewPercent: number;
// };

// const COLORS = [
//   '#6F0AA9',
//   '#FFD200',
//   '#A2EF00',
//   '#CB0277',
//   '#FFFD02',
//   '#05AAFF',
//   '#cb2f02',
//   '#23cb02',
//   '#7BA0FF',
// ];

// const OTHER_COLOR = COLORS[COLORS.length - 1];

// // const COLORS = ['#6570F6', '#05AAFF', '#01EA83', '#F18608', '#FAFF00'];

// const MIN_PERCENT = 0.5;

// const CustomTooltip = (props: TooltipProps<ValueType, NameType>) => {
//   const { active, payload } = props;
//   if (!active || !payload?.length) return null;
//   const { symbol, value, percent } = payload[0].payload;

//   return (
//     <S.Tooltip>
//       <S.TooltipSymbol>{symbol}</S.TooltipSymbol>
//       <S.TooltipValue>
//         {percent < 0.01 ? '< 0.01' : percent}% (
//         <DataView value={+value.toFixed()} type="dollars" />)
//       </S.TooltipValue>
//     </S.Tooltip>
//   );
// };

// type Column = {
//   caption?: LocaleKey;
//   textCaption?: string;
//   unit?: string;
//   getCaption?: () => React.ReactNode;
//   getValue: (token: TokenView, isMobile: boolean) => React.ReactNode;
//   width?: number;
//   align?: 'left' | 'center' | 'right';
// };

// const columns: Column[] = [
//   {
//     textCaption: 'Dot',
//     getCaption: () => null,
//     width: 0,
//     getValue: (t) => (
//       <S.Dot
//         style={{
//           backgroundColor: t.percent > MIN_PERCENT ? COLORS[t.index] || OTHER_COLOR : OTHER_COLOR,
//         }}
//       />
//     ),
//   },
//   {
//     caption: 'Token',
//     width: 200,
//     align: 'left',
//     getValue: (t, isMobile) => (
//       <S.Token>
//         <TokenLogo token={t.token} size={isMobile ? 20 : 24} symbol={t.symbol} />
//         <span>{t.symbol}</span>
//         <S.TokenButtons>
//           {!t.token?.tags?.includes('native') && (
//             <>
//               <CopyButton copyText={t.address} successText="Address copied" />
//               <a
//                 href={getScanUrl(`/token/${t.address}`, store.ct.chainId)}
//                 target="_blank"
//                 rel="noreferrer noopener"
//               >
//                 <LinkIcon />
//               </a>
//             </>
//           )}
//         </S.TokenButtons>
//       </S.Token>
//     ),
//   },
//   {
//     caption: 'Value',
//     unit: '$',
//     width: 240,
//     align: 'right',
//     getValue: (t) => <DataView value={t.value} toFixed={0} toShortNumber />,
//   },
//   {
//     caption: 'Quantity',
//     width: 240,
//     align: 'right',
//     getValue: (t) => <DataView value={t.quantity} toShortNumber />,
//   },
//   {
//     caption: 'Price',
//     unit: '$',
//     width: 240,
//     align: 'right',
//     getValue: (t) => <DataView value={t.price} toShortNumber />,
//   },
// ];

// export const Assets = observer(() => {
//   const { chainId } = store.copyTradingStore;
//   const { trader } = store.traderStore;
//   const { isMobile, themeMode, t } = store.commonStore;

//   const [activeIndex, setActiveIndex] = useState<number | null>(null);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const chartRef = useRef<any>(null);
//   const tableWrapperRef = useRef<HTMLDivElement | null>(null);

//   useEffect(() => {
//     const table = tableWrapperRef.current;
//     if (!table) return;
//     const handleScroll = (ev: Event) => {
//       setIsScrolled((ev.target as HTMLElement).scrollTop !== 0);
//     };
//     table.addEventListener('scroll', handleScroll);

//     return () => table.removeEventListener('scroll', handleScroll);
//   }, []);

//   // const tokens = trader?.assets || [];
//   const totalValue = tokens.reduce((sum, t) => sum + t.value, 0);
//   const tokensView: TokenView[] = [...tokens]
//     .filter((t) => t.value >= 1)
//     .sort((a, b) => b.value - a.value)
//     .map((t, i) => {
//       const percent = +((t.value / totalValue) * 100).toFixed(2);
//       return {
//         ...t,
//         index: i,
//         token: TOKEN_BY_ADDRESS[chainId][t.address] || null,
//         percent,
//         chartViewPercent: percent,
//       };
//     });
//   const otherTokensValue = trader?.balance ? Math.max(trader?.balance - totalValue, 0) : 0;

//   const chartTokens = tokensView.slice(0, COLORS.length - 1).filter((t) => t.percent > MIN_PERCENT);
//   const chartTotalValue = chartTokens.reduce((sum, t) => sum + t.value, 0);
//   const chartOtherValue = trader?.balance ? Math.max(trader?.balance - chartTotalValue, 0) : 0;
//   const chartOtherPercent = trader?.balance
//     ? +((chartOtherValue / trader.balance) * 100).toFixed(2)
//     : 0;

//   const resetActiveIndex = () => setActiveIndex(null);

//   const handleMouseOver = (i: number) => {
//     if (!chartRef.current) return;
//     const activeSector = chartRef.current.state.formattedGraphicalItems?.[0].props.sectors[i];
//     if (!activeSector) {
//       console.error(
//         "check chart state! previous versions have 'formattedGraphicalItems' with two 't', or state structure changed",
//         chartRef.current.state
//       );
//       return;
//     }
//     chartRef.current.setState({ activeTooltipIndex: i }, () => {
//       chartRef.current.handleItemMouseEnter(activeSector);
//     });
//     setActiveIndex(i);
//   };

//   const handleMouseLeave = () => {
//     if (!chartRef.current) return;
//     chartRef.current.setState({ isTooltipActive: false });
//     resetActiveIndex();
//   };

//   const getSectionProps = (i: number): CellProps => {
//     const props: CellProps = {
//       onMouseEnter: () => setActiveIndex(i),
//       onMouseLeave: resetActiveIndex,
//       fill: i < chartTokens.length ? COLORS[i] : OTHER_COLOR,
//       stroke: 'none',
//     };
//     if (activeIndex !== null && i !== activeIndex) {
//       props.fill = themeMode === 'light' ? '#ddecff' : 'rgba(7, 76, 255, 0.20)';
//       props.stroke = themeMode === 'light' ? '#e8f4ff' : '#000';
//     }
//     return props;
//   };

//   return (
//     <S.Root>
//       <S.Header>
//         <S.Total>
//           {t('Total value')}:{' '}
//           <b>{trader && <DataView value={trader?.balance} type="dollars" toFixed={0} />}</b>
//         </S.Total>
//       </S.Header>
//       <S.ChartContainer hidden={tokensView.length === 0}>
//         <S.ChartWrapper>
//           <ResponsiveContainer width="100%" height="100%">
//             <PieChartComponent ref={chartRef}>
//               <Pie
//                 data={
//                   trader
//                     ? [
//                         ...chartTokens,
//                         {
//                           symbol: t('Other tokens') as string,
//                           value: chartOtherValue,
//                           percent: chartOtherPercent,
//                           chartViewPercent:
//                             chartOtherValue === 0 ? 0 : Math.max(chartOtherPercent, 0.2), // for good appearance
//                         },
//                       ]
//                     : undefined
//                 }
//                 dataKey="chartViewPercent"
//                 cx="50%"
//                 cy="50%"
//                 outerRadius="100%"
//                 startAngle={90}
//                 endAngle={-270}
//               >
//                 {chartTokens.map((_, i) => (
//                   <Cell key={`cell-${i}`} {...getSectionProps(i)} />
//                 ))}
//                 {chartOtherValue && (
//                   <Cell
//                     key={`cell-${chartTokens.length}`}
//                     {...getSectionProps(chartTokens.length)}
//                   />
//                 )}
//               </Pie>
//               <Tooltip content={CustomTooltip} />
//             </PieChartComponent>
//           </ResponsiveContainer>
//         </S.ChartWrapper>
//         <S.TableWrapper ref={tableWrapperRef}>
//           <S.Table isScrolled={isScrolled} hidden={tokensView.length === 0}>
//             <thead>
//               <tr>
//                 {columns.map((c) => (
//                   <th
//                     key={c.textCaption || c.caption}
//                     data-column={c.textCaption || c.caption}
//                     align={c.align || 'center'}
//                   >
//                     {c.getCaption ? c.getCaption() : t(c.caption) + (c.unit ? `, ${c.unit}` : '')}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {tokensView.map((t, i) => (
//                 <tr
//                   key={t.address}
//                   onMouseOver={() =>
//                     handleMouseOver(i < chartTokens.length ? i : chartTokens.length)
//                   }
//                   onMouseLeave={handleMouseLeave}
//                 >
//                   {columns.map((c) => (
//                     <td
//                       key={c.textCaption || c.caption}
//                       data-column={c.textCaption || c.caption}
//                       align={c.align || 'center'}
//                       width={c.width}
//                     >
//                       <S.Cell data-column={c.textCaption || c.caption}>
//                         {c.getValue(t, isMobile)}
//                       </S.Cell>
//                     </td>
//                   ))}
//                 </tr>
//               ))}
//               {!!otherTokensValue && (
//                 <tr
//                   onMouseOver={() => handleMouseOver(chartTokens.length)}
//                   onMouseLeave={handleMouseLeave}
//                 >
//                   <td data-column="Dot">
//                     <S.Dot style={{ backgroundColor: OTHER_COLOR }} />
//                   </td>
//                   <td>
//                     <S.Cell data-column="Token">
//                       <S.Token>
//                         <PieChartIcon />
//                         <span>{t('Other tokens')}</span>
//                       </S.Token>
//                     </S.Cell>
//                   </td>
//                   <td align="right">
//                     <S.Cell data-column="Value">
//                       <DataView value={otherTokensValue} toFixed={0} toShortNumber />
//                     </S.Cell>
//                   </td>
//                   <td />
//                   <td />
//                 </tr>
//               )}
//             </tbody>
//           </S.Table>
//         </S.TableWrapper>
//       </S.ChartContainer>
//     </S.Root>
//   );
// });
