"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/site.config";
import { ALL_COUNTRIES } from "@/lib/countries";
import { buildWhatsAppUrl, formatDualCapacity } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [step, setStep] = useState<1 | 2>(1);

  // Step 1 (max 4 fields)
  const [name, setName] = useState("");
  const [country, setCountry] = useState("India");
  const [company, setCompany] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  // Step 2 (progressive details)
  const [capacityInterest, setCapacityInterest] = useState(
    formatDualCapacity(siteConfig.plantTiers[1]?.capacityLitersPerDay ?? 5000)
  );
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const whatsappUrl = buildWhatsAppUrl(
    [
      "Hello NSD Associates, I am reaching out from the Contact page:",
      name ? `• Name: ${name}` : "",
      `• Country: ${country}`,
      company ? `• Company: ${company}` : "",
      `• Capacity Interest: ${capacityInterest}`,
      message ? `• Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  );

  function handleNextStep(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || !country.trim() || !whatsapp.trim()) {
      setErrorMsg("Please fill in your name, country, and WhatsApp number.");
      return;
    }
    setStep(2);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: name.trim(),
          country,
          company: company.trim(),
          whatsapp: whatsapp.trim(),
          email: email.trim() || undefined,
          capacityInterest,
          message: message.trim() || undefined,
        }),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || "Unable to send message right now.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error. Please reach us directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="border border-emerald-700/30 bg-emerald-50 p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-700" />
          <div>
            <h2 className="font-heading text-lg font-bold text-emerald-950">
              Inquiry received
            </h2>
            <p className="mt-1 text-sm text-emerald-900">
              {siteConfig.conversion.responsePromise}. For urgent questions,
              open WhatsApp with your details attached.
            </p>
          </div>
        </div>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex h-10 items-center gap-2 rounded-sm bg-[#0f1d2e] px-5 text-sm font-medium text-white hover:bg-[#005eb8]"
        >
          <MessageCircle className="size-4 text-emerald-400" aria-hidden="true" />
          <span>Continue on WhatsApp</span>
        </a>
      </div>
    );
  }

  return (
    <div className="border border-border bg-card p-6">
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <span className="font-mono text-xs font-semibold text-[#005eb8] uppercase">
          STEP {step} OF 2 ·{" "}
          {step === 1 ? "CONTACT DETAILS" : "CAPACITY & MESSAGE"}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">
          {siteConfig.conversion.responsePromise}
        </span>
      </div>

      {step === 1 ? (
        <form onSubmit={handleNextStep} className="mt-5 space-y-4">
          <div>
            <Label htmlFor="contact-name">Full Name *</Label>
            <Input
              id="contact-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1.5 rounded-sm"
            />
          </div>

          <div>
            <Label htmlFor="contact-country">Country *</Label>
            <select
              id="contact-country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="mt-1.5 h-9 w-full rounded-sm border border-input bg-background px-3 text-sm text-foreground"
            >
              {ALL_COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label htmlFor="contact-company">Company</Label>
            <Input
              id="contact-company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company name (or New Venture)"
              className="mt-1.5 rounded-sm"
            />
          </div>

          <div>
            <Label htmlFor="contact-wa">WhatsApp Number (with country code) *</Label>
            <Input
              id="contact-wa"
              required
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="+91 ..., +971 ..., +254 ..."
              className="mt-1.5 rounded-sm"
            />
          </div>

          {errorMsg && <p className="text-xs text-destructive">{errorMsg}</p>}

          <Button
            type="submit"
            className="h-10 w-full rounded-sm bg-[#005eb8] text-white hover:bg-[#004b94]"
          >
            <span>Next: Capacity &amp; Message</span>
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Button>
        </form>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <Label htmlFor="contact-capacity">Capacity Interest</Label>
            <select
              id="contact-capacity"
              value={capacityInterest}
              onChange={(e) => setCapacityInterest(e.target.value)}
              className="mt-1.5 h-9 w-full rounded-sm border border-input bg-background px-3 text-sm text-foreground"
            >
              {siteConfig.plantTiers.map((tier) => {
                const label = formatDualCapacity(tier.capacityLitersPerDay);
                return (
                  <option key={tier.id} value={label}>
                    {tier.name} — {label}
                  </option>
                );
              })}
              <option value="Custom / Multi-KL requirement">
                Custom / Multi-KL requirement
              </option>
            </select>
          </div>

          <div>
            <Label htmlFor="contact-email">Email (optional)</Label>
            <Input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-1.5 rounded-sm"
            />
          </div>

          <div>
            <Label htmlFor="contact-message">Message / Project Notes</Label>
            <Textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your target packaging, site readiness, or timeline"
              className="mt-1.5 rounded-sm"
            />
          </div>

          {errorMsg && <p className="text-xs text-destructive">{errorMsg}</p>}

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep(1)}
              className="h-10 rounded-sm sm:w-1/3"
            >
              Back
            </Button>
            <Button
              type="submit"
              disabled={submitting}
              className="h-10 rounded-sm bg-[#005eb8] text-white hover:bg-[#004b94] sm:w-2/3"
            >
              <Send className="mr-2 size-4" aria-hidden="true" />
              <span>{submitting ? "Sending..." : "Send Inquiry"}</span>
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
