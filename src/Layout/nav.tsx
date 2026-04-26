import HackenIcon from 'assets/icons/hacken.svg';
import InfoIcon from 'assets/icons/info-outlined.svg';
import CopyTradingIcon from 'assets/icons/nav/copy-trading.svg';
import PortfolioIcon from 'assets/icons/nav/portfolio.svg';
// import ReferralIcon from 'assets/icons/nav/referral.svg';
import StatisticsIcon from 'assets/icons/nav/statistics.svg';
import SwapIcon from 'assets/icons/nav/swap.svg';
import StarIcon from 'assets/icons/star.svg';
import TelegramIcon from 'assets/icons/telegram2.svg';
import { Page } from 'types';
import { LocaleKey } from 'utils/i18n/types';

type NavLink = {
  id: Page | string;
  href: string;
  title: LocaleKey;
  Icon?: React.ReactNode;
  isTargetBlank?: boolean;
  isSecondary?: boolean;
};

type Props = {
  swap: {
    chainId: number;
    tokenInAddress: string | null;
    tokenOutAddress: string | null;
  };
  copyTrading: {
    chainId: number;
  };
};

export const getMainNav = (props: Props) => {
  const {
    swap: { chainId: web3ChainId, tokenInAddress, tokenOutAddress },
    copyTrading: { chainId: ctChainId },
  } = props;

  const nav: NavLink[] = [
    {
      id: 'swap',
      href: `/swap/${web3ChainId}/${tokenInAddress || ''}/${tokenOutAddress || ''}`,
      // href: `/swap`,
      title: 'Swap',
      Icon: <SwapIcon />,
    },
    {
      id: 'copy-trading',
      href: `/copy-trading/${ctChainId}`,
      // href: `/copy-trading`,
      title: 'Copy Trading',
      Icon: <CopyTradingIcon />,
    },
    {
      id: 'whitelist',
      href: '/whitelist',
      title: 'Whitelist',
      Icon: <StarIcon />,
    },
    {
      id: 'portfolio',
      href: '/portfolio',
      title: 'Portfolio',
      Icon: <PortfolioIcon />,
    },
  ];

  return nav;
};

export const getSecondaryNav = () => {
  const nav: NavLink[] = [
    {
      id: 'statistics',
      href: '/statistics',
      title: 'Statistics',
      Icon: <StatisticsIcon />,
    },
    {
      id: 'audit',
      href: '/docs/wowmax-hacken-audit.pdf',
      title: 'Audit',
      Icon: <HackenIcon />,
      isTargetBlank: true,
    },
    {
      id: 'docs',
      href: 'https://docs.wowmax.exchange/product-docs',
      title: 'Docs',
      Icon: <InfoIcon />,
      isTargetBlank: true,
    },
    {
      id: 'support',
      href: 'https://t.me/wowmaxhelp',
      title: 'Support',
      Icon: <TelegramIcon />,
      isTargetBlank: true,
    },
  ];

  return nav;
};
