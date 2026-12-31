"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  CONSENT_CHANGED_EVENT,
  hasAnalyticsConsent,
} from "@/lib/consent";

export function AnalyticsTracker() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    function syncConsent() {
      setEnabled(hasAnalyticsConsent());
    }

    syncConsent();

    window.addEventListener(
      CONSENT_CHANGED_EVENT,
      syncConsent,
    );

    return () => {
      window.removeEventListener(
        CONSENT_CHANGED_EVENT,
        syncConsent,
      );
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    if (
      typeof window !== "undefined" &&
      typeof window.gtag === "function"
    ) {
      window.gtag("event", "page_view", {
        page_path: pathname,
        page_title: document.title,
        screen_name: document.title,
      });
    }
  }, [pathname, enabled]);

  return null;
}