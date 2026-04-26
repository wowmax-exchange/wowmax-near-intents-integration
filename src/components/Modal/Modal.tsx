import { observer } from 'mobx-react-lite';
import { useRef } from 'react';
import ReactModal from 'react-modal';
import { useSwipeable } from 'react-swipeable';

import CloseIcon from 'assets/icons/close.svg';
import { Props as CardProps } from 'components/Card/Card';
import { IS_TELEGRAM_APP } from 'consts';
import { store } from 'store';

import * as S from './Modal.styles';

type Props = ReactModal.Props & {
  isBottomOnMobile?: boolean;
  isSwipeable?: boolean;
  maxWidth?: number;
  cardProps?: CardProps;
};

let previousDeltaY: number | null = null;
let isSwipingDown: boolean = false;

export const Modal = observer((props: Props) => {
  const { cardProps, ...reactModalProps } = props;
  const { isMobile } = store.commonStore;
  const contentRef = useRef<HTMLDivElement>(null);

  const isSwipeable = isMobile && !IS_TELEGRAM_APP ? !!props.isSwipeable : false;
  const isBottomOnMobile = props.isBottomOnMobile || isSwipeable || false;
  const maxWidth = isMobile && isBottomOnMobile ? undefined : props.maxWidth;

  const swipeableHandlers = useSwipeable({
    onSwiping: (eventData) => {
      if (!contentRef.current) return;
      if (!(eventData.event.target as HTMLElement)?.getAttribute('data-swipeable')) return;

      contentRef.current.style.top = Math.max(eventData.deltaY, 0) + 'px';
      contentRef.current.style.transition = '0s';

      isSwipingDown = previousDeltaY !== null && eventData.deltaY > previousDeltaY;
      previousDeltaY = eventData.deltaY;
    },
    onSwiped: (eventData) => {
      if (!contentRef.current || !props.onRequestClose) return;
      if (!(eventData.event.target as HTMLElement)?.getAttribute('data-swipeable')) return;

      contentRef.current.style.top = '';
      contentRef.current.style.transition = '';

      if (isSwipingDown && eventData.deltaY > 20) {
        contentRef.current.style.top = '';
        props.onRequestClose(null as any);
      }

      previousDeltaY = null;
      isSwipingDown = false;
    },
  });

  return (
    <ReactModal
      closeTimeoutMS={200}
      ariaHideApp={false}
      shouldFocusAfterRender={false}
      // hack to reset styles, https://github.com/reactjs/react-modal/issues/627#issuecomment-901081678
      className="reset-inline-react-modal-styles"
      overlayClassName="reset-inline-react-modal-styles"
      // prevent scroll to top, https://github.com/reactjs/react-modal/issues/829#issuecomment-742680130
      onAfterOpen={() => (document.body.style.overflow = 'hidden')}
      onAfterClose={() => (document.body.style.overflow = 'unset')}
      contentElement={(props, contentElement) => (
        <S.Content
          {...props}
          ref={contentRef}
          isBottomOnMobile={isBottomOnMobile}
          isSwipeable={isSwipeable}
        >
          {contentElement}
        </S.Content>
      )}
      overlayElement={(props, contentElement) => (
        <S.Overlay
          {...props}
          isBottomOnMobile={isBottomOnMobile}
          {...(isSwipeable ? swipeableHandlers : {})}
          data-swipeable={true}
        >
          {contentElement}
        </S.Overlay>
      )}
      {...reactModalProps}
    >
      <S.Card {...cardProps} isBottomOnMobile={isBottomOnMobile} maxWidth={maxWidth}>
        {isSwipeable ? (
          <>
            <S.SwipeableZone
              {...swipeableHandlers}
              data-swipeable={true}
              onClick={props.onRequestClose}
            />
            <S.SwipeableLine />
          </>
        ) : (
          <S.CloseButton onClick={props.onRequestClose} disabled={!props.onRequestClose}>
            <CloseIcon />
          </S.CloseButton>
        )}
        {props.children}
      </S.Card>
    </ReactModal>
  );
});
