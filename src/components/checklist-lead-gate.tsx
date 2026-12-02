"use client";

import { useState } from "react";
import { Download, CheckCircle2, FileDown } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ALL_COUNTRIES } from "@/lib/countries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const CHECKLIST_PDF_PATH = "/downloads/nsd-def-plant-startup-checklist.pdf";

export function ChecklistLeadGate() {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("India");
  const [company, setCompany] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || !whatsapp.trim()) {
      setErrorMsg("Please fill in your name and WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "checklist",
          name: name.trim(),
          country,
          company: company.trim(),
          whatsapp: whatsapp.trim(),
        }),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || "Unable to submit right now.");
      } else {
        setUnlocked(true);
        // Trigger file download cleanly
        const link = document.createElement("a");
        link.href = CHECKLIST_PDF_PATH;
        link.download = "nsd-def-plant-startup-checklist.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="tech-grid-blueprint border border-[#0f1d2e] bg-card p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold text-[#005eb8] uppercase">
          DOWNLOADABLE STARTUP CHECKLIST (PDF)
        </span>
        <span className="border border-amber-700/40 bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-900">
          PLACEHOLDER PDF FILE
        </span>
      </div>
      <h3 className="mt-2 font-heading text-xl font-bold text-foreground">
        Get the &ldquo;What You Need to Start&rdquo; PDF checklist
      </h3>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
        Covers site floor readiness, raw water testing, electrical load, urea
        sourcing, containers, and local licence steps.{" "}
        {siteConfig.conversion.responsePromise}.
      </p>

      {unlocked ? (
        <div className="mt-5 space-y-3 border border-emerald-700/30 bg-emerald-50 p-4">
          <div className="flex items-start gap-2 text-xs text-emerald-950 sm:text-sm">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700" />
            <p>
              Checklist unlocked. If your download did not start automatically,
              use the button below.
            </p>
          </div>
          <a
            href={CHECKLIST_PDF_PATH}
            download="nsd-def-plant-startup-checklist.pdf"
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-sm bg-[#005eb8] px-4 text-sm font-medium text-white hover:bg-[#004b94]"
          >
            <FileDown className="size-4" aria-hidden="true" />
            <span>Download Checklist PDF</span>
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 grid gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="chk-name" className="text-xs">
              Name *
            </Label>
            <Input
              id="chk-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1 h-9 rounded-sm bg-card"
            />
          </div>
          <div>
            <Label htmlFor="chk-country" className="text-xs">
              Country *
            </Label>
            <select
              id="chk-country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="mt-1 h-9 w-full rounded-sm border border-input bg-card px-2.5 text-sm text-foreground"
            >
              {ALL_COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label htmlFor="chk-company" className="text-xs">
              Company
            </Label>
            <Input
              id="chk-company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company or New Venture"
              className="mt-1 h-9 rounded-sm bg-card"
            />
          </div>
          <div>
            <Label htmlFor="chk-wa" className="text-xs">
              WhatsApp Number *
            </Label>
            <Input
              id="chk-wa"
              required
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="+91 ..., +971 ..."
              className="mt-1 h-9 rounded-sm bg-card"
            />
          </div>

          {errorMsg && (
            <p className="text-xs text-destructive sm:col-span-2">{errorMsg}</p>
          )}

          <div className="sm:col-span-2">
            <Button
              type="submit"
              disabled={submitting}
              className="h-10 w-full rounded-sm bg-[#005eb8] text-sm text-white hover:bg-[#004b94]"
            >
              <Download className="mr-2 size-4" aria-hidden="true" />
              <span>
                {submitting ? "Preparing download..." : "Download Checklist PDF"}
              </span>
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
