export function trackGoogleAdsLead() {
  if (typeof window === "undefined") return;

  const gtag = (
    window as Window & {
      gtag?: (
        command: "event",
        eventName: string,
        params?: Record<string, unknown>,
      ) => void;
    }
  ).gtag;

  const id = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL;

  if (!gtag || !id || !label) return;

  gtag("event", "conversion", {
    send_to: `${id}/${label}`,
  });
}
