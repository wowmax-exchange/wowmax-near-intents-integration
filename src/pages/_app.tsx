import 'styles/index.scss';

import type { AppProps } from 'next/app';
import dynamic from 'next/dynamic';
import Head from 'next/head';

import { NoSsr } from 'components';
import { isProduction, META } from 'consts';
import { Layout } from 'Layout/Layout';

const AppConfiguration = dynamic(() => import('core/App').then((mod) => mod.App), { ssr: false });

const URL = isProduction ? 'https://app.wowmax.exchange' : '';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>{META.title}</title>
        <meta name="description" content={META.description} />
        <link rel="manifest" href={`${URL}/manifest.json`} />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />

        <meta name="theme-color" content="#1b1a4d" />
        <meta name="msapplication-TileColor" content="#1b1a4d" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />

        <link rel="icon" href={`${URL}/favicon/favicon.ico`} sizes="any" />
        <link rel="icon" href={`${URL}/favicon/icon.svg`} type="image/svg+xml" />
        <link rel="apple-touch-icon" href={`${URL}/favicon/apple-touch-icon.png`} />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={META.title} />
        <meta property="og:title" content={META.title} />
        <meta property="og:description" content={META.description} />
        <meta property="og:url" content={`${URL}/`} />
        <meta property="og:image" content={`${URL}/images/wowmaxBanner.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        {/* base mini-app */}
        <meta
          name="fc:miniapp"
          content={JSON.stringify({
            version: 'next',
            imageUrl: 'https://app.wowmax.exchange/images/logo.png',
            button: {
              title: 'Launch WOWMAX',
              action: {
                type: 'launch_miniapp',
                name: 'WOWMAX',
                url: 'https://app.wowmax.exchange',
                splashImageUrl: 'https://app.wowmax.exchange/images/logo192.png',
                splashBackgroundColor: '#1b1a4d',
              },
            },
          })}
        />
      </Head>
      <NoSsr>
        <AppConfiguration>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </AppConfiguration>
      </NoSsr>
    </>
  );
}
