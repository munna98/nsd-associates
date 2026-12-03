import { siteConfig } from "@/site.config";

const STEP_LABELS = {
  1: "01 · UNDERSTAND IT",
  2: "02 · BELIEVE US",
  3: "03 · SIZE IT",
  4: "04 · TALK TO US",
} as const;

export function ProofLadderBadge({
  step,
  label,
}: {
  step: 1 | 2 | 3 | 4;
  label?: string;
}) {
  return (
    <span className="inline-flex items-center gap-2 border border-border bg-secondary px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-foreground uppercase">
      <span className="size-1.5 rounded-full bg-[#005eb8]" aria-hidden="true" />
      <span>{label ? `0${step} · ${label}` : STEP_LABELS[step]}</span>
    </span>
  );
}

/**
 * Renders verified compliance, warranty, and installation claims ONLY when enabled
 * in site.config.ts (default OFF per The Trust Contract).
 */
export function VerifiedClaimsBlock() {
  const { verifiedClaims } = siteConfig;
  const items = [
    verifiedClaims.showCompliance
      ? { title: "Quality Standard Alignment", body: verifiedClaims.complianceText }
      : null,
    verifiedClaims.showWarranty
      ? { title: "Equipment Warranty", body: verifiedClaims.warrantyText }
      : null,
    verifiedClaims.showInstallationSupport
      ? {
          title: "Installation & Support",
          body: verifiedClaims.installationSupportText,
        }
      : null,
    verifiedClaims.showEmissionStats
      ? {
          title: "Verified Emission Benchmarks",
          body: verifiedClaims.emissionStatsText,
        }
      : null,
  ].filter((item): item is { title: string; body: string } => item !== null);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="mt-6 grid gap-4 border border-border bg-card p-5 sm:grid-cols-3">
      {items.map((item) => (
        <div key={item.title} className="space-y-1">
          <p className="font-mono text-xs font-semibold text-[#005eb8] uppercase">
            {item.title}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
        </div>
      ))}
    </div>
  );
}
