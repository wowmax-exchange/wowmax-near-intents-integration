import Script from 'next/script';

export const GoogleTag = () => {
  const id = 'G-1914PNF8LJ';

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        
          gtag('config', '${id}');
        `}
      </Script>
    </>
  );
};
