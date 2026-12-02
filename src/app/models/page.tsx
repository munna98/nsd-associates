import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { formatDualCapacity } from "@/lib/format";
import { SpecSheetGate } from "@/components/spec-sheet-gate";
import {
  ProofLadderBadge,
  VerifiedClaimsBlock,
} from "@/components/proof-ladder-badge";
import { FinalCta } from "@/components/final-cta";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  title: "AdBlue / DEF Plant Models & Machinery",
  description:
    "Explore scalable AdBlue / DEF manufacturing plant capacities in L/day and KL/day with power, floor area, automation, and packaging configurations.",
  alternates: { canonical: "/models" },
};

export default function ModelsPage() {
  // Product schema without price (currency-neutral per requirements)
  const productSchemas = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: siteConfig.plantTiers.map((tier, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: `${tier.name} (${formatDualCapacity(tier.capacityLitersPerDay)})`,
        description: tier.summary,
        brand: {
          "@type": "Brand",
          name: siteConfig.company.name,
        },
        category: "AdBlue / DEF Manufacturing Plant",
      },
    })),
  };

  return (
    <div>
      <JsonLd data={productSchemas} />

      <section className="tech-grid border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ProofLadderBadge step={3} label="Size it · Plant Models & Machinery" />
          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Plant models &amp; capacity tiers
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every tier includes all six manufacturing stages: RO/EDI water
            purification, urea dissolution, mixing, filtration, storage, and
            filling. Capacities are listed in both litres/day and KL/day.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 border border-amber-700/40 bg-amber-50 px-3 py-2 font-mono text-xs text-amber-950">
            <span>
              TRUST NOTICE: Capacity tiers and spec values below are editable
              placeholders in{" "}
              <code className="font-semibold">site.config.ts</code>. Replace with
              verified spec sheets before launch.
            </span>
          </div>
        </div>
      </section>

      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {siteConfig.plantTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between border border-border bg-card p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#005eb8] uppercase">
                      {tier.name}
                    </span>
                    {tier.isPlaceholder && (
                      <span className="border border-amber-700/40 bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-900">
                        [PLACEHOLDER SPEC — VERIFY]
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2 font-heading text-2xl font-bold text-foreground">
                    {formatDualCapacity(tier.capacityLitersPerDay)}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {tier.summary}
                  </p>

                  {/* Spec-table slot */}
                  <div className="mt-5 overflow-hidden border border-border">
                    <div className="border-b border-border bg-secondary/70 px-3 py-1.5 font-mono text-[11px] font-semibold text-foreground uppercase">
                      SPECIFICATION SLOT
                    </div>
                    <dl className="divide-y divide-border text-xs sm:text-sm">
                      <div className="flex justify-between gap-3 px-3 py-2">
                        <dt className="text-muted-foreground">Power Load</dt>
                        <dd className="font-mono text-right text-foreground">
                          {tier.powerKw}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 px-3 py-2">
                        <dt className="text-muted-foreground">Floor Area</dt>
                        <dd className="font-mono text-right text-foreground">
                          {tier.floorAreaSqm} / {tier.floorAreaSqft}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 px-3 py-2">
                        <dt className="text-muted-foreground">Raw Water Input</dt>
                        <dd className="font-mono text-right text-foreground">
                          {formatDualCapacity(tier.rawWaterLitersPerDay)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 px-3 py-2">
                        <dt className="text-muted-foreground">Automation Level</dt>
                        <dd className="font-mono text-right text-foreground">
                          {tier.automationOptions}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 px-3 py-2">
                        <dt className="text-muted-foreground">Packaging Type</dt>
                        <dd className="font-mono text-right text-foreground">
                          {tier.packagingSupport}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <SpecSheetGate tier={tier} />
                  <Link
                    href={`/configurator?tier=${tier.id}`}
                    className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-sm border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <span>Configure this capacity</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <VerifiedClaimsBlock />
        </div>
      </section>

      <FinalCta contextNote="Need a custom capacity between or above these placeholder tiers? Open the configurator or WhatsApp us directly." />
    </div>
  );
}
