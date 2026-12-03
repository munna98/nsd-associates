# NSD Associates — AdBlue / DEF Manufacturing Plant Website

Conversion-focused, static-first Next.js (App Router) + Tailwind CSS + shadcn/ui website for **NSD Associates** (Kavanoor, Malappuram, Kerala, India).

---

## 1. Local Setup & Build

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables (for email delivery from lead forms):
   ```bash
   cp .env.example .env.local
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Run production build:
   ```bash
   npm run build
   npm start
   ```

All company details, capacity tiers, configurator multipliers, regional lists, verified-claim toggles, and placeholder slots live in **`site.config.ts`** at the repository root.

---

## 2. Environment Variables (Lead Email Delivery)

Lead forms (`/configurator`, `/models`, `/business-setup`, `/contact`) post to `POST /api/lead` (`src/app/api/lead/route.ts`), which supports two email transports without requiring a database:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes (prod) | Canonical domain for `sitemap.xml`, `robots.txt`, and Open Graph metadata |
| `LEAD_TO_EMAIL` | Yes (for email) | Recipient inbox for plant proposals, spec sheet requests, checklist downloads, and contact inquiries |
| `LEAD_FROM_EMAIL` | Recommended | Sender address shown on lead notification emails |
| `SMTP_HOST` | Option A | SMTP hostname (e.g. `smtp.gmail.com`, `smtp.zoho.in`) |
| `SMTP_PORT` | Option A | SMTP port (`587` for STARTTLS, `465` for TLS) |
| `SMTP_USER` | Option A | SMTP username |
| `SMTP_PASS` | Option A | SMTP password or app password |
| `RESEND_API_KEY` | Option B | Used automatically if `SMTP_*` variables are not set |

> If neither SMTP nor Resend env vars are set during local testing, `POST /api/lead` logs the structured inquiry to server stdout and returns `200 OK` so the UI and WhatsApp handoff can still be tested end to end.

---

## 3. Claims to Verify (Default OFF on Site)

Per **The Trust Contract**, unverified claims are hidden on the live site by default (`siteConfig.verifiedClaims.* = false` in `site.config.ts`). Verify documentation for each item below before switching its flag to `true`:

1. **ISO 22241 / IS 17042 Compliance (`siteConfig.verifiedClaims.showCompliance`)**
   - Verify whether finished plant output has been lab-tested against ISO 22241 (parts 1–4) and IS 17042 (India) parameters, and confirm exact wording allowed by your legal/quality documentation.
2. **Equipment Warranty (`siteConfig.verifiedClaims.showWarranty`)**
   - Verify exact warranty duration, covered components (RO membranes, pumps, vessels, PLC/instrumentation), exclusions, and spare-part terms.
3. **Installation & After-Sales Support SLA (`siteConfig.verifiedClaims.showInstallationSupport`)**
   - Verify on-site commissioning scope, travel/accommodation terms for international deployments, and post-commissioning response/support terms.
4. **Emission Reduction Percentages & Regulatory Mandates (`siteConfig.verifiedClaims.showEmissionStats`)**
   - Verify exact NOx reduction percentages, SCR dosing ratios, and regional emission standard citations (e.g., BS-VI, Euro VI, Tier 4 / Stage V) against official regulatory documentation before publishing specific numbers.

---

## 4. Replace Before Launch Checklist

Every placeholder in the codebase is intentionally highlighted so it cannot go live unnoticed:

| Placeholder / File | Purpose | Action Before Launch |
| --- | --- | --- |
| `site.config.ts` → `company.email` | Displayed/used as contact reference | Replace `[ADD: sales@nsdassociates.example]` with official email |
| `site.config.ts` → `company.siteUrl` | Canonical, sitemap, OG URLs | Set `NEXT_PUBLIC_SITE_URL` in production env |
| `site.config.ts` → `company.businessHours` | Shown on `/contact` | Replace `[ADD: Business hours...]` with verified office hours |
| `site.config.ts` → `plantTiers` | Capacity cards on `/`, `/models`, `/configurator` | Replace `[PLACEHOLDER: ...]` power, floor area, raw water, and set `isPlaceholder: false` |
| `site.config.ts` → `configurator.estimationMultipliers` | Live area & utility calculations on `/configurator` | Calibrate `baseAreaSqm`, `areaSqmPer1000L`, `basePowerKw`, `powerKwPer1000L`, and `rawWaterRecoveryFactor` against actual engineering sheets |
| `site.config.ts` → `projects` | Project & proof grid on `/projects` and `/` | Add real site photos (`AVIF`/`WebP` in `public/images/projects/`), verified location, capacity, year, client quote (with written permission), and set `isPlaceholder: false` — or set `projects: []` to show the clean empty state |
| `site.config.ts` → `team` | Team cards on `/about` | Add real team member names, roles, verified photos (`public/images/team/`), and set `isPlaceholder: false` |
| `public/downloads/nsd-def-plant-startup-checklist.pdf` | Lead-magnet PDF on `/business-setup` | Replace the generated placeholder PDF with your branded engineering startup checklist PDF |
| `src/app/favicon.ico` | Browser tab icon | Replace default Next.js icon with NSD Associates icon |
| `src/lib/i18n.ts` & `site.config.ts` → `i18n` | Multilingual structure (`ar` RTL, `fr`, `ml`) | Populate dictionaries and localized routes when ready to ship additional languages |
"# nsd-associates" 
