"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

import { analyticsConfigured, env } from "@/config/env";
import { CONSENT_STORAGE_KEY, captureUtm } from "@/lib/analytics";

type Consent = "granted" | "denied" | null;

/**
 * Loads Google Analytics 4, Google Ads and Meta Pixel ONLY when their IDs are
 * configured and the visitor has accepted analytics cookies. With no IDs
 * configured this component renders nothing and loads no third-party code.
 */
export function Analytics() {
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    captureUtm(window.location.search);
    if (!analyticsConfigured) return;
    let stored: Consent = null;
    try {
      const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      stored = value === "granted" || value === "denied" ? value : null;
    } catch {
      /* ignore */
    }
    // Reading browser storage must happen after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(stored);
    setReady(true);
  }, []);

  if (!analyticsConfigured || !ready) return null;

  const decide = (value: Exclude<Consent, null>) => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
    setConsent(value);
  };

  const { ga4Id, googleAdsId, metaPixelId } = env.analytics;
  const gtagId = ga4Id ?? googleAdsId;

  return (
    <>
      {consent === "granted" && gtagId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gtagId}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());` +
              (ga4Id ? `gtag('config','${ga4Id}',{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});` : "") +
              (googleAdsId ? `gtag('config','${googleAdsId}');` : "")}
          </Script>
        </>
      )}

      {consent === "granted" && metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`}
        </Script>
      )}

      {consent === null && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-xl rounded-2xl border border-line bg-white p-5 shadow-lift md:bottom-6"
        >
          <p className="text-sm leading-relaxed text-ink">
            We use optional analytics cookies to understand how parents find this page and to improve it. They never
            receive your enquiry details. See our{" "}
            <Link href="/privacy" className="link-underline font-medium">
              privacy notice
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="btn-navy min-h-10 px-5 py-2 text-sm" onClick={() => decide("granted")}>
              Accept analytics
            </button>
            <button type="button" className="btn-outline min-h-10 px-5 py-2 text-sm" onClick={() => decide("denied")}>
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
