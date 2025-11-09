// small helper to capture utm params and persist in localStorage
export function captureAndPersistUTM(search: string) {
  try {
    const params = new URLSearchParams(search);
    const utm = {
      utm_source: params.get("utm_source") || undefined,
      utm_medium: params.get("utm_medium") || undefined,
      utm_campaign: params.get("utm_campaign") || undefined,
      utm_term: params.get("utm_term") || undefined,
      utm_content: params.get("utm_content") || undefined,
    };
    // store only if any present
    const has = Object.values(utm).some(Boolean);
    if (has) {
      const existing = JSON.parse(localStorage.getItem("ghotul_utm") || "{}");
      const merged = { ...existing, ...utm, saved_at: new Date().toISOString() };
      localStorage.setItem("ghotul_utm", JSON.stringify(merged));
    }
  } catch (e) {
    console.warn("UTM capture failed", e);
  }
}

export function readUTM() {
  try {
    return JSON.parse(localStorage.getItem("ghotul_utm") || "{}");
  } catch {
    return {};
  }
}
