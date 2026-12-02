import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/site.config";
import { formatDualCapacity } from "@/lib/format";
import { PlaceholderSlot } from "@/components/placeholder-slot";
import { ProofLadderBadge } from "@/components/proof-ladder-badge";
import { FinalCta } from "@/components/final-cta";

export const metadata: Metadata = {
  title: "Projects & Proof",
  description:
    "Commissioned AdBlue / DEF plant records, site photographs, and client feedback slots maintained transparently by NSD Associates.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const projects = siteConfig.projects;

  return (
    <div>
      <section className="tech-grid border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ProofLadderBadge step={2} label="Believe us · Projects & Proof" />
          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Projects &amp; field proof
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every project card below requires verified location, capacity,
            commissioning year, real site photography, and permission-backed
            client remarks. No stock factory photos or fabricated testimonials
            are used.
          </p>
        </div>
      </section>

      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {projects.length === 0 ? (
            <div className="border border-border bg-card p-8 text-center">
              <p className="font-mono text-xs font-semibold text-[#005eb8] uppercase">
                NO PUBLISHED CASE STUDIES YET
              </p>
              <h2 className="mt-2 font-heading text-xl font-bold text-foreground">
                Project records are currently being documented
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
                We only publish verified site photographs and client quotes.
                Contact our engineering desk to walk through plant layouts and
                technical specifications directly.
              </p>
              <div className="mt-6">
                <Link
                  href="/configurator"
                  className="inline-flex h-10 items-center rounded-sm bg-[#005eb8] px-5 text-sm font-medium text-white hover:bg-[#004b94]"
                >
                  Configure Your Plant
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between border border-border bg-card p-5"
                >
                  <div>
                    {project.photoSrc && !project.isPlaceholder ? (
                      <div className="relative aspect-video overflow-hidden border border-border">
                        <Image
                          src={project.photoSrc}
                          alt={`Installed DEF plant in ${project.location}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <PlaceholderSlot
                        label={project.photoSlotLabel}
                        hint="Add AVIF/WebP site photo in public/images/projects and update site.config.ts"
                      />
                    )}

                    <dl className="mt-4 divide-y divide-border border-y border-border font-mono text-xs">
                      <div className="flex justify-between gap-2 py-2">
                        <dt className="text-muted-foreground">LOCATION</dt>
                        <dd className="text-right font-semibold text-foreground">
                          {project.location}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2 py-2">
                        <dt className="text-muted-foreground">CAPACITY</dt>
                        <dd className="text-right font-semibold text-foreground">
                          {project.capacityLitersPerDay
                            ? formatDualCapacity(project.capacityLitersPerDay)
                            : "[ADD: L/day & KL/day]"}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2 py-2">
                        <dt className="text-muted-foreground">YEAR</dt>
                        <dd className="text-right font-semibold text-foreground">
                          {project.year}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-4">
                    {project.quote && !project.isPlaceholder ? (
                      <blockquote className="border-l-2 border-[#005eb8] pl-3 text-xs leading-relaxed text-muted-foreground">
                        &ldquo;{project.quote}&rdquo;
                        {project.clientName && (
                          <footer className="mt-1 font-mono font-semibold text-foreground">
                            — {project.clientName}
                          </footer>
                        )}
                      </blockquote>
                    ) : (
                      <PlaceholderSlot
                        label={project.quoteSlotLabel}
                        aspect="compact"
                      />
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
