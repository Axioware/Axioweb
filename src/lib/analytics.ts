type AnalyticsParameters = Record<string, string | number | boolean>;

type GoogleTag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GoogleTag;
  }
}

const TRACKED_HOSTS = new Set(["axioware.tech", "www.axioware.tech"]);

export const ANALYTICS_CONSENT_KEY = "axioware-cookie-preferences-v1";

export type AnalyticsConsentChoice = { analytics: boolean; marketing: boolean };

export function readAnalyticsConsent(): AnalyticsConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AnalyticsConsentChoice>;
    return { analytics: parsed.analytics === true, marketing: parsed.marketing === true };
  } catch {
    return null;
  }
}

export function isProductionAnalyticsHost() {
  return typeof window !== "undefined" && TRACKED_HOSTS.has(window.location.hostname);
}

export function trackAnalyticsEvent(
  eventName: string,
  parameters: AnalyticsParameters = {},
) {
  if (typeof window === "undefined") return;
  if (!isProductionAnalyticsHost()) return;

  window.gtag?.("event", eventName, parameters);
}
