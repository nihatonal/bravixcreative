
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Locale, routing } from "@/i18n/routing";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Toaster } from "@/components/ui/toaster";
import { PlanProvider } from "@/lib/PlanContext";

import Script from "next/script";
import MetaPixel from "@/components/MetaPixel";
import CookieConsent from "@/components/CookieConsent";
import { AnalyticsTracker } from "../AnalyticsTracker";

import "../globals.css";

function isValidLocale(locale: string): locale is Locale {
  return routing.locales.includes(locale as Locale);
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages({ locale });

  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;

  const bootstrapGoogleId = gaId || googleAdsId;

  const organizationDescription = {
    tr: "Bravix Creative, yaratıcı dijital çözümler sunan web tasarım ve geliştirme ajansıdır.",
    en: "Bravix Creative is a digital studio delivering custom software, web development and e-commerce solutions.",
    ru: "Bravix Creative — цифровая студия, специализирующаяся на разработке сайтов, программного обеспечения и решений для электронной коммерции.",
  };

  return (
    <html lang={locale}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />

        <meta name="theme-color" content="#F29A3F" />

        <link
          rel="apple-touch-icon"
          href="/icons/icon-192x192.png"
        />

        {/* Organization Schema */}
        <script
          id="organization-schema"
          type="application/ld+json"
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
              description: organizationDescription[locale],
            }).replace(/</g, "\\u003c"),
          }}
        />

        {/* Website Schema */}
        <script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Bravix Creative",
              url: "https://bravixcreative.com",
              inLanguage: ["tr", "en", "ru"],
              potentialAction: {
                "@type": "SearchAction",
                target:
                  "https://bravixcreative.com/search?q={search_term_string}",
                "query-input":
                  "required name=search_term_string",
              },
            }).replace(/</g, "\\u003c"),
          }}
        />

        {/* Google Consent Mode */}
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
                  analyticsGranted ? 'granted' : 'denied',

                ad_storage:
                  marketingGranted ? 'granted' : 'denied',

                ad_user_data:
                  marketingGranted ? 'granted' : 'denied',

                ad_personalization:
                  marketingGranted ? 'granted' : 'denied'
              });
            })();
          `}
        </Script>

        {/* Google Tag Manager */}
        {bootstrapGoogleId && (
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${bootstrapGoogleId}`}
            strategy="afterInteractive"
          />
        )}

        {/* Google Analytics & Google Ads */}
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
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
        >
          <PlanProvider>
            <MetaPixel />

            <Header />

            {children}

            <Footer />

            <Toaster />

            <AnalyticsTracker />

            <CookieConsent />
          </PlanProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
