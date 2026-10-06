export type CapturedSource = {
  sourceSlug: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  landingUrl: string;
};

/** קורא פרמטרי utm_* מכתובת ה-URL הנוכחית בצד הלקוח, בזמן שליחת הטופס */
export function captureLeadSource(sourceSlug: string): CapturedSource {
  if (typeof window === "undefined") {
    return { sourceSlug, landingUrl: "" };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    sourceSlug,
    utmSource: params.get("utm_source") || undefined,
    utmMedium: params.get("utm_medium") || undefined,
    utmCampaign: params.get("utm_campaign") || undefined,
    utmTerm: params.get("utm_term") || undefined,
    utmContent: params.get("utm_content") || undefined,
    landingUrl: window.location.href,
  };
}
