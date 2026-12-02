import { siteConfig } from "@/site.config";

/**
 * Formats daily capacity in both litres/day and kilolitres/day (1,000 L = 1 KL).
 */
export function formatDualCapacity(litersPerDay: number): string {
  const kl = litersPerDay / 1000;
  const klFormatted = Number.isInteger(kl) ? kl.toString() : kl.toFixed(1);
  return `${litersPerDay.toLocaleString("en-US")} L/day (${klFormatted} KL/day)`;
}

/**
 * Builds a clean WhatsApp click-to-chat URL with pre-filled international inquiry text.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || siteConfig.conversion.defaultWhatsAppGreeting;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.company.whatsappNumber}?text=${encoded}`;
}
