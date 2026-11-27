export function reportWhatsAppConversion(url?: string): boolean {
  if (typeof window !== "undefined" && typeof (window as any).gtag_report_conversion === "function") {
    return (window as any).gtag_report_conversion(url);
  }
  return false;
}
