import Link from "next/link";
import { siteConfig } from "@/site.config";
import { buildWhatsAppUrl } from "@/lib/format";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-[#0f1d2e] text-slate-200 pb-20 sm:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="grid size-7 place-items-center border border-slate-500 font-mono text-xs font-semibold text-white">
                NSD
              </span>
              <span className="font-heading text-base font-bold text-white">
                {siteConfig.company.name}
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
              {siteConfig.company.tagline}. Supplying machinery, engineering design,
              automation, and concept-to-commissioning support.
            </p>
            <div className="mt-4 space-y-1 font-mono text-xs text-slate-300">
              <p>ADDRESS: {siteConfig.company.address.full}</p>
              <p>
                TEL / WHATSAPP:{" "}
                <a
                  href={`tel:${siteConfig.company.phoneE164}`}
                  className="underline decoration-slate-500 underline-offset-4 hover:text-white"
                >
                  {siteConfig.company.phoneDisplay}
                </a>
              </p>
              <p>GSTIN: {siteConfig.company.gstin}</p>
            </div>
          </div>

          <div>
            <h2 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Pages
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/why-adblue" className="hover:text-white hover:underline">
                  Why AdBlue / DEF &amp; Possibilities
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white hover:underline">
                  How a DEF Plant Works
                </Link>
              </li>
              <li>
                <Link href="/models" className="hover:text-white hover:underline">
                  Plant Models &amp; Machinery
                </Link>
              </li>
              <li>
                <Link href="/configurator" className="hover:text-white hover:underline">
                  Plant Configurator
                </Link>
              </li>
              <li>
                <Link href="/business-setup" className="hover:text-white hover:underline">
                  Setting Up Your Business
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white hover:underline">
                  Projects &amp; Proof
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white hover:underline">
                  About NSD Associates
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Direct Desk
            </h2>
            <p className="mt-3 text-sm text-slate-300">
              {siteConfig.conversion.responsePromise}.
            </p>
            <p className="mt-1 font-mono text-xs text-slate-400">
              {siteConfig.company.timezoneNote}
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-sm border border-emerald-500/50 bg-emerald-600/20 px-3 py-2 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-600/30"
              >
                WhatsApp: {siteConfig.company.phoneDisplay}
              </a>
              <Link
                href="/configurator"
                className="inline-flex items-center justify-center rounded-sm bg-[#005eb8] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#004b94]"
              >
                {siteConfig.conversion.primaryCtaLabel}
              </Link>
            </div>
            <div className="mt-5 border-t border-slate-800 pt-3">
              <p className="font-mono text-[11px] text-slate-400">
                LANGUAGE: English (shipped) · AR / FR / ML structure ready
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>{siteConfig.company.name} — Kavanoor, Malappuram, Kerala, India 673639</p>
          <p className="font-mono">GSTIN: {siteConfig.company.gstin}</p>
        </div>
      </div>
    </footer>
  );
}
