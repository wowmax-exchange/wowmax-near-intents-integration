// eslint-disable-next-line import/no-named-as-default
import Router, { useRouter } from 'next/router';
import { useEffect } from 'react';

// INFO: https://gist.github.com/claus/992a5596d6532ac91b24abe24e10ae81

function saveScrollPos(asPath: string) {
  sessionStorage.setItem(
    `scrollPos:${asPath}`,
    JSON.stringify({ x: window.scrollX, y: window.scrollY })
  );
}

function restoreScrollPos(asPath: string) {
  const json = sessionStorage.getItem(`scrollPos:${asPath}`);
  const scrollPos = json ? JSON.parse(json) : undefined;
  if (scrollPos) {
    setTimeout(() => {
      window.scrollTo(scrollPos.x, scrollPos.y);
    }, 1000);
  }
}

export const useScrollRestoration = (): void => {
  const router = useRouter();

  useEffect(() => {
    restoreScrollPos(router.asPath);
  }, [router.asPath]);

  useEffect(() => {
    if (!('scrollRestoration' in window.history)) return;
    window.history.scrollRestoration = 'manual';

    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      saveScrollPos(router.asPath);
      delete event['returnValue'];
    };

    const onRouteChangeStart = () => {
      saveScrollPos(router.asPath);
    };

    window.addEventListener('beforeunload', onBeforeUnload);
    Router.events.on('routeChangeStart', onRouteChangeStart);

    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload);
      Router.events.off('routeChangeStart', onRouteChangeStart);
    };
  }, [router]);
};
