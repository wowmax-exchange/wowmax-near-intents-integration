import type { DocumentContext, DocumentInitialProps } from 'next/document';
import Document, { Html, Head, Main, NextScript } from 'next/document';
import Script from 'next/script';
import { ServerStyleSheet } from 'styled-components';

export default class MyDocument extends Document {
  static async getInitialProps(ctx: DocumentContext): Promise<DocumentInitialProps> {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) => sheet.collectStyles(<App {...props} />),
        });

      const initialProps = await Document.getInitialProps(ctx);

      return {
        ...initialProps,
        styles: [initialProps.styles, sheet.getStyleElement()],
      };
    } finally {
      sheet.seal();
    }
  }

  render() {
    return (
      <Html lang="ru">
        <Head>
          {/* Addressable Pixel */}
          <Script
            id="addressable-pixel"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                !function(w, d){
                  w.__adrsbl = {
                    queue: [],
                    run: function(){
                      this.queue.push(arguments);
                    }
                  };
                  var s = d.createElement('script');
                  s.async = true;
                  s.src = 'https://tag.adrsbl.io/p.js?tid=52119cefd15c4446a75edc2786988679';
                  var b = d.getElementsByTagName('script')[0];
                  b.parentNode.insertBefore(s, b);
                }(window, document);
              `,
            }}
          />
        </Head>

        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
