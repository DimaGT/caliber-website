import Script from "next/script";

export const GTM_ID = "GTM-PHXTQ6H8";

/** Google Tag Manager — dataLayer/gtag bootstrap + container script. */
export default function GoogleTagManager() {
  return (
    <>
      <Script id="gtm-datalayer" strategy="afterInteractive">
        {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
        `.trim()}
      </Script>
      <Script
        id="gtm"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}

/** Official GTM noscript fallback — place immediately after `<body>`. */
export function GoogleTagManagerNoscript() {
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
