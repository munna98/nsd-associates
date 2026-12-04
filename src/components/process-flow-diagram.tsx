"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { siteConfig } from "@/site.config";
import { cn } from "@/lib/utils";

const STAGE_CARDS = [
  {
    x: 24,
    code: "STG-01",
    title: "Water Purification",
    sub: "RO + EDI System",
  },
  {
    x: 198,
    code: "STG-02",
    title: "Urea Dissolution",
    sub: "Heated SS Vessel",
  },
  {
    x: 372,
    code: "STG-03",
    title: "Mixing & Blending",
    sub: "32.5% Target Check",
  },
  {
    x: 546,
    code: "STG-04",
    title: "Fine Filtration",
    sub: "Particulate Trap",
  },
  {
    x: 720,
    code: "STG-05",
    title: "Clean Storage",
    sub: "SS316L / HDPE Tank",
  },
  {
    x: 894,
    code: "STG-06",
    title: "Filling & Dispatch",
    sub: "Can · Bucket · Drum · IBC",
  },
] as const;

/**
 * Animated CAD-style SVG engineering flow diagram of the 6 DEF process stages.
 * Uses pure CSS/SVG animations (no external animation libraries) and respects prefers-reduced-motion.
 */
export function ProcessFlowDiagram({
  showDetailsLink = true,
}: {
  showDetailsLink?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % siteConfig.processStages.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeStage = siteConfig.processStages[activeIndex];

  function handleSelectStage(index: number) {
    setActiveIndex(index);
    setIsPlaying(false);
  }

  return (
    <div className={cn("border border-border bg-card", !isPlaying && "anim-paused")}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary/60 px-4 py-2.5">
        <span className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
          FIG 1.0 — DEF MANUFACTURING PROCESS FLOW (6 STAGES)
        </span>

        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
            INPUT: 32.5% UREA + 67.5% DEMINERALISED WATER
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? "Pause process flow cycle" : "Play process flow cycle"}
            className="inline-flex items-center gap-1.5 border border-border bg-card px-2 py-1 font-mono text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
          >
            {isPlaying ? (
              <>
                <Pause className="size-3 text-[#005eb8]" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="size-3 text-[#005eb8]" aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Desktop / Tablet horizontal engineering schematic */}
      <div className="hidden overflow-x-auto p-6 pb-4 md:block">
        <svg
          viewBox="0 0 1080 230"
          role="img"
          aria-label="Animated six-stage AdBlue DEF manufacturing process flow: RO/EDI water purification, urea dissolution, mixing and blending, filtration, storage, and filling and dispensing"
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
            fill={activeIndex === 1 ? "#dbeafe" : "#eaf2fa"}
            stroke="#005eb8"
            strokeWidth={activeIndex === 1 ? "1.5" : "1"}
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
            strokeWidth="1.75"
            className="anim-flow"
            markerEnd="url(#arrow-navy)"
          />

          {/* Stage boxes */}
          {STAGE_CARDS.map((stage, idx) => {
            const isActive = idx === activeIndex;
            const cx = stage.x + 74;
            return (
              <g
                key={stage.code}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${stage.code}: ${stage.title}`}
                onClick={() => handleSelectStage(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectStage(idx);
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                {/* Active outer blueprint highlight */}
                {isActive && (
                  <rect
                    x={stage.x - 3}
                    y="75"
                    width="154"
                    height="118"
                    fill="none"
                    stroke="#005eb8"
                    strokeWidth="1.5"
                    strokeDasharray="4 2"
                  />
                )}

                <rect
                  x={stage.x}
                  y="78"
                  width="148"
                  height="112"
                  fill={isActive ? "#f4f8fd" : "#ffffff"}
                  stroke={isActive ? "#005eb8" : "#0f1d2e"}
                  strokeWidth={isActive ? "1.75" : "1.25"}
                />
                <rect
                  x={stage.x}
                  y="78"
                  width="148"
                  height="24"
                  fill={isActive ? "#005eb8" : "#0f1d2e"}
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
                  fill={isActive ? "#ffffff" : "#93c5fd"}
                >
                  0{idx + 1}
                </text>

                {/* Stage-specific animated technical emblem */}
                <circle
                  cx={cx}
                  cy="128"
                  r="16"
                  fill="#eaf2fa"
                  stroke="#005eb8"
                  strokeWidth={isActive ? "1.6" : "1.1"}
                />

                {idx === 0 && (
                  <g>
                    <line
                      x1={cx - 9}
                      y1="124"
                      x2={cx + 9}
                      y2="124"
                      stroke="#005eb8"
                      strokeWidth="1.5"
                      className="anim-flow"
                    />
                    <line
                      x1={cx - 9}
                      y1="132"
                      x2={cx + 9}
                      y2="132"
                      stroke="#0f1d2e"
                      strokeWidth="1.5"
                      className="anim-flow"
                    />
                  </g>
                )}

                {idx === 1 && (
                  <g className="anim-spin-slow">
                    <line x1={cx - 8} y1="128" x2={cx + 8} y2="128" stroke="#005eb8" strokeWidth="1.8" />
                    <line x1={cx} y1="120" x2={cx} y2="136" stroke="#005eb8" strokeWidth="1.8" />
                    <circle cx={cx} cy="128" r="2.2" fill="#0f1d2e" />
                  </g>
                )}

                {idx === 2 && (
                  <g>
                    <circle
                      cx={cx}
                      cy="128"
                      r="9"
                      fill="none"
                      stroke="#005eb8"
                      strokeWidth="1.6"
                      strokeDasharray="10 6"
                      className="anim-spin-slow"
                    />
                    <circle cx={cx} cy="128" r="2.5" fill="#0f1d2e" />
                  </g>
                )}

                {idx === 3 && (
                  <g>
                    <line x1={cx - 4} y1="119" x2={cx - 4} y2="137" stroke="#0f1d2e" strokeWidth="1.4" strokeDasharray="2 2" />
                    <line x1={cx + 4} y1="119" x2={cx + 4} y2="137" stroke="#005eb8" strokeWidth="1.4" strokeDasharray="2 2" />
                    <line x1={cx - 11} y1="128" x2={cx + 11} y2="128" stroke="#005eb8" strokeWidth="1.5" className="anim-flow" />
                  </g>
                )}

                {idx === 4 && (
                  <g>
                    <rect x={cx - 8} y="119" width="16" height="18" fill="#ffffff" stroke="#0f1d2e" strokeWidth="1.2" />
                    <rect
                      x={cx - 6}
                      y="126"
                      width="12"
                      height="9"
                      fill="#005eb8"
                      fillOpacity="0.65"
                      className="anim-tank-level"
                    />
                  </g>
                )}

                {idx === 5 && (
                  <g>
                    <rect x={cx - 8} y="121" width="6" height="14" fill="#ffffff" stroke="#0f1d2e" strokeWidth="1.1" />
                    <rect x={cx - 7} y="123" width="4" height="11" fill="#005eb8" className="anim-fill-bar" />
                    <rect x={cx + 2} y="121" width="6" height="14" fill="#ffffff" stroke="#0f1d2e" strokeWidth="1.1" />
                    <rect
                      x={cx + 3}
                      y="123"
                      width="4"
                      height="11"
                      fill="#005eb8"
                      className="anim-fill-bar"
                      style={{ animationDelay: "1.1s" }}
                    />
                  </g>
                )}

                <text
                  x={cx}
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
                  x={cx}
                  y="179"
                  textAnchor="middle"
                  fontSize="10.5"
                  fontFamily="ui-monospace, monospace"
                  fill="#46576c"
                >
                  {stage.sub}
                </text>

                {/* Animated connecting pipeline arrow */}
                {idx < 5 && (
                  <g>
                    <line
                      x1={stage.x + 148}
                      y1="134"
                      x2={stage.x + 170}
                      y2="134"
                      stroke="#d5dce4"
                      strokeWidth="3"
                    />
                    <line
                      x1={stage.x + 148}
                      y1="134"
                      x2={stage.x + 170}
                      y2="134"
                      stroke="#005eb8"
                      strokeWidth="1.8"
                      className="anim-flow"
                      markerEnd="url(#arrow-navy)"
                    />
                  </g>
                )}
              </g>
            );
          })}

          {/* Bottom spec footer line */}
          <text
            x="24"
            y="214"
            fontSize="10.5"
            fontFamily="ui-monospace, monospace"
            fill="#46576c"
          >
            CLICK ANY STAGE TO INSPECT · RAW WATER INLET (67.5%) ──► WETTED PARTS: SS316L / POLYMER ──► PACKAGED DEF OUT
          </text>
        </svg>
      </div>

      {/* Mobile clean vertical interactive engineering flow */}
      <div className="divide-y divide-border md:hidden">
        {siteConfig.processStages.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={stage.code}
              type="button"
              onClick={() => handleSelectStage(idx)}
              className={cn(
                "flex w-full items-start gap-3 p-4 text-left transition-colors",
                isActive ? "bg-[#eaf2fa]" : "bg-card hover:bg-muted/50"
              )}
            >
              <span
                className={cn(
                  "mt-0.5 shrink-0 border px-2 py-0.5 font-mono text-[11px] font-semibold text-white",
                  isActive
                    ? "border-[#005eb8] bg-[#005eb8]"
                    : "border-[#0f1d2e] bg-[#0f1d2e]"
                )}
              >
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
            </button>
          );
        })}
      </div>

      {/* Active Stage Live Inspection Readout */}
      <div className="border-t border-border bg-[#f4f7fb] px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="border border-[#005eb8] bg-[#005eb8] px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
              {activeStage.code}
            </span>
            <h3 className="font-heading text-sm font-bold text-foreground sm:text-base">
              {activeStage.name}
            </h3>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            STAGE 0{activeStage.step} / 06
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {activeStage.summary}
        </p>

        <div className="mt-3 grid gap-2 border-t border-border/80 pt-3 text-xs sm:grid-cols-3">
          <div>
            <span className="font-mono text-[10px] font-semibold text-foreground uppercase">
              IN:{" "}
            </span>
            <span className="text-muted-foreground">{activeStage.keyInput}</span>
          </div>
          <div>
            <span className="font-mono text-[10px] font-semibold text-[#005eb8] uppercase">
              OUT:{" "}
            </span>
            <span className="text-muted-foreground">{activeStage.keyOutput}</span>
          </div>
          <div>
            <span className="font-mono text-[10px] font-semibold text-foreground uppercase">
              SCR IMPACT:{" "}
            </span>
            <span className="text-muted-foreground">{activeStage.whyItMatters}</span>
          </div>
        </div>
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
