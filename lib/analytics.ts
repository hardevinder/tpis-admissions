/**
 * Privacy-safe marketing analytics.
 *
 * - Only the events listed in `AnalyticsEvent` can be sent.
 * - Parameters are restricted to a small allow-list of non-personal keys;
 *   names, phone numbers, emails, addresses and dates of birth can never be
 *   attached. The enquiry `class_interested` is allowed because it is not
 *   personal information on its own.
 * - Nothing is sent unless a tracker is configured AND the visitor has
 *   accepted analytics cookies (see components/analytics).
 */
import { env } from "@/config/env";

export type AnalyticsEvent =
  | "admission_cta_click"
  | "enquiry_form_open"
  | "enquiry_submit_success"
  | "official_website_click"
  | "phone_click"
  | "whatsapp_click";

type SafeParams = {
  location?: string;
  class_interested?: string;
};

const ALLOWED_PARAM_KEYS = new Set<keyof SafeParams>(["location", "class_interested"]);
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const UTM_STORAGE_KEY = "tpis_utm";
export const CONSENT_STORAGE_KEY = "tpis_analytics_consent";

type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
    dataLayer?: unknown[];
  }
}

export function hasAnalyticsConsent(): boolean {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) === "granted";
  } catch {
    return false;
  }
}

/** Capture UTM parameters (only those keys, short values) for this session. */
export function captureUtm(search: string): void {
  try {
    const params = new URLSearchParams(search);
    const utm: Record<string, string> = {};
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) utm[key] = value.slice(0, 100);
    }
    if (Object.keys(utm).length) window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm));
  } catch {
    /* storage unavailable: ignore */
  }
}

function readUtm(): Record<string, string> {
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function sanitise(params?: SafeParams): Record<string, string> {
  const out: Record<string, string> = {};
  if (!params) return out;
  for (const [key, value] of Object.entries(params)) {
    if (ALLOWED_PARAM_KEYS.has(key as keyof SafeParams) && typeof value === "string") {
      out[key] = value.slice(0, 60);
    }
  }
  return out;
}

export function track(event: AnalyticsEvent, params?: SafeParams): void {
  if (typeof window === "undefined" || !hasAnalyticsConsent()) return;

  const payload = { ...sanitise(params), ...readUtm() };

  window.gtag?.("event", event, payload);

  if (event === "enquiry_submit_success") {
    const { googleAdsId, googleAdsEnquiryLabel } = env.analytics;
    if (googleAdsId && googleAdsEnquiryLabel) {
      window.gtag?.("event", "conversion", { send_to: `${googleAdsId}/${googleAdsEnquiryLabel}` });
    }
    window.fbq?.("track", "Lead", sanitise(params));
  } else {
    window.fbq?.("trackCustom", event, sanitise(params));
  }
}
