"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  CONSENT_CHANGED_EVENT,
  hasMarketingConsent,
} from "@/lib/consent";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const META_PIXEL_ID = "2557405888099613";

export default function MetaPixel() {
  const pathname = usePathname();

  const [enabled, setEnabled] = useState(false);
  const lastPath = useRef(pathname);

  useEffect(() => {
    function syncConsent() {
      const allowed = hasMarketingConsent();

      setEnabled(allowed);

      if (window.fbq) {
        window.fbq(
          "consent",
          allowed ? "grant" : "revoke",
        );
      }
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
    if (!enabled) {
      lastPath.current = pathname;
      return;
    }

    if (lastPath.current === pathname) return;

    window.fbq?.("track", "PageView");

    lastPath.current = pathname;
  }, [pathname, enabled]);

  if (!enabled) return null;

  return (
    <Script
      id="meta-pixel"
      strategy="afterInteractive"
    >
      {`
        !function(f,b,e,v,n,t,s)
        {
          if(f.fbq)return;

          n=f.fbq=function(){
            n.callMethod
              ? n.callMethod.apply(n,arguments)
              : n.queue.push(arguments)
          };

          if(!f._fbq)f._fbq=n;

          n.push=n;
          n.loaded=!0;
          n.version='2.0';
          n.queue=[];

          t=b.createElement(e);
          t.async=!0;
          t.src=v;

          s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s);

        }(
          window,
          document,
          'script',
          'https://connect.facebook.net/en_US/fbevents.js'
        );

        fbq('consent', 'grant');
        fbq('init', '${META_PIXEL_ID}');
        fbq('track', 'PageView');
      `}
    </Script>
  );
}