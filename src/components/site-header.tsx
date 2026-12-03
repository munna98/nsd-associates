"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { siteConfig } from "@/site.config";
import { getDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const dict = getDictionary("en");

const NAV_ITEMS = [
  { href: "/why-adblue", label: dict.nav.whyAdBlue },
  { href: "/how-it-works", label: dict.nav.howItWorks },
  { href: "/models", label: dict.nav.models },
  { href: "/configurator", label: dict.nav.configurator },
  { href: "/business-setup", label: dict.nav.businessSetup },
  { href: "/projects", label: dict.nav.projects },
  { href: "/about", label: dict.nav.about },
  { href: "/contact", label: dict.nav.contact },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => setMobileOpen(false)}
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center border border-[#0f1d2e] bg-[#0f1d2e] font-mono text-xs font-semibold tracking-wider text-white"
          >
            NSD
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-sm font-bold tracking-tight sm:text-base">
              {siteConfig.company.name}
            </span>
            <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
              DEF Plant Engineering
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap px-2 py-1.5 text-[13px] transition-colors xl:px-2.5 xl:text-sm",
                  active
                    ? "font-semibold text-[#005eb8] underline decoration-[#005eb8] decoration-2 underline-offset-8"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/configurator"
            className="inline-flex h-8 items-center gap-1.5 rounded-sm bg-[#005eb8] px-3 text-xs font-medium text-white transition-colors hover:bg-[#004b94] sm:h-9 sm:px-3.5 sm:text-sm"
          >
            <span className="hidden sm:inline">{siteConfig.conversion.primaryCtaLabel}</span>
            <span className="sm:hidden">Proposal</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex size-8 items-center justify-center rounded-sm border border-border bg-card text-foreground lg:hidden"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border bg-card px-4 py-3 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={cn(
                "rounded-sm px-2.5 py-2 text-sm",
                pathname === "/"
                  ? "bg-accent font-semibold text-[#005eb8]"
                  : "text-foreground hover:bg-muted"
              )}
            >
              {dict.nav.home}
            </Link>
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-sm px-2.5 py-2 text-sm",
                    active
                      ? "bg-accent font-semibold text-[#005eb8]"
                      : "text-foreground hover:bg-muted"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
