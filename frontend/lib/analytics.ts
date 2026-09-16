export type AnalyticsParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (command: string, action: string, params?: AnalyticsParams) => void;
  }
}

export function trackEvent(action: string, params: AnalyticsParams = {}) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", action, params);
  }
}
