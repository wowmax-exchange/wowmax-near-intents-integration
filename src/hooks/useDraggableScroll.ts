import { useEffect, useRef, useCallback, RefObject } from 'react';
import invariant from 'tiny-invariant';

interface InternalState {
  lastMouseX: number | null;
  lastMouseY: number | null;
  isMouseDown: boolean;
  isScrolling: boolean;
}

const maxHorizontalScroll = (dom: HTMLElement): number => dom.scrollWidth - dom.clientWidth;
const maxVerticalScroll = (dom: HTMLElement): number => dom.scrollHeight - dom.clientHeight;

export const useDraggableScroll = (domRef: RefObject<HTMLElement | null>) => {
  const internalState = useRef<InternalState>({
    lastMouseX: null,
    lastMouseY: null,
    isMouseDown: false,
    isScrolling: false,
  });

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    internalState.current.isMouseDown = true;
    internalState.current.lastMouseX = e.clientX;
    internalState.current.lastMouseY = e.clientY;
  }, []);

  const onMouseUp = useCallback(() => {
    internalState.current.isMouseDown = false;
    internalState.current.lastMouseX = null;
    internalState.current.lastMouseY = null;

    if (internalState.current.isScrolling) {
      internalState.current.isScrolling = false;
    }
  }, []);

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!internalState.current.isMouseDown) {
        return;
      }

      if (!internalState.current.isScrolling) {
        internalState.current.isScrolling = true;
      }

      const dx = -(e.clientX - (internalState.current.lastMouseX || 0));
      const dy = -(e.clientY - (internalState.current.lastMouseY || 0));
      internalState.current.lastMouseX = e.clientX;
      internalState.current.lastMouseY = e.clientY;

      invariant(
        domRef.current !== null,
        `Trying to scroll to the bottom, but no element was found.
      Did you call this scrollBottom before the component with this hook finished mounting?`
      );

      if (!domRef.current) return;

      const offsetX = Math.min(maxHorizontalScroll(domRef.current), domRef.current.scrollLeft + dx);
      domRef.current.scrollLeft = offsetX;

      const offsetY = Math.min(maxVerticalScroll(domRef.current), domRef.current.scrollTop + dy);
      domRef.current.scrollTop = offsetY;
    },
    [domRef]
  );

  useEffect(() => {
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [onMouseMove, onMouseUp]);

  return { onMouseDown };
};
