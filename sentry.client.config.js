/* eslint-disable @typescript-eslint/no-unused-vars */
import * as Sentry from '@sentry/nextjs';

const GROUPING_TAGS = ['swap gas', 'swap quote', 'switch chain', 'gaming fetch'];

const GROUPING_MESSAGES = [
  'The requested method and/or account has not been authorized by the user',
  'An internal error was received',
];

if (process.env.NODE_ENV !== 'development') {
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN || '',
    telemetry: false,
    maxBreadcrumbs: 10,
    normalizeDepth: 30,

    beforeBreadcrumb(breadcrumb) {
      const isFetchNode =
        breadcrumb.category === 'fetch' && breadcrumb.data.url.includes('https://nodes-');

      return isFetchNode ? null : breadcrumb;
    },

    beforeSend(event, hint) {
      const error = hint.originalException;
      const EXCLUDE = [
        'Failed to connect to MetaMask',
        'Attempting to use a disconnected port object',
      ];

      if (error && typeof error.message === 'string') {
        if (EXCLUDE.some((text) => error.message.includes(text))) {
          return null;
        }
      }

      return event;
    },

    // beforeSend(event, hint) {
    //   const source = hint.captureContext?.tags?.source;
    //   const message = event.message;

    //   if (source) {
    //     if (
    //       GROUPING_TAGS.includes(source) ||
    //       GROUPING_MESSAGES.some((text) => message.includes(text))
    //     ) {
    //       return event;
    //     }
    //     // INFO: prevent grouping
    //     event.fingerprint = [hint.event_id];
    //   }

    //   return event;
    // },
  });
}
