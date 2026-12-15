export const DEFAULT_WHATSAPP_PREFILL =
  "Hi Gojo Cinema! I am interested in booking an experience. Please share the available packages and details.";

export function buildWhatsAppUrl(
  rawNumber: string,
  customMessage?: string
): { url: string; isConfigured: boolean } {
  const digits = (rawNumber || "").replace(/[^\d]/g, "");
  const message = encodeURIComponent(customMessage || DEFAULT_WHATSAPP_PREFILL);
  if (!digits || rawNumber.includes("[ADD")) {
    return {
      url: `https://wa.me/?text=${message}`,
      isConfigured: false,
    };
  }
  return {
    url: `https://wa.me/${digits}?text=${message}`,
    isConfigured: true,
  };
}
