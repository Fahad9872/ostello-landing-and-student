/* eslint-disable @next/next/next-script-for-ga */
import Document, { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";
import { ServerStyleSheet } from "styled-components";
import Schema from "../components/Schema";

export default class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) =>
            sheet.collectStyles(<App {...props} />),
        });

      const initialProps = await Document.getInitialProps(ctx);
      return {
        ...initialProps,
        styles: (
          <>
            {initialProps.styles}
            {sheet.getStyleElement()}
          </>
        ),
      };
    } finally {
      sheet.seal();
    }
  }

  render() {
    return (
      <Html lang="en-us">
        <Head>
          {/* 1. ACCESSIBILITY FIX: Standard viewport for better zoom support */}
          <meta name="viewport" content="width=device-width, initial-scale=1" />

          <meta
            name="google-site-verification"
            content="n5KZqEu_bixbDbMe-qbvNh-aE-dcO86q7wTW3WhrAEQ"
          />
          <meta
            httpEquiv="Content-Security-Policy"
            content="upgrade-insecure-requests"
          />
          <meta charSet="UTF-8" />
          <meta
            name="msvalidate.01"
            content="B89065AC76E262A059C967E34C3D9541"
          />

          {/* 2. PERFORMANCE: Preconnect to fonts but use 'display=swap' to prevent render-blocking */}
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;700&family=Plus+Jakarta+Sans:wght@400;700&family=Poppins:wght@400;700&family=Syne:wght@700&display=swap"
            rel="stylesheet"
          />

          {/* 3. MAIN-THREAD OPTIMIZATION: Moving tracking scripts to lazyOnload */}

          {/* GTM 1 - afterInteractive (High priority tracking) */}
          <Script
            id="gtm-1"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-W7QG93DN');`,
            }}
          />

          {/* GTM 2 - lazyOnload (Lower priority tracking) */}
          <Script
            id="gtm-2"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-WD8SVFHP');`,
            }}
          />

          {/* Mixpanel - lazyOnload (Does not need to block page load) */}
          <Script
            id="mixpanel-init"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `(function(f,b){if(!b.__SV){var a,e,i,g;window.mixpanel=b;b._i=[];b.init=function(a,e,d){function f(b,h){var a=h.split(".");2==a.length&&(b=b[a[0]],h=a[1]);b[h]=function(){b.push([h].concat(Array.prototype.slice.call(arguments,0)))}}var c=b;"undefined"!==typeof d?c=b[d]=[]:d="mixpanel";c.people=c.people||[];c.toString=function(b){var a="mixpanel";"mixpanel"!==d&&(a+="."+d);b||(a+=" (stub)");return a};c.people.toString=function(){return c.toString(1)+".people (stub)"};i="disable time_event track track_pageview track_links track_forms register register_once alias unregister identify name_tag set_config reset people.set people.set_once people.increment people.append people.union people.track_charge people.clear_charges people.delete_user".split(" ");
    for(g=0;g<i.length;g++)f(c,i[g]);b._i.push([a,e,d])};b.__SV=1.2;a=f.createElement("script");a.type="text/javascript";a.async=!0;a.src="https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js";e=f.getElementsByTagName("script")[0];e.parentNode.insertBefore(a,e)}})(document,window.mixpanel||[]);
    mixpanel.init('a97dfbe46c5d3b6e25b81bbd70425626', { debug: false, track_pageview: false, persistence: 'localStorage' });`,
            }}
          />

          {/* Meta Pixel - lazyOnload (Huge execution cost, defer it) */}
          <Script
            id="meta-pixel"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `!function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1507406126604696');
              fbq('track', 'PageView');`,
            }}
          />

          {/* NewRelic - Deferring for stability */}
          <Script
            id="newrelic"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `;window.NREUM||(NREUM={});NREUM.init={distributed_tracing:{enabled:true},privacy:{cookies_enabled:true},ajax:{deny_list:["bam.nr-data.net"]}};
              ;NREUM.loader_config={accountID:"6286728",trustKey:"6286728",agentID:"1589053053",licenseKey:"NRJS-017b1125de4eaebc032",applicationID:"1589053053"};
              ;NREUM.info={beacon:"bam.nr-data.net",errorBeacon:"bam.nr-data.net",licenseKey:"NRJS-017b1125de4eaebc032",applicationID:"1589053053",sa:1};`,
            }}
          />

          <Schema
            json={{
              "@context": "http://schema.org",
              "@type": "Organization",
              url: "https://www.ostello.co.in/",
              name: "Ostello",
              founder: "Rajbir Singh",
              foundingDate: "2020",
              foundingLocation: "Delhi",
              description: "Ostello | Learning Platform",
              logo: "https://www.ostello.co.in/assets/images/ostello-titled-logo.svg",
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+91 8271469630",
                  email: "ostelloindia@gmail.com",
                  contactType: "customer service",
                },
              ],
            }}
          />
        </Head>

        <body>
          <noscript>
            <iframe
              src="https://www.googletagmanager.com/ns.html?id=GTM-W7QG93DN"
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
          <Main />
          <NextScript />
          <div id="root"></div>
        </body>
      </Html>
    );
  }
}
