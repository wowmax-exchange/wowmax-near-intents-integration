import MuiPopover, { PopoverProps } from '@mui/material/Popover';
import merge from 'lodash.merge';
import { useEffect } from 'react';

type Props = PopoverProps & { anchorOrigin?: Partial<PopoverProps['anchorOrigin']> } & {
  transformOrigin?: Partial<PopoverProps['transformOrigin']>;
} & { align?: 'left' | 'center' | 'right' };

export const Popover = (props: Props) => {
  const defaultProps = {
    anchorEl: typeof window !== 'undefined' ? window.document.body : null,
    anchorOrigin: {
      vertical: 'bottom',
      horizontal: props.align || 'left',
    },
    transformOrigin: {
      vertical: 'top',
      horizontal: props.align || 'left',
    },
    slotProps: {
      paper: {
        elevation: 0,
        style: {
          background: 'transparent',
          overflow: 'visible',
        },
      },
      root: {
        style: { top: 8 },
      },
    },
    marginThreshold: 8,
    transitionDuration: 200,
    closeAfterTransition: false,
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!props.open) {
      (window.document.activeElement as HTMLElement)?.blur();
    }
  }, [props.open]);

  const mergedProps = merge({}, defaultProps, props);

  return <MuiPopover {...mergedProps}>{props.children}</MuiPopover>;
};
