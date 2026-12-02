export type ConversionEvent = "whatsapp_click" | "phone_click" | "map_click";

export function trackConversion(
  event: ConversionEvent,
  details: Record<string, string> = {},
) {
  if (typeof window === "undefined") return;
  const payload = { event, ...details };
  const target = window as typeof window & {
    dataLayer?: Record<string, string>[];
  };
  target.dataLayer = target.dataLayer || [];
  target.dataLayer.push(payload);
  window.dispatchEvent(
    new CustomEvent("davutoglu:conversion", { detail: payload }),
  );
}
