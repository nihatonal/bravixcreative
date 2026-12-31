"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  readConsent,
  saveConsent,
} from "@/lib/consent";

type Locale = "tr" | "en" | "ru";

const texts = {
  tr: {
    title: "Çerez tercihlerinizi yönetin",
    description:
      "Site deneyimini geliştirmek, trafiği ölçmek ve reklam performansını değerlendirmek için çerezler kullanıyoruz. Zorunlu çerezler her zaman aktiftir.",
    acceptAll: "Tümünü kabul et",
    reject: "Zorunlu olanlar",
    preferences: "Tercihleri yönet",
    save: "Tercihleri kaydet",
    necessary: "Zorunlu",
    necessaryDesc: "Web sitesinin temel işlevleri için gereklidir.",
    analytics: "Analiz",
    analyticsDesc:
      "Google Analytics ile site kullanımını ve performansını ölçmemize yardımcı olur.",
    marketing: "Pazarlama",
    marketingDesc:
      "Google Ads ve Meta reklamlarının performansını ölçmemize ve optimize etmemize yardımcı olur.",
    policy: "Çerez Politikası",
    settings: "Çerez ayarları",
    close: "Kapat",
  },
  en: {
    title: "Manage your cookie preferences",
    description:
      "We use cookies to improve your experience, measure traffic and evaluate advertising performance. Essential cookies are always active.",
    acceptAll: "Accept all",
    reject: "Essential only",
    preferences: "Manage preferences",
    save: "Save preferences",
    necessary: "Essential",
    necessaryDesc: "Required for the basic operation of the website.",
    analytics: "Analytics",
    analyticsDesc:
      "Helps us measure website usage and performance with Google Analytics.",
    marketing: "Marketing",
    marketingDesc:
      "Helps us measure and optimize Google Ads and Meta advertising performance.",
    policy: "Cookie Policy",
    settings: "Cookie settings",
    close: "Close",
  },
  ru: {
    title: "Настройки файлов cookie",
    description:
      "Мы используем cookie для улучшения работы сайта, анализа трафика и оценки эффективности рекламы. Обязательные cookie всегда активны.",
    acceptAll: "Принять все",
    reject: "Только обязательные",
    preferences: "Настроить",
    save: "Сохранить настройки",
    necessary: "Обязательные",
    necessaryDesc: "Необходимы для базовой работы сайта.",
    analytics: "Аналитика",
    analyticsDesc:
      "Помогает анализировать использование сайта с помощью Google Analytics.",
    marketing: "Маркетинг",
    marketingDesc:
      "Помогает измерять и оптимизировать рекламу Google Ads и Meta.",
    policy: "Политика Cookie",
    settings: "Настройки cookie",
    close: "Закрыть",
  },
} as const;

const policyPaths: Record<Locale, string> = {
  tr: "/tr/cerez-politikasi/",
  en: "/en/cookie-policy/",
  ru: "/ru/politika-cookie/",
};

export default function CookieConsent() {
  const pathname = usePathname();

  const pathLocale = pathname?.split("/")[1];
  const locale: Locale =
    pathLocale === "tr" || pathLocale === "ru" ? pathLocale : "en";

  const t = texts[locale];

  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [advanced, setAdvanced] = useState(false);

  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const stored = readConsent();

    if (!stored) {
      setOpen(true);
    } else {
      setAnalytics(stored.analytics);
      setMarketing(stored.marketing);
    }

    setReady(true);
  }, []);

  function acceptAll() {
    setAnalytics(true);
    setMarketing(true);

    saveConsent({
      analytics: true,
      marketing: true,
    });

    setOpen(false);
    setAdvanced(false);
  }

  function rejectOptional() {
    setAnalytics(false);
    setMarketing(false);

    saveConsent({
      analytics: false,
      marketing: false,
    });

    setOpen(false);
    setAdvanced(false);
  }

  function savePreferences() {
    saveConsent({
      analytics,
      marketing,
    });

    setOpen(false);
    setAdvanced(false);
  }

  function reopen() {
    const stored = readConsent();

    if (stored) {
      setAnalytics(stored.analytics);
      setMarketing(stored.marketing);
    }

    setAdvanced(true);
    setOpen(true);
  }

  if (!ready) return null;

  return (
    <>
      {open && (
        <div
          className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-2xl rounded-2xl border border-black/10 bg-white p-5 shadow-2xl sm:bottom-6 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={t.title}
        >
          <div className="flex items-start justify-between gap-5">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                {t.title}
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                {t.description}
              </p>
            </div>

            {readConsent() && (
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="shrink-0 text-xl text-gray-400 hover:text-gray-700"
                aria-label={t.close}
              >
                ×
              </button>
            )}
          </div>

          {advanced && (
            <div className="mt-5 space-y-3">
              <div className="flex items-start justify-between gap-4 rounded-xl bg-gray-50 p-4">
                <div>
                  <b className="text-sm text-gray-900">
                    {t.necessary}
                  </b>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    {t.necessaryDesc}
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked
                  disabled
                  className="mt-1 size-5 accent-[#F29A3F]"
                />
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl bg-gray-50 p-4">
                <div>
                  <b className="text-sm text-gray-900">
                    {t.analytics}
                  </b>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    {t.analyticsDesc}
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(event) =>
                    setAnalytics(event.target.checked)
                  }
                  className="mt-1 size-5 accent-[#F29A3F]"
                />
              </label>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-xl bg-gray-50 p-4">
                <div>
                  <b className="text-sm text-gray-900">
                    {t.marketing}
                  </b>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    {t.marketingDesc}
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(event) =>
                    setMarketing(event.target.checked)
                  }
                  className="mt-1 size-5 accent-[#F29A3F]"
                />
              </label>
            </div>
          )}

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            {!advanced ? (
              <>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="h-11 rounded-xl bg-[#F29A3F] px-5 text-sm font-bold text-white"
                >
                  {t.acceptAll}
                </button>

                <button
                  type="button"
                  onClick={rejectOptional}
                  className="h-11 rounded-xl border border-gray-200 px-5 text-sm font-semibold text-gray-700"
                >
                  {t.reject}
                </button>

                <button
                  type="button"
                  onClick={() => setAdvanced(true)}
                  className="h-11 rounded-xl px-5 text-sm font-semibold text-gray-600"
                >
                  {t.preferences}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={savePreferences}
                className="h-11 rounded-xl bg-[#F29A3F] px-5 text-sm font-bold text-white"
              >
                {t.save}
              </button>
            )}
          </div>

          <Link
            href={policyPaths[locale]}
            className="mt-4 inline-block text-xs font-medium text-gray-500 underline hover:text-gray-900"
          >
            {t.policy}
          </Link>
        </div>
      )}

      {!open && (
        <button
          type="button"
          onClick={reopen}
          className="fixed bottom-3 left-3 z-[90] rounded-full border border-black/10 bg-white/95 px-3 py-2 text-[11px] font-semibold text-gray-600 shadow-md backdrop-blur hover:text-gray-900"
        >
          {t.settings}
        </button>
      )}
    </>
  );
}