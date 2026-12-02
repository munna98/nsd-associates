import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, ExternalLink } from "lucide-react";
import { siteConfig } from "@/site.config";
import { PlaceholderSlot } from "@/components/placeholder-slot";
import {
  ProofLadderBadge,
  VerifiedClaimsBlock,
} from "@/components/proof-ladder-badge";
import { FinalCta } from "@/components/final-cta";

export const metadata: Metadata = {
  title: "About NSD Associates",
  description:
    "NSD Associates in Kavanoor, Malappuram, Kerala, India supplies AdBlue / DEF manufacturing plant machinery, engineering, automation, and consultancy.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div>
      {/* Honest Story */}
      <section className="tech-grid border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ProofLadderBadge step={2} label="Believe us · About NSD Associates" />
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Engineering-led AdBlue / DEF plant setup from Kerala, India
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {siteConfig.company.name} operates from{" "}
            {siteConfig.company.address.full}. We focus on one core domain:
            supplying AdBlue / Diesel Exhaust Fluid (DEF) plant machinery,
            turnkey plant setup, plant engineering and design, process
            automation, and consultancy from concept to commissioning.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="border border-border bg-card p-4">
              <span className="font-mono text-[11px] font-semibold text-[#005eb8] uppercase">
                REGISTERED BASE
              </span>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {siteConfig.company.address.locality},{" "}
                {siteConfig.company.address.district}
              </p>
              <p className="text-xs text-muted-foreground">
                {siteConfig.company.address.state},{" "}
                {siteConfig.company.address.country} · PIN{" "}
                {siteConfig.company.address.pin}
              </p>
            </div>
            <div className="border border-border bg-card p-4">
              <span className="font-mono text-[11px] font-semibold text-[#005eb8] uppercase">
                TAX REGISTRATION
              </span>
              <p className="mt-1 font-mono text-sm font-semibold text-foreground">
                GSTIN: {siteConfig.company.gstin}
              </p>
              <p className="text-xs text-muted-foreground">
                Direct Indian &amp; export machinery supply
              </p>
            </div>
            <div className="border border-border bg-card p-4">
              <span className="font-mono text-[11px] font-semibold text-[#005eb8] uppercase">
                DIRECT ENGINEERING DESK
              </span>
              <p className="mt-1 font-mono text-sm font-semibold text-foreground">
                {siteConfig.company.phoneDisplay}
              </p>
              <p className="text-xs text-muted-foreground">
                {siteConfig.conversion.responsePromise}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section (Placeholders) */}
      <section className="border-b border-border bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <span className="font-mono text-xs font-semibold text-[#005eb8] uppercase">
            ENGINEERING &amp; PROJECT TEAM
          </span>
          <h2 className="mt-2 font-heading text-2xl font-bold text-foreground sm:text-3xl">
            People behind the plant drawings
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Replace these team slots in{" "}
            <code className="font-mono text-xs text-foreground">site.config.ts</code>{" "}
            with real team member names, roles, and verified photographs.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {siteConfig.team.map((member) => (
              <div key={member.id} className="border border-border bg-card p-5">
                {member.photoSrc && !member.isPlaceholder ? (
                  <div className="relative aspect-square overflow-hidden border border-border">
                    <Image
                      src={member.photoSrc}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <PlaceholderSlot
                    label={member.photoSlotLabel}
                    aspect="square"
                  />
                )}
                <h3 className="mt-4 font-heading text-base font-bold text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Map of Kavanoor, Kerala + After-sales statement */}
      <section className="bg-card py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs font-semibold text-[#005eb8] uppercase">
                LOCATION SCHEMATIC · KERALA, INDIA
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold text-foreground">
                Kavanoor, Malappuram (PIN 673639)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Located in Malappuram district, Kerala, with export access via
                Calicut International Airport (CCJ) and Cochin Port for
                domestic and international machinery dispatch.
              </p>

              {/* Lightweight static SVG map schematic (zero heavy JS map library) */}
              <div className="mt-5 border border-border bg-[#f4f7fb] p-4">
                <svg
                  viewBox="0 0 460 220"
                  role="img"
                  aria-label="Schematic location map of Kavanoor, Malappuram, Kerala, India"
                  className="h-auto w-full"
                >
                  <rect width="460" height="220" fill="#f4f7fb" />
                  <line x1="0" y1="55" x2="460" y2="55" stroke="#dbe4ee" />
                  <line x1="0" y1="110" x2="460" y2="110" stroke="#dbe4ee" />
                  <line x1="0" y1="165" x2="460" y2="165" stroke="#dbe4ee" />
                  <line x1="115" y1="0" x2="115" y2="220" stroke="#dbe4ee" />
                  <line x1="230" y1="0" x2="230" y2="220" stroke="#dbe4ee" />
                  <line x1="345" y1="0" x2="345" y2="220" stroke="#dbe4ee" />

                  {/* Schematic highway lines */}
                  <path
                    d="M 40 190 Q 150 130 230 110 T 420 40"
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                  />
                  <path
                    d="M 110 25 L 230 110 L 290 195"
                    fill="none"
                    stroke="#cbd5e1"
                    strokeWidth="2"
                  />

                  {/* Pin */}
                  <circle cx="230" cy="110" r="24" fill="#005eb8" fillOpacity="0.12" />
                  <circle cx="230" cy="110" r="7" fill="#005eb8" stroke="#ffffff" strokeWidth="2" />

                  <rect x="246" y="84" width="184" height="52" fill="#ffffff" stroke="#0f1d2e" strokeWidth="1" />
                  <text x="256" y="103" fontSize="11" fontFamily="system-ui, sans-serif" fontWeight="700" fill="#0f1d2e">
                    NSD ASSOCIATES
                  </text>
                  <text x="256" y="118" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#46576c">
                    Kavanoor, Malappuram 673639
                  </text>
                  <text x="256" y="130" fontSize="9" fontFamily="ui-monospace, monospace" fill="#005eb8">
                    11.231° N, 76.091° E
                  </text>
                </svg>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono text-muted-foreground">
                    <MapPin className="size-3.5 text-[#005eb8]" aria-hidden="true" />
                    <span>{siteConfig.company.address.full}</span>
                  </span>
                  <a
                    href={siteConfig.company.address.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono font-semibold text-[#005eb8] underline underline-offset-4"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="font-mono text-xs font-semibold text-[#005eb8] uppercase">
                COMMISSIONING &amp; CONTINUITY
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold text-foreground">
                After-sales support &amp; operator handover
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                A DEF plant only stays profitable when water conductivity and
                32.5% urea concentration remain consistent batch after batch.
                Our engagement does not stop at machinery dispatch: we provide
                commissioning consultancy, trial-run checklists, and structured
                operator handover so your team can run daily production and
                routine filter maintenance independently.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                For international buyers in the Middle East, Africa, and
                Southeast Asia, we prepare clear piping schematics, spare-part
                lists, and remote troubleshooting guidance over WhatsApp and
                video call alongside scheduled site commissioning.
              </p>

              <VerifiedClaimsBlock />
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
