import "./globals.css";
import Script from "next/script";
import MetaPixel from "@/components/MetaPixel";
import CookieConsent from "@/components/CookieConsent";
import { AnalyticsTracker } from "./AnalyticsTracker";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;

  const bootstrapGoogleId = gaId || googleAdsId;

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#F29A3F" />
        <link
          rel="apple-touch-icon"
          href="/icons/icon-192x192.png"
        />

        <Script
          id="organization-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Bravix Creative",
              url: "https://bravixcreative.com",
              logo: "https://bravixcreative.com/bravix.png",
              sameAs: [
                "https://www.instagram.com/bravixcreative",
              ],
              description:
                "Bravix Creative, yaratıcı dijital çözümler sunan web tasarım ve geliştirme ajansıdır.",
            }),
          }}
        />

        <Script
          id="website-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Bravix Creative",
              url: "https://bravixcreative.com",
              potentialAction: {
                "@type": "SearchAction",
                target:
                  "https://bravixcreative.com/search?q={search_term_string}",
                "query-input":
                  "required name=search_term_string",
              },
            }),
          }}
        />

        {/* Consent varsayılanı Google tag'den ÖNCE */}
        <Script
          id="google-consent-default"
          strategy="beforeInteractive"
        >
          {`
            window.dataLayer = window.dataLayer || [];

            function gtag() {
              dataLayer.push(arguments);
            }

            window.gtag = window.gtag || gtag;

            (function () {
              var savedConsent = null;

              try {
                savedConsent = JSON.parse(
                  localStorage.getItem(
                    'bravix_cookie_consent_v1'
                  ) || 'null'
                );
              } catch (error) {
                savedConsent = null;
              }

              var analyticsGranted =
                savedConsent &&
                savedConsent.analytics === true;

              var marketingGranted =
                savedConsent &&
                savedConsent.marketing === true;

              gtag('consent', 'default', {
                analytics_storage:
                  analyticsGranted
                    ? 'granted'
                    : 'denied',

                ad_storage:
                  marketingGranted
                    ? 'granted'
                    : 'denied',

                ad_user_data:
                  marketingGranted
                    ? 'granted'
                    : 'denied',

                ad_personalization:
                  marketingGranted
                    ? 'granted'
                    : 'denied'
              });
            })();
          `}
        </Script>

        {bootstrapGoogleId && (
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${bootstrapGoogleId}`}
            strategy="afterInteractive"
          />
        )}

        <Script
          id="google-config"
          strategy="afterInteractive"
        >
          {`
            window.dataLayer = window.dataLayer || [];

            window.gtag =
              window.gtag ||
              function () {
                dataLayer.push(arguments);
              };

            gtag('js', new Date());

            ${
              gaId
                ? `
              gtag('config', '${gaId}', {
                send_page_view: false,
                allow_google_signals: true,
                cookie_flags: 'SameSite=None;Secure'
              });
            `
                : ""
            }

            ${
              googleAdsId
                ? `
              gtag('config', '${googleAdsId}');
            `
                : ""
            }
          `}
        </Script>
      </head>

      <body>
        <MetaPixel />

        {children}

        <AnalyticsTracker />

        <CookieConsent />
      </body>
    </html>
  );
}