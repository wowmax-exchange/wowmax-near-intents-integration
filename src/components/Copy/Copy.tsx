import { Tooltip } from '@mui/material';
import copy from 'copy-to-clipboard';
import { useState, cloneElement } from 'react';

type Props = {
  copyText: string;
  successText?: string;
  children: React.ReactElement;
  onTooltipOpen?: () => void;
  onTooltipClose?: () => void;
  maxZIndex?: boolean;
};

export const Copy = (props: Props) => {
  const { copyText, successText, children, onTooltipOpen, onTooltipClose, maxZIndex } = props;
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);

  const handleCopyClick = (ev: React.MouseEvent) => {
    ev.stopPropagation();
    copy(copyText);
    setIsTooltipOpen(true);
    if (onTooltipOpen) onTooltipOpen();
    setTimeout(() => {
      setIsTooltipOpen(false);
      if (onTooltipClose) onTooltipClose();
    }, 1000);
  };

  return (
    <Tooltip
      title={copyText ? successText || 'Copied' : null}
      open={isTooltipOpen}
      disableFocusListener
      disableHoverListener
      slotProps={{
        popper: {
          modifiers: [{ name: 'offset', options: { offset: [0, -12] } }],
          style: { zIndex: maxZIndex ? 10_000 : undefined },
        },
      }}
    >
      {cloneElement(children, {
        onClick: handleCopyClick,
      })}
    </Tooltip>
  );
};
