export function trackEvent(name: string, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") {
    return;
  }

  console.log("[trackEvent]", name, payload);
}
