import type { Metadata } from "next";
import { Suspense } from "react";
import { siteConfig } from "@/site.config";
import { PlantConfigurator } from "@/components/plant-configurator";
import { ProofLadderBadge } from "@/components/proof-ladder-badge";
import { FinalCta } from "@/components/final-cta";

export const metadata: Metadata = {
  title: "AdBlue / DEF Plant Configurator",
  description:
    "Configure your AdBlue / DEF manufacturing plant by daily capacity (L/day and KL/day), automation level, packaging formats, and country to estimate floor area and utility needs.",
  alternates: { canonical: "/configurator" },
};

export default function ConfiguratorPage() {
  return (
    <div>
      <section className="tech-grid border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ProofLadderBadge step={3} label="Size it · Plant Configurator" />
          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Configure your AdBlue / DEF plant
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Select daily output, automation level, packaging lines, and target
            country. Review approximate floor area and utility requirements, then
            request your engineering proposal. {siteConfig.conversion.responsePromise}.
          </p>
        </div>
      </section>

      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Suspense
            fallback={
              <div className="border border-border bg-card p-8 font-mono text-xs text-muted-foreground">
                Loading plant configurator...
              </div>
            }
          >
            <PlantConfigurator />
          </Suspense>
        </div>
      </section>

      <FinalCta contextNote="Prefer to review your site dimensions or raw water test report directly with an engineer?" />
    </div>
  );
}
