import Link from "next/link";
import { ArrowRight, MessageCircle, Globe2, Wrench, ShieldAlert } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl, formatDualCapacity } from "@/lib/format";
import { ScrReactionDiagram } from "@/components/scr-reaction-diagram";
import { ProcessFlowDiagram } from "@/components/process-flow-diagram";
import { PlaceholderSlot } from "@/components/placeholder-slot";
import {
  ProofLadderBadge,
  VerifiedClaimsBlock,
} from "@/components/proof-ladder-badge";
import { FinalCta } from "@/components/final-cta";

export default function HomePage() {
  return (
    <div>
      {/* HERO — Step 01: Understand what NSD builds */}
      <section className="tech-grid border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-3xl">
            <ProofLadderBadge step={1} label="Understand it" />
            <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.08]">
              Set up your own AdBlue/DEF plant, engineered end to end
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              NSD Associates supplies AdBlue / DEF manufacturing machinery, plant
              engineering, automation, and concept-to-commissioning consultancy
              from Kerala, India.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/configurator"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[#005eb8] px-6 text-sm font-medium text-white transition-colors hover:bg-[#004b94]"
              >
                <span>{siteConfig.conversion.primaryCtaLabel}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-[#0f1d2e] bg-card px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <MessageCircle className="size-4 text-emerald-700" aria-hidden="true" />
                <span>{siteConfig.conversion.secondaryCtaLabel}</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
              <span>BASE: {siteConfig.company.address.full}</span>
              <span>RESPONSE: {siteConfig.conversion.responsePromise}</span>
              <span>UNITS: L/day &amp; KL/day</span>
            </div>
          </div>
        </div>
      </section>

      {/* WHY ADBLUE & POSSIBILITIES — Step 01: Understand the role & demand */}
      <section className="border-b border-border bg-card py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <ProofLadderBadge
                step={1}
                label="Understand it · Pollution control & demand"
              />
              <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Why modern diesel depends on AdBlue / DEF
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                AdBlue / DEF neutralises harmful nitrogen oxides (NOx) in diesel
                exhausts through Selective Catalytic Reduction (SCR). Every SCR
                passenger diesel car, SUV, truck, bus, and generator consumes DEF
                continuously—and because DEF is 67.5% demineralised water, local
                manufacturing avoids long-distance freight on water weight.
              </p>
            </div>
            <Link
              href="/why-adblue"
              className="font-mono text-xs font-semibold text-[#005eb8] underline underline-offset-4 hover:text-[#004b94]"
            >
              Read why AdBlue &amp; possibilities →
            </Link>
          </div>

          <div className="mt-8">
            <ScrReactionDiagram />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.whyAdBlue.demandSectors.map((sector) => (
              <div
                key={sector.id}
                className="flex flex-col justify-between border border-border bg-background p-4"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-[#005eb8]">
                    {sector.code} · {sector.packagingLabel}
                  </span>
                  <h3 className="mt-1 font-heading text-base font-bold text-foreground">
                    {sector.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {sector.summary}
                  </p>
                </div>
                <Link
                  href={`/configurator?packaging=${sector.recommendedPackaging.join(",")}`}
                  className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#005eb8] underline underline-offset-4 hover:text-[#004b94]"
                >
                  <span>Size a plant for this sector</span>
                  <ArrowRight className="size-3" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS FLOW — Step 01: Understand it */}
      <section className="border-b border-border bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 max-w-2xl">
            <ProofLadderBadge step={1} label="Understand the process" />
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Six connected stages from raw water to packaged DEF
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Diesel Exhaust Fluid is 32.5% high-purity urea and 67.5%
              demineralised water. Each plant handles all six stages in a closed,
              non-contaminating flow.
            </p>
          </div>

          <ProcessFlowDiagram />
        </div>
      </section>

      {/* WHAT YOU GET — Step 02: Believe us */}
      <section className="border-b border-border bg-card py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <ProofLadderBadge step={2} label="Believe us · Scope of supply" />
              <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                What you get from NSD Associates
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Clear engineering scope from initial feasibility through equipment
                supply, automation, commissioning, and operator handover.
              </p>
            </div>
            <Link
              href="/business-setup"
              className="font-mono text-xs font-semibold text-[#005eb8] underline underline-offset-4 hover:text-[#004b94]"
            >
              See business setup roadmap →
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {siteConfig.offerings.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between border border-border bg-background p-5"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#005eb8]">
                    {item.code}
                  </span>
                  <h3 className="mt-2 font-heading text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <VerifiedClaimsBlock />
        </div>
      </section>

      {/* PROOF PLACEHOLDERS — Step 02: Believe us (Trust Contract enforced) */}
      <section className="border-b border-border bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <ProofLadderBadge step={2} label="Believe us · Field proof" />
              <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Plant photographs &amp; commissioning records
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                We only publish real plant photos and client statements. Replace
                the marked slots below in{" "}
                <code className="font-mono text-xs text-foreground">site.config.ts</code>{" "}
                before launch.
              </p>
            </div>
            <Link
              href="/projects"
              className="font-mono text-xs font-semibold text-[#005eb8] underline underline-offset-4 hover:text-[#004b94]"
            >
              View projects page →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="border border-border bg-card p-4">
              <PlaceholderSlot
                label="[ADD REAL PHOTO: installed plant]"
                hint="Upload real site photo (WebP/AVIF) and link in site.config.ts"
              />
              <div className="mt-3 border-t border-border pt-3 font-mono text-xs text-muted-foreground">
                CAPACITY: [ADD: L/day &amp; KL/day] · LOCATION: [ADD: City, Country]
              </div>
            </div>

            <div className="border border-border bg-card p-4">
              <PlaceholderSlot
                label="[ADD REAL PHOTO: RO/EDI and mixing skid]"
                hint="Show actual stainless-steel piping and instrumentation"
              />
              <div className="mt-3 border-t border-border pt-3 font-mono text-xs text-muted-foreground">
                YEAR: [ADD: Commissioning year] · AUTOMATION: [ADD: Semi/Full]
              </div>
            </div>

            <div className="flex flex-col justify-between border border-border bg-card p-4">
              <PlaceholderSlot
                label="[ADD: client name and quote]"
                hint="Only add verified buyer feedback with written permission"
                aspect="compact"
                className="flex-1"
              />
              <div className="mt-3 flex items-center gap-2 border-t border-border pt-3 font-mono text-xs text-amber-900">
                <ShieldAlert className="size-3.5 shrink-0" aria-hidden="true" />
                <span>No unverified claims or stock photos displayed.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SIZE IT — Step 03: Capacity Tiers & Configurator preview */}
      <section className="border-b border-border bg-card py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <ProofLadderBadge step={3} label="Size it" />
              <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Size a plant for your daily market volume
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Compare example capacity tiers (editable placeholders) or run the
                Plant Configurator to estimate floor area and utility needs.
              </p>
            </div>
            <Link
              href="/models"
              className="font-mono text-xs font-semibold text-[#005eb8] underline underline-offset-4 hover:text-[#004b94]"
            >
              Inspect all plant models →
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.plantTiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col justify-between border border-border bg-background p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#005eb8] uppercase">
                      {tier.name}
                    </span>
                    {tier.isPlaceholder && (
                      <span className="border border-amber-700/40 bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-900">
                        PLACEHOLDER TIER
                      </span>
                    )}
                  </div>
                  <p className="mt-2 font-heading text-lg font-bold text-foreground">
                    {formatDualCapacity(tier.capacityLitersPerDay)}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {tier.summary}
                  </p>
                </div>

                <div className="mt-4 space-y-1.5 border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
                  <p>POWER: {tier.powerKw}</p>
                  <p>AREA: {tier.floorAreaSqm}</p>
                  <p>PACKAGING: {tier.packagingSupport}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-border bg-secondary/50 p-5">
            <div className="flex items-start gap-3">
              <Wrench className="mt-0.5 size-5 shrink-0 text-[#005eb8]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Need a layout matched to your country, packaging mix, and utility supply?
                </p>
                <p className="text-xs text-muted-foreground">
                  Select capacity, automation level, and can/bucket/barrel/IBC lines in 60 seconds.
                </p>
              </div>
            </div>
            <Link
              href="/configurator"
              className="inline-flex h-10 items-center gap-2 rounded-sm bg-[#005eb8] px-4 text-sm font-medium text-white transition-colors hover:bg-[#004b94]"
            >
              <span>Open Plant Configurator</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* INTERNATIONAL REACH — Text-only regions (no fake flags) */}
      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-start gap-3">
            <Globe2 className="mt-1 size-5 shrink-0 text-[#005eb8]" aria-hidden="true" />
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                We ship and commission worldwide
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Export-ready machinery, engineering layouts, and remote or on-site
                commissioning support across four core regions.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.internationalRegions.map((region) => (
              <div key={region.name} className="border border-border bg-card p-5">
                <h3 className="font-heading text-base font-bold text-foreground">
                  {region.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {region.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA — Step 04: Talk to us */}
      <FinalCta />
    </div>
  );
}
