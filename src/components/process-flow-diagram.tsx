import Link from "next/link";
import { siteConfig } from "@/site.config";

/**
 * Static, animation-free engineering flow diagram (SVG) of the 6 DEF process stages.
 * Designed for 3G speed and crisp legibility across viewports.
 */
export function ProcessFlowDiagram({
  showDetailsLink = true,
}: {
  showDetailsLink?: boolean;
}) {
  return (
    <div className="border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary/60 px-4 py-2.5">
        <span className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
          FIG 1.0 — DEF MANUFACTURING PROCESS FLOW (6 STAGES)
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">
          INPUT: 32.5% UREA + 67.5% DEMINERALISED WATER
        </span>
      </div>

      {/* Desktop / Tablet horizontal engineering schematic */}
      <div className="hidden overflow-x-auto p-6 md:block">
        <svg
          viewBox="0 0 1080 230"
          role="img"
          aria-label="Six-stage AdBlue DEF manufacturing process flow: RO/EDI water purification, urea dissolution, mixing and blending, filtration, storage, and filling and dispensing"
          className="h-auto w-full min-w-[820px]"
        >
          <defs>
            <marker
              id="arrow-navy"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#005eb8" />
            </marker>
          </defs>

          {/* Subtle baseline grid */}
          <rect
            x="1"
            y="1"
            width="1078"
            height="228"
            fill="#faf9f5"
            stroke="#d5dce4"
            strokeWidth="1"
          />

          {/* Top feedstock callout */}
          <rect
            x="198"
            y="16"
            width="148"
            height="32"
            fill="#eaf2fa"
            stroke="#005eb8"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          <text
            x="272"
            y="36"
            textAnchor="middle"
            fontSize="11"
            fontFamily="ui-monospace, monospace"
            fill="#0f1d2e"
            fontWeight="600"
          >
            AUTO-GRADE UREA (32.5%)
          </text>
          <line
            x1="272"
            y1="48"
            x2="272"
            y2="74"
            stroke="#005eb8"
            strokeWidth="1.5"
            markerEnd="url(#arrow-navy)"
          />

          {/* Stage boxes */}
          {[
            {
              x: 24,
              code: "STG-01",
              title: "Water Purification",
              sub: "RO + EDI System",
              icon: "filter",
            },
            {
              x: 198,
              code: "STG-02",
              title: "Urea Dissolution",
              sub: "Heated SS Vessel",
              icon: "vessel",
            },
            {
              x: 372,
              code: "STG-03",
              title: "Mixing & Blending",
              sub: "32.5% Target Check",
              icon: "mixer",
            },
            {
              x: 546,
              code: "STG-04",
              title: "Fine Filtration",
              sub: "Particulate Trap",
              icon: "cartridge",
            },
            {
              x: 720,
              code: "STG-05",
              title: "Clean Storage",
              sub: "SS316L / HDPE Tank",
              icon: "tank",
            },
            {
              x: 894,
              code: "STG-06",
              title: "Filling & Dispatch",
              sub: "Can · Bucket · Drum · IBC",
              icon: "fill",
            },
          ].map((stage, idx) => (
            <g key={stage.code}>
              <rect
                x={stage.x}
                y="78"
                width="148"
                height="112"
                fill="#ffffff"
                stroke="#0f1d2e"
                strokeWidth="1.25"
              />
              <rect
                x={stage.x}
                y="78"
                width="148"
                height="24"
                fill="#0f1d2e"
              />
              <text
                x={stage.x + 10}
                y="94"
                fontSize="11"
                fontFamily="ui-monospace, monospace"
                fill="#ffffff"
                fontWeight="600"
              >
                {stage.code}
              </text>
              <text
                x={stage.x + 138}
                y="94"
                textAnchor="end"
                fontSize="10"
                fontFamily="ui-monospace, monospace"
                fill="#93c5fd"
              >
                0{idx + 1}
              </text>

              {/* Technical schematic symbol inside card */}
              <circle
                cx={stage.x + 74}
                cy="128"
                r="14"
                fill="#eaf2fa"
                stroke="#005eb8"
                strokeWidth="1.2"
              />
              <text
                x={stage.x + 74}
                y="132"
                textAnchor="middle"
                fontSize="10"
                fontFamily="ui-monospace, monospace"
                fill="#005eb8"
                fontWeight="700"
              >
                {`S${idx + 1}`}
              </text>

              <text
                x={stage.x + 74}
                y="162"
                textAnchor="middle"
                fontSize="12"
                fontFamily="system-ui, sans-serif"
                fill="#0f1d2e"
                fontWeight="700"
              >
                {stage.title}
              </text>
              <text
                x={stage.x + 74}
                y="179"
                textAnchor="middle"
                fontSize="10.5"
                fontFamily="ui-monospace, monospace"
                fill="#46576c"
              >
                {stage.sub}
              </text>

              {/* Connecting pipeline arrow */}
              {idx < 5 && (
                <line
                  x1={stage.x + 148}
                  y1="134"
                  x2={stage.x + 170}
                  y2="134"
                  stroke="#005eb8"
                  strokeWidth="1.75"
                  markerEnd="url(#arrow-navy)"
                />
              )}
            </g>
          ))}

          {/* Bottom spec footer line */}
          <text
            x="24"
            y="214"
            fontSize="10.5"
            fontFamily="ui-monospace, monospace"
            fill="#46576c"
          >
            RAW WATER INLET (67.5% FINAL MASS) ──► PROCESS LINE (WETTED PARTS: SS316L / COMPATIBLE POLYMER) ──► PACKAGED DEF OUT
          </text>
        </svg>
      </div>

      {/* Mobile clean vertical engineering flow */}
      <div className="divide-y divide-border md:hidden">
        {siteConfig.processStages.map((stage) => (
          <div key={stage.code} className="flex items-start gap-3 p-4">
            <span className="mt-0.5 shrink-0 border border-[#0f1d2e] bg-[#0f1d2e] px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
              {stage.code}
            </span>
            <div>
              <h3 className="font-heading text-sm font-bold text-foreground">
                {stage.name}
              </h3>
              <p className="mt-0.5 font-mono text-[11px] text-[#005eb8]">
                {stage.keyOutput}
              </p>
            </div>
          </div>
        ))}
      </div>

      {showDetailsLink && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-secondary/40 px-4 py-3 text-xs">
          <span className="text-muted-foreground">
            Every stage is engineered as a connected system — not isolated tanks.
          </span>
          <Link
            href="/how-it-works"
            className="font-mono font-semibold text-[#005eb8] underline underline-offset-4 hover:text-[#004b94]"
          >
            Read full 6-stage engineering guide →
          </Link>
        </div>
      )}
    </div>
  );
}
