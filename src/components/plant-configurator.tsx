"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Check,
  MessageCircle,
  Send,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from "lucide-react";
import {
  siteConfig,
  type AutomationLevelId,
  type PackagingOptionId,
} from "@/site.config";
import { ALL_COUNTRIES } from "@/lib/countries";
import { buildWhatsAppUrl, formatDualCapacity } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export function PlantConfigurator() {
  const searchParams = useSearchParams();
  const initialTierId = searchParams.get("tier");
  const validInitialTier =
    siteConfig.plantTiers.find((t) => t.id === initialTierId)?.id ||
    siteConfig.plantTiers[1]?.id ||
    siteConfig.plantTiers[0].id;

  const initialPackagingParam = searchParams.get("packaging");
  const validPackagingIds = new Set(
    siteConfig.configurator.packagingOptions.map((o) => o.id)
  );
  const parsedPackaging = (initialPackagingParam || "")
    .split(",")
    .map((item) => item.trim() as PackagingOptionId)
    .filter((item) => validPackagingIds.has(item));
  const defaultPackaging: PackagingOptionId[] =
    parsedPackaging.length > 0 ? parsedPackaging : ["can", "ibc"];

  // Step 1-4 configurator inputs
  const [selectedTierId, setSelectedTierId] = useState<string>(validInitialTier);
  const [automationId, setAutomationId] = useState<AutomationLevelId>("semi");
  const [packagingIds, setPackagingIds] =
    useState<PackagingOptionId[]>(defaultPackaging);
  const [country, setCountry] = useState<string>("India");

  // Step 1 of lead form: max 4 fields (Name, Country synced above, Company, WhatsApp)
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const selectedTier =
    siteConfig.plantTiers.find((t) => t.id === selectedTierId) ??
    siteConfig.plantTiers[0];

  const selectedAutomation =
    siteConfig.configurator.automationLevels.find((a) => a.id === automationId) ??
    siteConfig.configurator.automationLevels[0];

  const selectedPackaging = siteConfig.configurator.packagingOptions.filter((p) =>
    packagingIds.includes(p.id)
  );

  const estimates = useMemo(() => {
    const m = siteConfig.configurator.estimationMultipliers;
    const capacityInKl = selectedTier.capacityLitersPerDay / 1000;
    const packagingArea = selectedPackaging.reduce(
      (sum, item) => sum + item.extraAreaSqm,
      0
    );
    const areaSqm = Math.round(
      (m.baseAreaSqm + capacityInKl * m.areaSqmPer1000L + packagingArea) *
        selectedAutomation.areaFactor
    );
    const areaSqft = Math.round(areaSqm * 10.764);
    const powerKw = Math.round(
      (m.basePowerKw + capacityInKl * m.powerKwPer1000L) *
        (automationId === "fully" ? 1.1 : 1.0)
    );
    const rawWaterLiters = Math.round(
      selectedTier.capacityLitersPerDay * m.rawWaterRecoveryFactor
    );
    const deminWaterLiters = Math.round(selectedTier.capacityLitersPerDay * 0.675);

    return {
      areaSqm,
      areaSqft,
      powerKw,
      rawWaterLiters,
      deminWaterLiters,
    };
  }, [selectedTier, selectedPackaging, selectedAutomation, automationId]);

  function togglePackaging(id: PackagingOptionId) {
    setPackagingIds((prev) => {
      if (prev.includes(id)) {
        // Keep at least one packaging format active
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  }

  const capacityDisplay = formatDualCapacity(selectedTier.capacityLitersPerDay);
  const packagingLabels = selectedPackaging.map((p) => p.shortLabel);

  const whatsappSummaryText = [
    "Hello NSD Associates, I configured an AdBlue / DEF plant proposal:",
    `• Daily Capacity: ${capacityDisplay}`,
    `• Automation: ${selectedAutomation.label}`,
    `• Packaging Lines: ${packagingLabels.join(", ")}`,
    `• Target Country: ${country}`,
    `• Approx. Planning Floor Area: ~${estimates.areaSqm} m² (~${estimates.areaSqft.toLocaleString("en-US")} sq ft)`,
    `• Approx. Connected Load: ~${estimates.powerKw} kW`,
    name ? `• Name: ${name}` : "",
    company ? `• Company: ${company}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = buildWhatsAppUrl(whatsappSummaryText);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !whatsapp.trim() || !country.trim()) {
      setErrorMsg("Please enter your name, country, and WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "configurator",
          name: name.trim(),
          country,
          company: company.trim(),
          whatsapp: whatsapp.trim(),
          email: email.trim() || undefined,
          message: notes.trim() || undefined,
          configuratorSummary: {
            capacityLabel: capacityDisplay,
            automationLabel: selectedAutomation.label,
            packagingLabels,
            estimatedFloorArea: `~${estimates.areaSqm} m² (~${estimates.areaSqft.toLocaleString("en-US")} sq ft)`,
            estimatedPower: `~${estimates.powerKw} kW (3-phase)`,
            estimatedRawWater: `${formatDualCapacity(estimates.rawWaterLiters)}`,
          },
        }),
      });

      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error || "Could not submit your proposal request. Please try WhatsApp."
        );
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error. You can send the exact same configuration via WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* LEFT COLUMN: 4 Configurator Inputs */}
      <div className="space-y-6 lg:col-span-7">
        {/* Input 1: Daily Capacity */}
        <div className="border border-border bg-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-[#005eb8]">
              INPUT 01 · DAILY CAPACITY
            </span>
            <span className="border border-amber-700/40 bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-900">
              PLACEHOLDER TIERS
            </span>
          </div>
          <h2 className="mt-1.5 font-heading text-lg font-bold text-foreground">
            Select target daily DEF output
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Shown in both litres/day (L/day) and kilolitres/day (KL/day).
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {siteConfig.plantTiers.map((tier) => {
              const active = tier.id === selectedTierId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  aria-pressed={active}
                  className={cn(
                    "flex flex-col items-start border p-4 text-left transition-colors",
                    active
                      ? "border-[#005eb8] bg-[#eaf2fa]"
                      : "border-border bg-background hover:bg-muted/60"
                  )}
                >
                  <span className="font-mono text-[11px] font-semibold text-[#005eb8] uppercase">
                    {tier.name}
                  </span>
                  <span className="mt-1 font-heading text-base font-bold text-foreground">
                    {formatDualCapacity(tier.capacityLitersPerDay)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Input 2: Automation Level */}
        <div className="border border-border bg-card p-5 sm:p-6">
          <span className="font-mono text-xs font-semibold text-[#005eb8]">
            INPUT 02 · AUTOMATION LEVEL
          </span>
          <h2 className="mt-1.5 font-heading text-lg font-bold text-foreground">
            Choose control &amp; operation mode
          </h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {siteConfig.configurator.automationLevels.map((level) => {
              const active = level.id === automationId;
              return (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => setAutomationId(level.id)}
                  aria-pressed={active}
                  className={cn(
                    "flex flex-col items-start border p-4 text-left transition-colors",
                    active
                      ? "border-[#005eb8] bg-[#eaf2fa]"
                      : "border-border bg-background hover:bg-muted/60"
                  )}
                >
                  <span className="font-heading text-base font-bold text-foreground">
                    {level.label}
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {level.description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Input 3: Packaging Formats */}
        <div className="border border-border bg-card p-5 sm:p-6">
          <span className="font-mono text-xs font-semibold text-[#005eb8]">
            INPUT 03 · PACKAGING &amp; DISPENSING
          </span>
          <h2 className="mt-1.5 font-heading text-lg font-bold text-foreground">
            Select output container formats (select one or more)
          </h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {siteConfig.configurator.packagingOptions.map((option) => {
              const active = packagingIds.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => togglePackaging(option.id)}
                  aria-pressed={active}
                  className={cn(
                    "flex items-start justify-between gap-2 border p-3.5 text-left transition-colors",
                    active
                      ? "border-[#005eb8] bg-[#eaf2fa]"
                      : "border-border bg-background hover:bg-muted/60"
                  )}
                >
                  <div>
                    <p className="font-heading text-sm font-bold text-foreground">
                      {option.label}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {option.summary}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "mt-0.5 grid size-5 shrink-0 place-items-center border",
                      active
                        ? "border-[#005eb8] bg-[#005eb8] text-white"
                        : "border-border bg-card"
                    )}
                  >
                    {active && <Check className="size-3.5" aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Input 4: Destination Country */}
        <div className="border border-border bg-card p-5 sm:p-6">
          <span className="font-mono text-xs font-semibold text-[#005eb8]">
            INPUT 04 · INSTALLATION COUNTRY
          </span>
          <h2 className="mt-1.5 font-heading text-lg font-bold text-foreground">
            Where will the plant be installed?
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Used to align electrical standards, export crating, and commissioning
            planning.
          </p>

          <div className="mt-4">
            <Label htmlFor="config-country" className="sr-only">
              Destination Country
            </Label>
            <select
              id="config-country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="h-10 w-full rounded-sm border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {ALL_COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Recommended Setup Summary + Proposal Form */}
      <div className="space-y-6 lg:col-span-5">
        {/* Live Engineering Summary */}
        <div className="tech-grid-blueprint border border-[#0f1d2e] bg-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
            <span className="font-mono text-xs font-semibold text-[#005eb8] uppercase">
              SPEC SUMMARY · NO PRICING
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              PLANNING ESTIMATE
            </span>
          </div>

          <h2 className="mt-4 font-heading text-xl font-bold text-foreground">
            {selectedTier.name}
          </h2>
          <p className="mt-1 font-mono text-sm font-semibold text-[#005eb8]">
            {capacityDisplay}
          </p>

          <dl className="mt-5 divide-y divide-border border-y border-border text-sm">
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-muted-foreground">Automation</dt>
              <dd className="font-mono text-right font-semibold text-foreground">
                {selectedAutomation.label}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-muted-foreground">Packaging Line</dt>
              <dd className="font-mono text-right font-semibold text-foreground">
                {packagingLabels.join(" + ")}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-muted-foreground">Destination</dt>
              <dd className="font-mono text-right font-semibold text-foreground">
                {country}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-muted-foreground">Approx. Floor Area</dt>
              <dd className="font-mono text-right font-semibold text-foreground">
                ~{estimates.areaSqm} m² (~{estimates.areaSqft.toLocaleString("en-US")}{" "}
                sq ft)
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-muted-foreground">Approx. Electrical Load</dt>
              <dd className="font-mono text-right font-semibold text-foreground">
                ~{estimates.powerKw} kW (3-phase)
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-muted-foreground">Approx. Raw Water</dt>
              <dd className="font-mono text-right font-semibold text-foreground">
                {formatDualCapacity(estimates.rawWaterLiters)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-muted-foreground">Demineralised Water (67.5%)</dt>
              <dd className="font-mono text-right font-semibold text-foreground">
                {formatDualCapacity(estimates.deminWaterLiters)}
              </dd>
            </div>
          </dl>

          <div className="mt-4 space-y-1.5 text-xs text-muted-foreground">
            <p className="font-semibold text-foreground">
              Included 6-stage process modules:
            </p>
            <p>
              RO/EDI water purification → heated urea dissolution → mixing &amp;
              blending → fine filtration → SS316L/compatible storage →{" "}
              {packagingLabels.join(", ")} filling.
            </p>
            <p className="pt-1 font-mono text-[11px] text-amber-900">
              NOTE: Area and utility numbers are editable planning estimates from
              site.config.ts — confirm exact layout during engineering review.
            </p>
          </div>
        </div>

        {/* Proposal Request Form (4 fields on first step) */}
        <div className="border border-border bg-card p-5 sm:p-6">
          <h3 className="font-heading text-lg font-bold text-foreground">
            Send me this proposal
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Your selected capacity, automation, packaging, and country are attached
            automatically. {siteConfig.conversion.responsePromise}.
          </p>

          {submitted ? (
            <div className="mt-5 space-y-4 border border-emerald-700/30 bg-emerald-50 p-4">
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-emerald-950">
                    Proposal request received
                  </p>
                  <p className="mt-1 text-xs text-emerald-900">
                    {siteConfig.conversion.responsePromise}. For immediate
                    discussion, open WhatsApp with your configuration pre-filled.
                  </p>
                </div>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-sm bg-[#0f1d2e] px-4 text-sm font-medium text-white transition-colors hover:bg-[#005eb8]"
              >
                <MessageCircle className="size-4 text-emerald-400" aria-hidden="true" />
                <span>Send configuration via WhatsApp</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <Label htmlFor="lead-name">Full Name *</Label>
                <Input
                  id="lead-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 rounded-sm"
                />
              </div>

              <div>
                <Label htmlFor="lead-country">Country *</Label>
                <select
                  id="lead-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-1.5 h-9 w-full rounded-sm border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {ALL_COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="lead-company">Company / Organization</Label>
                <Input
                  id="lead-company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company name (or New Venture)"
                  className="mt-1.5 rounded-sm"
                />
              </div>

              <div>
                <Label htmlFor="lead-whatsapp">WhatsApp Number (with country code) *</Label>
                <Input
                  id="lead-whatsapp"
                  required
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+971 ..., +254 ..., +91 ..."
                  className="mt-1.5 rounded-sm"
                />
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setShowOptionalDetails((prev) => !prev)}
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#005eb8] hover:underline"
                >
                  {showOptionalDetails ? (
                    <>
                      <ChevronUp className="size-3.5" aria-hidden="true" />
                      <span>Hide optional email &amp; project notes</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="size-3.5" aria-hidden="true" />
                      <span>Add optional email &amp; project notes</span>
                    </>
                  )}
                </button>

                {showOptionalDetails && (
                  <div className="mt-3 space-y-3 border-t border-border pt-3">
                    <div>
                      <Label htmlFor="lead-email">Work Email</Label>
                      <Input
                        id="lead-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 rounded-sm"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lead-notes">Site or Timeline Notes</Label>
                      <Textarea
                        id="lead-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Raw water source, shed readiness, or target launch month"
                        className="mt-1.5 rounded-sm"
                      />
                    </div>
                  </div>
                )}
              </div>

              {errorMsg && (
                <p className="rounded-sm border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                  {errorMsg}
                </p>
              )}

              <Button
                type="submit"
                disabled={submitting}
                className="h-10 w-full rounded-sm bg-[#005eb8] text-white hover:bg-[#004b94]"
              >
                <Send className="mr-2 size-4" aria-hidden="true" />
                <span>{submitting ? "Sending proposal..." : "Send me this proposal"}</span>
              </Button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-sm border border-[#0f1d2e] bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <MessageCircle className="size-4 text-emerald-700" aria-hidden="true" />
                <span>Send this configuration on WhatsApp</span>
              </a>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
