import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";
import { ProofLadderBadge } from "@/components/proof-ladder-badge";

interface FinalCtaProps {
  contextNote?: string;
}

export function FinalCta({ contextNote }: FinalCtaProps) {
  return (
    <section className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="tech-grid-blueprint border border-border p-6 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <ProofLadderBadge step={4} label="Talk to us" />
              <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Ready to scope your AdBlue / DEF plant?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {contextNote ||
                  "Configure your daily capacity, automation level, and packaging line to receive a tailored engineering proposal — or speak directly with NSD Associates."}
              </p>
              <p className="mt-3 font-mono text-xs text-foreground">
                PROMISE: {siteConfig.conversion.responsePromise} · TEL / WHATSAPP:{" "}
                {siteConfig.company.phoneDisplay}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Link
                href="/configurator"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[#005eb8] px-5 text-sm font-medium text-white transition-colors hover:bg-[#004b94]"
              >
                <span>{siteConfig.conversion.primaryCtaLabel}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-[#0f1d2e] bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <MessageCircle className="size-4 text-emerald-700" aria-hidden="true" />
                <span>{siteConfig.conversion.secondaryCtaLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
