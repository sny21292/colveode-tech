import { sendGAEvent } from "@next/third-parties/google";

/** Send a GA event; a no-op wherever Analytics didn’t load. */
export function trackEvent(name: string, params?: Record<string, string>) {
  if (typeof window !== "undefined" && "dataLayer" in window) sendGAEvent("event", name, params ?? {});
}
