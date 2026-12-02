import type { Metadata } from "next";
import { CheckSquare } from "lucide-react";
import { ChecklistLeadGate } from "@/components/checklist-lead-gate";
import { ProofLadderBadge } from "@/components/proof-ladder-badge";
import { FinalCta } from "@/components/final-cta";

export const metadata: Metadata = {
  title: "Setting Up Your AdBlue / DEF Business",
  description:
    "Step-by-step roadmap to start an AdBlue / DEF manufacturing business: feasibility, site utilities, local licences, installation, trial batch, training, and launch.",
  alternates: { canonical: "/business-setup" },
};

const ROADMAP_STEPS = [
  {
    num: "01",
    title: "Feasibility & Market Sizing",
    summary:
      "Map local commercial fleets, fuel stations, mining or logistics corridors, and choose an initial daily output in L/day and KL/day plus packaging mix (can, bucket, barrel, IBC).",
  },
  {
    num: "02",
    title: "Site & Utilities Preparation",
    summary:
      "Prepare a clean, covered industrial shed with level concrete flooring, drainage, three-phase electrical supply, and a reliable raw water source tested for TDS and hardness.",
  },
  {
    num: "03",
    title: "Licences & Compliance for Your Country",
    summary:
      "Confirm industrial registration, environmental/water discharge approvals, packaging weights & measures rules, and local DEF quality testing requirements applicable in your country.",
  },
  {
    num: "04",
    title: "Machinery Supply & Installation",
    summary:
      "Install RO/EDI water purification, dissolution vessels, mixing/filtration skids, storage tanks, and filling lines using DEF-compatible stainless steel and polymer piping.",
  },
  {
    num: "05",
    title: "Trial Production & Quality Check",
    summary:
      "Commission the water treatment line, run test batches at 32.5% urea concentration, verify density/refractive index, and test finished batch clarity before commercial dispatch.",
  },
  {
    num: "06",
    title: "Operator Training & Handover",
    summary:
      "Train plant operators on daily RO/EDI logbooks, urea feeding, concentration checks, filter replacement intervals, and clean container filling.",
  },
  {
    num: "07",
    title: "Commercial Market Launch",
    summary:
      "Begin supply to fleet yards, lubricant distributors, highway retail outlets, and bulk IBC buyers with consistent batch tracking.",
  },
];

const STARTUP_CHECKLIST = [
  "Covered shed or factory floor space sized for your selected daily capacity",
  "Tested raw water source (borewell, municipal, or tanker feed) with TDS report",
  "Three-phase electrical connection and basic earthing",
  "Sourcing channel for automotive-grade, uncoated urea prills",
  "Clean HDPE cans, buckets, barrels, or 1,000 L IBC containers",
  "Basic quality-check instruments (conductivity meter and refractometer)",
  "Local business, industrial, and environmental permits for your jurisdiction",
];

export default function BusinessSetupPage() {
  return (
    <div>
      <section className="tech-grid border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ProofLadderBadge step={1} label="Understand it · Business Roadmap" />
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Setting up your AdBlue / DEF manufacturing business
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            A plain-language roadmap from concept to commissioning, designed for
            entrepreneurs, fuel distributors, lubricant companies, and industrial
            groups.
          </p>
        </div>
      </section>

      {/* 7-step Roadmap */}
      <section className="border-b border-border bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ProofLadderBadge step={2} label="Believe us · Concept to commissioning" />
          <h2 className="mt-3 font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Seven steps from planning to market launch
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ROADMAP_STEPS.map((step) => (
              <div
                key={step.num}
                className="border border-border bg-card p-5"
              >
                <span className="font-mono text-xs font-semibold text-[#005eb8]">
                  STEP {step.num}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you need to start + PDF Lead Magnet */}
      <section className="bg-card py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ProofLadderBadge step={3} label="Size it · Readiness checklist" />
              <h2 className="mt-3 font-heading text-2xl font-bold text-foreground">
                What you need to start
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Confirm these seven practical inputs before finalising plant
                machinery specifications.
              </p>

              <ul className="mt-6 space-y-3">
                {STARTUP_CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border border-border bg-background p-3.5 text-sm text-foreground"
                  >
                    <CheckSquare
                      className="mt-0.5 size-4 shrink-0 text-[#005eb8]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 lg:self-start">
              <ChecklistLeadGate />
            </div>
          </div>
        </div>
      </section>

      <FinalCta contextNote="Have your site floor area and raw water source details ready? Configure your plant or talk to us directly." />
    </div>
  );
}
