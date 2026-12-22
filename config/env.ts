/**
 * Public runtime configuration. All values are NEXT_PUBLIC_* because they are
 * used in the browser; they are inlined at build time, so rebuild after
 * changing them. Never put secrets in NEXT_PUBLIC_* variables.
 */

const PRODUCTION_ENQUIRY_API = "https://api-pits.edubridgeerp.in/enquiries";
const DEV_MOCK_ENQUIRY_API = "/api/mock-enquiry";

const isProduction = process.env.NODE_ENV === "production";

function clean(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

/** Tracking IDs are interpolated into inline scripts: allow only safe characters. */
function trackingId(value: string | undefined): string | undefined {
  const v = clean(value);
  return v && /^[A-Za-z0-9_-]{2,40}$/.test(v) ? v : undefined;
}

export const env = {
  /** Canonical origin of this portal, used for metadata, sitemap and OG. */
  siteUrl: (clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://tpis-admissions.edubridgeerp.in").replace(/\/+$/, ""),

  /**
   * EduBridge ERP enquiry endpoint.
   * - Production builds default to the live endpoint (unchanged contract).
   * - Development defaults to a local mock so test enquiries never reach the
   *   school's production database.
   */
  enquiryApiUrl:
    clean(process.env.NEXT_PUBLIC_ENQUIRY_API_URL) ??
    (isProduction ? PRODUCTION_ENQUIRY_API : DEV_MOCK_ENQUIRY_API),

  /** Request timeout for the enquiry submission, in milliseconds. */
  enquiryTimeoutMs: Number(clean(process.env.NEXT_PUBLIC_ENQUIRY_TIMEOUT_MS)) || 20000,

  /** Set to "false" to keep search engines away (e.g. on a staging copy). */
  allowIndexing: clean(process.env.NEXT_PUBLIC_ALLOW_INDEXING) !== "false",

  analytics: {
    ga4Id: trackingId(process.env.NEXT_PUBLIC_GA4_ID),
    googleAdsId: trackingId(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID),
    /** Conversion label for "Enquiry submitted", e.g. "AbCdEfGh123". */
    googleAdsEnquiryLabel: trackingId(process.env.NEXT_PUBLIC_GOOGLE_ADS_ENQUIRY_LABEL),
    metaPixelId: trackingId(process.env.NEXT_PUBLIC_META_PIXEL_ID),
    googleSiteVerification: clean(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
  },
} as const;

export const analyticsConfigured = Boolean(
  env.analytics.ga4Id || env.analytics.googleAdsId || env.analytics.metaPixelId,
);

export const PRODUCTION_ENQUIRY_API_URL = PRODUCTION_ENQUIRY_API;
