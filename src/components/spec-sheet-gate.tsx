"use client";

import { useState } from "react";
import { FileText, MessageCircle, CheckCircle2, X } from "lucide-react";
import { siteConfig, type PlantTierConfig } from "@/site.config";
import { ALL_COUNTRIES } from "@/lib/countries";
import { buildWhatsAppUrl, formatDualCapacity } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function SpecSheetGate({ tier }: { tier: PlantTierConfig }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [country, setCountry] = useState("India");
  const [company, setCompany] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const modelLabel = `${tier.name} — ${formatDualCapacity(tier.capacityLitersPerDay)}`;
  const whatsappUrl = buildWhatsAppUrl(
    `Hello NSD Associates, please send the technical spec sheet for: ${modelLabel} (${country}).`
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || !whatsapp.trim()) {
      setErrorMsg("Please enter your name and WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "spec-sheet",
          name: name.trim(),
          country,
          company: company.trim(),
          whatsapp: whatsapp.trim(),
          requestedModel: modelLabel,
        }),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || "Unable to send request. Please use WhatsApp.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error. Please use WhatsApp directly.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) {
    return (
      <Button
        type="button"
        onClick={() => setOpen(true)}
        className="h-9 w-full rounded-sm bg-[#005eb8] text-xs font-medium text-white hover:bg-[#004b94]"
      >
        <FileText className="mr-1.5 size-3.5" aria-hidden="true" />
        <span>Request spec sheet</span>
      </Button>
    );
  }

  return (
    <div className="border border-[#005eb8] bg-[#f4f7fb] p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold text-[#005eb8] uppercase">
          REQUEST SPEC SHEET
        </span>
        <button
          type="button"
          aria-label="Close spec sheet form"
          onClick={() => setOpen(false)}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      </div>

      {submitted ? (
        <div className="mt-3 space-y-2.5">
          <div className="flex items-start gap-2 text-xs text-emerald-900">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700" />
            <p>
              Spec sheet request logged for <strong>{tier.name}</strong>.{" "}
              {siteConfig.conversion.responsePromise}.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-sm bg-[#0f1d2e] px-3 text-xs font-medium text-white hover:bg-[#005eb8]"
          >
            <MessageCircle className="size-3.5 text-emerald-400" aria-hidden="true" />
            <span>Get spec sheet on WhatsApp</span>
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
          <div>
            <Label htmlFor={`spec-name-${tier.id}`} className="text-xs">
              Name *
            </Label>
            <Input
              id={`spec-name-${tier.id}`}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1 h-8 rounded-sm bg-card text-xs"
            />
          </div>
          <div>
            <Label htmlFor={`spec-country-${tier.id}`} className="text-xs">
              Country *
            </Label>
            <select
              id={`spec-country-${tier.id}`}
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="mt-1 h-8 w-full rounded-sm border border-input bg-card px-2 text-xs text-foreground"
            >
              {ALL_COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label htmlFor={`spec-company-${tier.id}`} className="text-xs">
              Company
            </Label>
            <Input
              id={`spec-company-${tier.id}`}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company name"
              className="mt-1 h-8 rounded-sm bg-card text-xs"
            />
          </div>
          <div>
            <Label htmlFor={`spec-wa-${tier.id}`} className="text-xs">
              WhatsApp Number *
            </Label>
            <Input
              id={`spec-wa-${tier.id}`}
              required
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="+91 ..., +971 ..."
              className="mt-1 h-8 rounded-sm bg-card text-xs"
            />
          </div>

          {errorMsg && <p className="text-xs text-destructive">{errorMsg}</p>}

          <Button
            type="submit"
            disabled={submitting}
            className="h-8 w-full rounded-sm bg-[#005eb8] text-xs text-white hover:bg-[#004b94]"
          >
            {submitting ? "Sending..." : "Send spec sheet request"}
          </Button>
          <p className="font-mono text-[10px] text-muted-foreground">
            {siteConfig.conversion.responsePromise}
          </p>
        </form>
      )}
    </div>
  );
}
