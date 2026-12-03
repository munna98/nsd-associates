import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ScrReactionDiagram } from "@/components/scr-reaction-diagram";
import {
  ProofLadderBadge,
  VerifiedClaimsBlock,
} from "@/components/proof-ladder-badge";
import { FinalCta } from "@/components/final-cta";

export const metadata: Metadata = {
  title: "Why AdBlue / DEF Matters — Pollution Control & Business Possibilities",
  description:
    "How AdBlue / DEF reduces diesel NOx pollution via Selective Catalytic Reduction (SCR), why regional DEF manufacturing makes logistics sense, and the 6 demand sectors.",
  alternates: { canonical: "/why-adblue" },
};

export default function WhyAdBluePage() {
  return (
    <div>
      {/* Hero */}
      <section className="tech-grid border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ProofLadderBadge
            step={1}
            label="Understand it · Pollution control & possibilities"
          />
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Why AdBlue / DEF matters for clean air — and local manufacturing
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Modern diesel engines rely on Selective Catalytic Reduction (SCR) to
            neutralise nitrogen oxides (NOx) in exhaust gas. Because DEF is
            consumed continuously whenever SCR vehicles and machinery run, every
            regional transport corridor creates steady demand.
          </p>
        </div>
      </section>

      {/* SCR Pollution-Reduction Schematic */}
      <section className="border-b border-border bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 max-w-2xl">
            <span className="font-mono text-xs font-semibold text-[#005eb8] uppercase">
              EXHAUST AFTER-TREATMENT MECHANISM
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold text-foreground sm:text-3xl">
              How 32.5% urea solution eliminates NOx pollution
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              AdBlue / DEF is never mixed with diesel fuel. It is stored in a
              dedicated vehicle tank and metered directly into the hot exhaust
              stream ahead of the SCR catalyst.
            </p>
          </div>

          <ScrReactionDiagram showDetailsLink={false} />
          <VerifiedClaimsBlock />
        </div>
      </section>

      {/* Why Local DEF Manufacturing Works */}
      <section className="border-b border-border bg-card py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold text-[#005eb8] uppercase">
              OPERATIONAL ECONOMICS
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold text-foreground sm:text-3xl">
              Why regional DEF production beats long-haul supply
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Setting up a plant close to fleet depots, fuel stations, and
              industrial hubs solves the core logistics bottleneck of DEF
              distribution.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.whyAdBlue.localManufacturingAdvantages.map((point) => (
              <div
                key={point.code}
                className="border border-border bg-background p-5"
              >
                <span className="font-mono text-xs font-semibold text-[#005eb8]">
                  {point.code}
                </span>
                <h3 className="mt-2 font-heading text-base font-bold text-foreground">
                  {point.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Possibilities Across 6 Demand Sectors */}
      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <ProofLadderBadge step={3} label="Size it · Market possibilities" />
              <h2 className="mt-3 font-heading text-2xl font-bold text-foreground sm:text-3xl">
                Six diesel sectors driving recurring DEF demand
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Select any buyer segment below to pre-load its typical packaging
                line inside the Plant Configurator.
              </p>
            </div>
            <Link
              href="/how-it-works"
              className="font-mono text-xs font-semibold text-[#005eb8] underline underline-offset-4 hover:text-[#004b94]"
            >
              See how the 6-stage plant makes DEF →
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.whyAdBlue.demandSectors.map((sector) => {
              const packagingParam = sector.recommendedPackaging.join(",");
              return (
                <div
                  key={sector.id}
                  className="flex flex-col justify-between border border-border bg-card p-5"
                >
                  <div>
                    <span className="font-mono text-[11px] font-semibold text-[#005eb8]">
                      {sector.code}
                    </span>
                    <h3 className="mt-1.5 font-heading text-lg font-bold text-foreground">
                      {sector.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {sector.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-border pt-3">
                    <p className="font-mono text-[11px] text-muted-foreground">
                      TYPICAL PACKS: {sector.packagingLabel}
                    </p>
                    <Link
                      href={`/configurator?packaging=${packagingParam}`}
                      className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#005eb8] underline underline-offset-4 hover:text-[#004b94]"
                    >
                      <span>Configure plant for this sector</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCta contextNote="Ready to match a DEF plant capacity and packaging mix to your regional demand? Configure your setup or speak directly with NSD Associates." />
    </div>
  );
}
