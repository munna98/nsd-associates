import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ScrReactionDiagram } from "@/components/scr-reaction-diagram";
import { ProcessFlowDiagram } from "@/components/process-flow-diagram";
import { StageSchematic } from "@/components/stage-schematic";
import {
  ProofLadderBadge,
  VerifiedClaimsBlock,
} from "@/components/proof-ladder-badge";
import { FinalCta } from "@/components/final-cta";
import { JsonLd } from "@/components/json-ld";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "How an AdBlue / DEF Manufacturing Plant Works",
  description:
    "Engineering breakdown of Diesel Exhaust Fluid (DEF / AdBlue): 32.5% automotive urea + 67.5% demineralised water, SCR NOx protection, and all 6 manufacturing stages.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div>
      <JsonLd data={faqSchema} />

      {/* Header */}
      <section className="tech-grid border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ProofLadderBadge step={1} label="Understand it · Engineering guide" />
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How an AdBlue / DEF manufacturing plant works
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Diesel Exhaust Fluid (DEF) is a high-purity solution of{" "}
            <strong className="font-semibold text-foreground">
              32.5% automotive-grade urea
            </strong>{" "}
            and{" "}
            <strong className="font-semibold text-foreground">
              67.5% demineralised water
            </strong>{" "}
            by mass. Producing consistent DEF requires tight control over water
            purity, dissolution temperature, material compatibility, and clean
            packaging.
          </p>
        </div>
      </section>

      {/* Why DEF Quality Matters (SCR + NOx) */}
      <section className="border-b border-border bg-card py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-semibold text-[#005eb8] uppercase">
                CHEMISTRY &amp; EMISSIONS CONTROL
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold text-foreground">
                Why quality matters for SCR diesel systems
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Modern trucks, buses, construction equipment, and diesel cars use
                Selective Catalytic Reduction (SCR) after-treatment systems to
                meet strict emission limits. DEF is injected into the hot exhaust
                stream ahead of the SCR catalyst, converting harmful nitrogen
                oxides (NOx) into harmless nitrogen gas and water vapour.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Because DEF contacts precision dosing injectors and sensitive
                catalyst surfaces, even parts-per-million contamination from hard
                water minerals, rust, or agricultural urea impurities causes
                crystallisation, injector blockage, and costly catalyst failure.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="border border-border bg-background p-5">
                <p className="font-mono text-xs font-semibold text-[#005eb8]">
                  32.5% UREA BY MASS
                </p>
                <h3 className="mt-2 font-heading text-base font-bold">
                  Lowest freeze point &amp; accurate dosing
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  The 32.5% eutectic concentration provides the lowest freezing
                  point (-11 °C) and consistent ammonia release inside the
                  exhaust stream.
                </p>
              </div>
              <div className="border border-border bg-background p-5">
                <p className="font-mono text-xs font-semibold text-[#005eb8]">
                  67.5% DEMINERALISED WATER
                </p>
                <h3 className="mt-2 font-heading text-base font-bold">
                  RO + EDI eliminates dissolved salts
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Standard drinking or borewell water leaves calcium and metal
                  deposits. Dual-stage RO followed by EDI polishes water before
                  urea is added.
                </p>
              </div>
              <div className="border border-border bg-background p-5">
                <p className="font-mono text-xs font-semibold text-[#005eb8]">
                  NON-REACTIVE WETTED PARTS
                </p>
                <h3 className="mt-2 font-heading text-base font-bold">
                  Zero carbon steel, copper, or zinc
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Urea solution is corrosive to mild steel, brass, copper, and
                  aluminium. Wetted vessels, piping, and pumps must use
                  stainless steel (such as SS316L) or approved polymers.
                </p>
              </div>
              <div className="border border-border bg-background p-5">
                <p className="font-mono text-xs font-semibold text-[#005eb8]">
                  CLOSED FILTRATION &amp; FILLING
                </p>
                <h3 className="mt-2 font-heading text-base font-bold">
                  Protects injectors downstream
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Fine cartridge filtration and sealed filling lines prevent dust
                  and particulates from reaching cans, barrels, and IBC totes.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <ScrReactionDiagram />
          </div>

          <VerifiedClaimsBlock />
        </div>
      </section>

      {/* Complete Process Diagram */}
      <section className="border-b border-border bg-background py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-6 font-heading text-2xl font-bold text-foreground">
            End-to-end plant process schematic
          </h2>
          <ProcessFlowDiagram showDetailsLink={false} />
        </div>
      </section>

      {/* 6 Process Stages Detailed */}
      <section className="border-b border-border bg-card py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ProofLadderBadge step={2} label="Believe us · Stage-by-stage design" />
          <h2 className="mt-3 font-heading text-2xl font-bold text-foreground sm:text-3xl">
            The 6 manufacturing stages explained
          </h2>

          <div className="mt-8 space-y-6">
            {siteConfig.processStages.map((stage) => (
              <article
                key={stage.code}
                id={stage.slug}
                className="grid gap-6 border border-border bg-background p-5 sm:p-6 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-4">
                  <StageSchematic step={stage.step} />
                </div>
                <div className="md:col-span-8">
                  <div className="flex items-center gap-2">
                    <span className="border border-[#0f1d2e] bg-[#0f1d2e] px-2 py-0.5 font-mono text-xs font-semibold text-white">
                      {stage.code}
                    </span>
                    <span className="font-mono text-xs text-[#005eb8]">
                      STAGE 0{stage.step} OF 06
                    </span>
                  </div>
                  <h3 className="mt-2 font-heading text-xl font-bold text-foreground">
                    {stage.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {stage.summary}
                  </p>
                  <div className="mt-4 grid gap-3 border-t border-border pt-3 text-xs sm:grid-cols-3">
                    <div>
                      <span className="block font-mono text-[11px] font-semibold text-foreground uppercase">
                        Input
                      </span>
                      <span className="text-muted-foreground">{stage.keyInput}</span>
                    </div>
                    <div>
                      <span className="block font-mono text-[11px] font-semibold text-foreground uppercase">
                        Output
                      </span>
                      <span className="text-muted-foreground">{stage.keyOutput}</span>
                    </div>
                    <div>
                      <span className="block font-mono text-[11px] font-semibold text-[#005eb8] uppercase">
                        Engineering focus
                      </span>
                      <span className="text-muted-foreground">
                        {stage.whyItMatters}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-border bg-secondary/50 p-5">
            <div>
              <p className="font-heading text-base font-bold text-foreground">
                Ready to see capacities and sizing?
              </p>
              <p className="text-xs text-muted-foreground">
                Compare capacity tiers in L/day and KL/day or configure your plant layout.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/models"
                className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-[#0f1d2e] bg-card px-4 text-sm font-medium text-foreground hover:bg-muted"
              >
                View Plant Models
              </Link>
              <Link
                href="/configurator"
                className="inline-flex h-10 items-center gap-1.5 rounded-sm bg-[#005eb8] px-4 text-sm font-medium text-white hover:bg-[#004b94]"
              >
                <span>Size Your Plant</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="font-mono text-xs font-semibold text-[#005eb8] uppercase">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="mt-2 font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Technical &amp; setup questions
          </h2>

          <Accordion className="mt-6 border border-border bg-card px-5">
            {siteConfig.faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger className="py-4 text-left font-heading text-base font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
