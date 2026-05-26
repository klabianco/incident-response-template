"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Fire a custom event to Google Analytics.
 * Centralizing here so we can swap providers / add throttling later.
 */
export function track(
  event: string,
  props?: Record<string, string | number | boolean | null | undefined>
) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", event, props ?? {});
  } catch {
    // Silent — never let analytics break the UI.
  }
}
