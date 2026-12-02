import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with ${siteConfig.company.name} at ${siteConfig.company.phoneDisplay}`}
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border border-[#0f1d2e]/20 bg-[#0f1d2e] px-3.5 py-2.5 text-xs font-medium text-white shadow-md transition-colors hover:bg-[#005eb8] sm:right-6 sm:bottom-6 sm:px-4 sm:py-3 sm:text-sm"
    >
      <MessageCircle className="size-4 text-emerald-400" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
