/** @type {import('next').NextConfig} */
const { withSentryConfig } = require('@sentry/nextjs');

const withPWA = require('next-pwa')({
  dest: 'public',
  publicExcludes: ['!tokens/**/*'],
  disable: process.env.NODE_ENV === 'development',
  runtimeCaching: [
    {
      urlPattern: ({ url }) => {
        const DISABLE_CACHING = [
          'wowmax.exchange',
          'tag.adrsbl.io'
        ];

        return !DISABLE_CACHING.some(str => url.hostname.includes(str));
      },
      handler: 'NetworkFirst',
    }
  ],
});

const nextConfig = {
  reactStrictMode: true,
  compiler: {
    styledComponents: true,
  },
  experimental: {
    scrollRestoration: false,
    esmExternals: 'loose',
  },
  productionBrowserSourceMaps: false,
  // pwa: {
  //   maximumFileSizeToCacheInBytes: 3_000_000
  // },
  webpack(config) {
    const fileLoaderRule = config.module.rules.find((rule) => rule.test?.test?.('.svg'));

    config.module.rules.push(
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/, // *.svg?url
      },
      {
        test: /\.svg$/i,
        issuer: fileLoaderRule.issuer,
        resourceQuery: { not: [...fileLoaderRule.resourceQuery.not, /url/] }, // exclude if *.svg?url
        use: ['@svgr/webpack'],
      },
      {
        test: /\.json$/,
        type: 'json',
      },
      {
        test: /\.[cm]?js$/,
        include: /node_modules\/@base-org\/account/,
        use: {
          loader: 'babel-loader',
          options: {
            babelrc: false,
            configFile: false,
            plugins: ['@babel/plugin-syntax-import-assertions'],
          },
        },
      },
      {
        test: /node_modules\/@base-org\/account\/dist\/core\/constants\.js$/,
        use: {
          loader: 'string-replace-loader',
          options: {
            search: ' with { type: \'json\' }',
            replace: '',
          },
        },
      }
    );

    fileLoaderRule.exclude = /\.svg$/i;

    config.module.parser = config.module.parser || {};
    config.module.parser.javascript = {
      ...(config.module.parser.javascript || {}),
      importAssertions: true,
    };

    return config;
  },
};

module.exports = withSentryConfig(nextConfig, {
  org: 'wowmax',
  project:
    process.env.NEXT_PUBLIC_IS_PRODUCTION === 'true' ? 'production-wowmax' : 'develop-wowmax',
  authToken: process.env.SENTRY_AUTH_TOKEN,
  telemetry: false,
});
