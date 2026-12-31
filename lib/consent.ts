export const CONSENT_STORAGE_KEY = "bravix_cookie_consent_v1";
export const CONSENT_CHANGED_EVENT = "bravix:consent-changed";

export type ConsentPreferences = {
  analytics: boolean;
  marketing: boolean;
  version: 1;
  updatedAt: string;
};

export function readConsent(): ConsentPreferences | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;

    if (
      typeof parsed.analytics !== "boolean" ||
      typeof parsed.marketing !== "boolean"
    ) {
      return null;
    }

    return {
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      version: 1,
      updatedAt:
        typeof parsed.updatedAt === "string"
          ? parsed.updatedAt
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function applyGoogleConsent(
  consent: Pick<ConsentPreferences, "analytics" | "marketing">,
) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;

  const adConsent = consent.marketing ? "granted" : "denied";
  const analyticsConsent = consent.analytics ? "granted" : "denied";

  window.gtag("consent", "update", {
    analytics_storage: analyticsConsent,
    ad_storage: adConsent,
    ad_user_data: adConsent,
    ad_personalization: adConsent,
  });
}

export function saveConsent(input: { analytics: boolean; marketing: boolean }) {
  if (typeof window === "undefined") return null;

  const consent: ConsentPreferences = {
    analytics: input.analytics,
    marketing: input.marketing,
    version: 1,
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));

  applyGoogleConsent(consent);

  window.dispatchEvent(
    new CustomEvent(CONSENT_CHANGED_EVENT, {
      detail: consent,
    }),
  );

  return consent;
}

export function hasAnalyticsConsent() {
  return readConsent()?.analytics === true;
}

export function hasMarketingConsent() {
  return readConsent()?.marketing === true;
}
