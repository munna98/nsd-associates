import { siteConfig } from "@/site.config";

export type LocaleCode = "en" | "ar" | "fr" | "ml";
export type TextDirection = "ltr" | "rtl";

export interface LocaleDictionary {
  code: LocaleCode;
  dir: TextDirection;
  nav: {
    home: string;
    whyAdBlue: string;
    howItWorks: string;
    models: string;
    configurator: string;
    businessSetup: string;
    projects: string;
    about: string;
    contact: string;
    proposalCta: string;
  };
  common: {
    whatsappUs: string;
    replyPromise: string;
    requestProposal: string;
    litersPerDay: string;
    kilolitersPerDay: string;
  };
}

/**
 * Shipped English dictionary.
 * Slots for Arabic (RTL), French, and Malayalam are typed and ready to populate
 * when translated routes are enabled in site.config.ts.
 */
export const dictionaries: Record<"en", LocaleDictionary> &
  Partial<Record<Exclude<LocaleCode, "en">, Partial<LocaleDictionary>>> = {
  en: {
    code: "en",
    dir: "ltr",
    nav: {
      home: "Home",
      whyAdBlue: "Why AdBlue",
      howItWorks: "How It Works",
      models: "Plant Models",
      configurator: "Configurator",
      businessSetup: "Business Setup",
      projects: "Projects",
      about: "About",
      contact: "Contact",
      proposalCta: siteConfig.conversion.primaryCtaLabel,
    },
    common: {
      whatsappUs: siteConfig.conversion.secondaryCtaLabel,
      replyPromise: siteConfig.conversion.responsePromise,
      requestProposal: siteConfig.conversion.primaryCtaLabel,
      litersPerDay: "L/day",
      kilolitersPerDay: "KL/day",
    },
  },
  ar: {
    code: "ar",
    dir: "rtl",
  },
  fr: {
    code: "fr",
    dir: "ltr",
  },
  ml: {
    code: "ml",
    dir: "ltr",
  },
};

export function getLocaleMeta(code: LocaleCode = "en") {
  return (
    siteConfig.i18n.preparedLocales.find((locale) => locale.code === code) ??
    siteConfig.i18n.preparedLocales[0]
  );
}

export function getDictionary(code: LocaleCode = "en"): LocaleDictionary {
  const fallback = dictionaries.en;
  if (code === "en") return fallback;
  const partial = dictionaries[code];
  return {
    ...fallback,
    code,
    dir: partial?.dir ?? getLocaleMeta(code).dir,
    nav: { ...fallback.nav, ...(partial?.nav ?? {}) },
    common: { ...fallback.common, ...(partial?.common ?? {}) },
  };
}
