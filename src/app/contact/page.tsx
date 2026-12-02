import type { Metadata } from "next";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";
import { ContactForm } from "@/components/contact-form";
import { ProofLadderBadge } from "@/components/proof-ladder-badge";
import { FinalCta } from "@/components/final-cta";

export const metadata: Metadata = {
  title: "Contact NSD Associates",
  description:
    "Contact NSD Associates in Kavanoor, Malappuram, Kerala, India for AdBlue / DEF manufacturing plant inquiries via form, phone, or WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div>
      <section className="tech-grid border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ProofLadderBadge step={4} label="Talk to us · Direct desk" />
          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Contact NSD Associates
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Send your plant inquiry using the short form or message us directly
            on WhatsApp. {siteConfig.conversion.responsePromise}.
          </p>
        </div>
      </section>

      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="border border-border bg-card p-6">
                <span className="font-mono text-xs font-semibold text-[#005eb8] uppercase">
                  DIRECT CHANNELS
                </span>
                <h2 className="mt-2 font-heading text-xl font-bold text-foreground">
                  Speak with our team
                </h2>

                <div className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-0.5 size-5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-foreground">WhatsApp</p>
                      <p className="font-mono text-xs text-muted-foreground">
                        {siteConfig.company.phoneDisplay}
                      </p>
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex h-9 items-center gap-2 rounded-sm bg-[#0f1d2e] px-4 text-xs font-medium text-white hover:bg-[#005eb8]"
                      >
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-border pt-4">
                    <Phone
                      className="mt-0.5 size-5 shrink-0 text-[#005eb8]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-foreground">Phone</p>
                      <a
                        href={`tel:${siteConfig.company.phoneE164}`}
                        className="font-mono text-sm text-[#005eb8] underline underline-offset-4"
                      >
                        {siteConfig.company.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-border pt-4">
                    <MapPin
                      className="mt-0.5 size-5 shrink-0 text-[#005eb8]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-foreground">Address</p>
                      <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {siteConfig.company.address.full}
                      </p>
                      <p className="mt-1 font-mono text-xs text-muted-foreground">
                        GSTIN: {siteConfig.company.gstin}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-border pt-4">
                    <Clock
                      className="mt-0.5 size-5 shrink-0 text-[#005eb8]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-foreground">
                        Business Hours &amp; Timezone
                      </p>
                      <p className="font-mono text-xs text-amber-900">
                        {siteConfig.company.businessHours}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        International visitors: our office operates in{" "}
                        <strong className="text-foreground">
                          {siteConfig.company.timezoneNote}
                        </strong>
                        . {siteConfig.conversion.responsePromise}.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
