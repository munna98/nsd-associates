"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { siteConfig } from "@/site.config";
import { cn } from "@/lib/utils";

/**
 * Animated CAD-style side-by-side comparison of two passenger diesel cars:
 * - Case A: Diesel car WITHOUT AdBlue / DEF (emitting untreated NOx pollution)
 * - Case B: Diesel car WITH AdBlue / DEF + SCR (converting NOx into N₂ + H₂O vapour)
 * Pure CSS/SVG animations, zero external JS animation libraries.
 */
export function ScrReactionDiagram({
  showDetailsLink = true,
}: {
  showDetailsLink?: boolean;
}) {
  const steps = siteConfig.whyAdBlue.scrSteps;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isPlaying, steps.length]);

  const activeStep = steps[activeIndex];

  function handleSelect(idx: number) {
    setActiveIndex(idx);
    setIsPlaying(false);
  }

  return (
    <div className={cn("border border-border bg-card", !isPlaying && "anim-paused")}>
      {/* Top engineering bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary/60 px-4 py-2.5">
        <span className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
          FIG 0.1 — PASSENGER DIESEL CAR EMISSION COMPARISON: WITHOUT DEF vs. WITH DEF
        </span>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
            NOx POLLUTION VS. CLEAN N₂ + H₂O VAPOUR
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={
              isPlaying
                ? "Pause vehicle emission comparison animation"
                : "Play vehicle emission comparison animation"
            }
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

      {/* Side-by-side comparison grid */}
      <div className="grid gap-4 bg-[#faf9f5] p-4 sm:p-6 lg:grid-cols-2">
        {/* ================= CASE A: WITHOUT DEF (POLLUTION) ================= */}
        <div className="border border-amber-800/30 bg-card">
          <div className="flex items-center justify-between border-b border-amber-800/20 bg-amber-50 px-3.5 py-2">
            <span className="font-mono text-[11px] font-bold text-amber-950 uppercase">
              CASE A · DIESEL CAR WITHOUT DEF
            </span>
            <span className="border border-amber-700/40 bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-950">
              UNTREATED NOx
            </span>
          </div>

          <div className="p-3 sm:p-4">
            <svg
              viewBox="0 0 460 215"
              role="img"
              aria-label="Passenger diesel car without AdBlue DEF emitting dark NOx exhaust pollution from the tailpipe"
              className="h-auto w-full"
            >
              <rect
                x="1"
                y="1"
                width="458"
                height="213"
                fill="#fffdf7"
                stroke="#e5dcc5"
                strokeWidth="1"
              />

              {/* Road datum */}
              <line x1="16" y1="184" x2="444" y2="184" stroke="#0f1d2e" strokeWidth="1.4" />
              <line
                x1="16"
                y1="190"
                x2="444"
                y2="190"
                stroke="#cbd5e1"
                strokeWidth="1"
                strokeDasharray="8 6"
              />

              {/* Passenger Diesel Sedan/Crossover Silhouette (facing left) */}
              <path
                d="M 44 152 L 46 126 Q 48 114 66 110 L 116 102 L 154 68 Q 166 60 186 60 L 266 60 Q 288 60 304 76 L 332 104 L 348 112 Q 356 116 356 128 L 356 152 L 316 152 A 28 28 0 0 0 262 152 L 138 152 A 28 28 0 0 0 84 152 Z"
                fill="#ffffff"
                stroke="#0f1d2e"
                strokeWidth="1.6"
              />
              {/* Cabin Windows */}
              <polygon
                points="126,102 158,68 212,68 212,102"
                fill="#f1efe7"
                stroke="#0f1d2e"
                strokeWidth="1.1"
              />
              <polygon
                points="220,68 264,68 298,102 220,102"
                fill="#f1efe7"
                stroke="#0f1d2e"
                strokeWidth="1.1"
              />
              {/* Headlight & Taillamp */}
              <polygon points="46,120 62,118 58,128 45,128" fill="#fef3c7" stroke="#0f1d2e" strokeWidth="0.9" />
              <rect x="346" y="116" width="10" height="11" fill="#fecaca" stroke="#0f1d2e" strokeWidth="0.9" />

              {/* Wheels */}
              {[111, 289].map((wx) => (
                <g key={wx}>
                  <circle cx={wx} cy="160" r="24" fill="#0f1d2e" />
                  <circle cx={wx} cy="160" r="13" fill="#e2e8f0" stroke="#0f1d2e" strokeWidth="1.1" />
                  <circle cx={wx} cy="160" r="4" fill="#0f1d2e" />
                </g>
              ))}

              {/* Under-hood Diesel Engine */}
              <rect
                x="68"
                y="114"
                width="48"
                height="28"
                rx="2"
                fill="#fef3c7"
                stroke="#b45309"
                strokeWidth="1.3"
              />
              <text x="92" y="126" textAnchor="middle" fontSize="7.5" fontFamily="ui-monospace, monospace" fill="#0f1d2e" fontWeight="700">
                DIESEL
              </text>
              <text x="92" y="136" textAnchor="middle" fontSize="7" fontFamily="ui-monospace, monospace" fill="#b45309" fontWeight="700">
                ENGINE
              </text>

              {/* Bare straight exhaust pipe (NO DEF / NO SCR) */}
              <path
                d="M 116 132 L 136 132 L 146 156 L 366 156"
                fill="none"
                stroke="#46576c"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 116 132 L 136 132 L 146 156 L 366 156"
                fill="none"
                stroke="#b45309"
                strokeWidth="2.6"
                className="anim-flow"
              />

              {/* Moving raw NOx particles inside bare pipe */}
              <circle cx="160" cy="156" r="2.2" fill="#78350f" className="anim-nox-1" />
              <circle cx="215" cy="156" r="2.2" fill="#92400e" className="anim-nox-2" />
              <circle cx="270" cy="156" r="2.2" fill="#b45309" className="anim-nox-3" />

              {/* Missing SCR indicator */}
              <rect
                x="188"
                y="118"
                width="98"
                height="24"
                fill="#fffbeb"
                stroke="#b45309"
                strokeWidth="1"
                strokeDasharray="3 2"
              />
              <text x="237" y="133" textAnchor="middle" fontSize="8" fontFamily="ui-monospace, monospace" fill="#92400e" fontWeight="700">
                NO DEF / NO SCR
              </text>

              {/* Animated Dark NOx Pollution Smoke Plumes */}
              <g className="anim-vapour-1">
                <circle cx="378" cy="150" r="10" fill="#d6c7b2" stroke="#92400e" strokeWidth="1" />
                <text x="378" y="153" textAnchor="middle" fontSize="7" fontFamily="ui-monospace, monospace" fill="#78350f" fontWeight="700">
                  NOx
                </text>
              </g>
              <g className="anim-vapour-2">
                <circle cx="384" cy="146" r="11" fill="#cbb79b" stroke="#78350f" strokeWidth="1" />
                <text x="384" y="149" textAnchor="middle" fontSize="7" fontFamily="ui-monospace, monospace" fill="#78350f" fontWeight="700">
                  NOx
                </text>
              </g>
              <g className="anim-vapour-3">
                <circle cx="380" cy="152" r="9.5" fill="#e5d9c5" stroke="#b45309" strokeWidth="1" />
                <text x="380" y="155" textAnchor="middle" fontSize="6.8" fontFamily="ui-monospace, monospace" fill="#92400e" fontWeight="700">
                  SMOG
                </text>
              </g>

              {/* Pollution Label */}
              <rect x="334" y="72" width="112" height="34" fill="#fffbeb" stroke="#b45309" strokeWidth="1.2" />
              <text x="390" y="87" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#92400e" fontWeight="700">
                HIGH NOx OUTPUT
              </text>
              <text x="390" y="99" textAnchor="middle" fontSize="7.5" fontFamily="ui-monospace, monospace" fill="#78350f">
                AIR POLLUTION OUT
              </text>
            </svg>

            <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
              Without SCR and AdBlue / DEF, hot diesel exhaust discharges
              untreated nitrogen oxides (<strong className="text-foreground">NOx</strong>)
              directly into city air and highway corridors.
            </p>
          </div>
        </div>

        {/* ================= CASE B: WITH DEF + SCR (CLEAN VAPOUR) ================= */}
        <div className="border border-[#005eb8]/40 bg-card">
          <div className="flex items-center justify-between border-b border-[#005eb8]/20 bg-[#eaf2fa] px-3.5 py-2">
            <span className="font-mono text-[11px] font-bold text-[#0f1d2e] uppercase">
              CASE B · DIESEL CAR WITH ADBLUE / DEF
            </span>
            <span className="border border-[#005eb8] bg-[#005eb8] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
              NOx NEUTRALISED
            </span>
          </div>

          <div className="p-3 sm:p-4">
            <svg
              viewBox="0 0 460 215"
              role="img"
              aria-label="Passenger diesel car using AdBlue DEF with SCR catalyst converting NOx into clean nitrogen and water vapour"
              className="h-auto w-full"
            >
              <rect
                x="1"
                y="1"
                width="458"
                height="213"
                fill="#f8fbff"
                stroke="#cfe0f2"
                strokeWidth="1"
              />

              {/* Road datum */}
              <line x1="16" y1="184" x2="444" y2="184" stroke="#0f1d2e" strokeWidth="1.4" />
              <line
                x1="16"
                y1="190"
                x2="444"
                y2="190"
                stroke="#cbd5e1"
                strokeWidth="1"
                strokeDasharray="8 6"
              />

              {/* Passenger Diesel Sedan/Crossover Silhouette (facing left) */}
              <path
                d="M 44 152 L 46 126 Q 48 114 66 110 L 116 102 L 154 68 Q 166 60 186 60 L 266 60 Q 288 60 304 76 L 332 104 L 348 112 Q 356 116 356 128 L 356 152 L 316 152 A 28 28 0 0 0 262 152 L 138 152 A 28 28 0 0 0 84 152 Z"
                fill="#ffffff"
                stroke="#0f1d2e"
                strokeWidth="1.6"
              />
              {/* Cabin Windows */}
              <polygon
                points="126,102 158,68 212,68 212,102"
                fill="#eaf2fa"
                stroke="#0f1d2e"
                strokeWidth="1.1"
              />
              <polygon
                points="220,68 264,68 298,102 220,102"
                fill="#eaf2fa"
                stroke="#0f1d2e"
                strokeWidth="1.1"
              />
              {/* Headlight & Taillamp */}
              <polygon points="46,120 62,118 58,128 45,128" fill="#fef3c7" stroke="#0f1d2e" strokeWidth="0.9" />
              <rect x="346" y="116" width="10" height="11" fill="#fecaca" stroke="#0f1d2e" strokeWidth="0.9" />

              {/* Wheels */}
              {[111, 289].map((wx) => (
                <g key={wx}>
                  <circle cx={wx} cy="160" r="24" fill="#0f1d2e" />
                  <circle cx={wx} cy="160" r="13" fill="#e2e8f0" stroke="#0f1d2e" strokeWidth="1.1" />
                  <circle cx={wx} cy="160" r="4" fill="#0f1d2e" />
                </g>
              ))}

              {/* STAGE 01: Diesel Engine */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect SCR-01: Diesel Engine Exhaust"
                onClick={() => handleSelect(0)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(0);
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                <rect
                  x="68"
                  y="114"
                  width="48"
                  height="28"
                  rx="2"
                  fill={activeIndex === 0 ? "#fef3c7" : "#f1efe7"}
                  stroke={activeIndex === 0 ? "#b45309" : "#0f1d2e"}
                  strokeWidth={activeIndex === 0 ? "1.8" : "1.3"}
                />
                <text x="92" y="126" textAnchor="middle" fontSize="7.5" fontFamily="ui-monospace, monospace" fill="#0f1d2e" fontWeight="700">
                  DIESEL
                </text>
                <text x="92" y="136" textAnchor="middle" fontSize="7" fontFamily="ui-monospace, monospace" fill="#b45309" fontWeight="700">
                  01·NOx
                </text>

                {/* Pre-injector exhaust line */}
                <path
                  d="M 116 132 L 136 132 L 146 156 L 196 156"
                  fill="none"
                  stroke="#46576c"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 116 132 L 136 132 L 146 156 L 196 156"
                  fill="none"
                  stroke="#b45309"
                  strokeWidth="2.5"
                  className="anim-flow"
                />
              </g>

              {/* STAGE 02: Blue DEF Tank + Dosing Spray */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect SCR-02: Blue DEF Tank and Dosing Injector"
                onClick={() => handleSelect(1)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(1);
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                {/* Rear Under-trunk DEF Tank */}
                <rect
                  x="298"
                  y="110"
                  width="40"
                  height="28"
                  rx="2"
                  fill="#ffffff"
                  stroke={activeIndex === 1 ? "#005eb8" : "#0f1d2e"}
                  strokeWidth={activeIndex === 1 ? "1.8" : "1.3"}
                />
                <rect
                  x="300"
                  y="120"
                  width="36"
                  height="16"
                  fill="#93c5fd"
                  fillOpacity="0.7"
                  className="anim-tank-level"
                />
                <rect x="331" y="106" width="7" height="4" fill="#005eb8" />
                <text x="318" y="123" textAnchor="middle" fontSize="7" fontFamily="ui-monospace, monospace" fill="#0f1d2e" fontWeight="700">
                  DEF
                </text>
                <text x="318" y="133" textAnchor="middle" fontSize="6.5" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
                  32.5%
                </text>

                {/* Dosing supply line forward to injector */}
                <path
                  d="M 298 124 L 194 124 L 194 150"
                  fill="none"
                  stroke="#005eb8"
                  strokeWidth="2"
                  className="anim-flow"
                />
                {/* Injector nozzle */}
                <rect x="189" y="147" width="10" height="7" fill="#005eb8" />
                <circle cx="192" cy="156" r="1.5" fill="#005eb8" className="anim-prill-1" />
                <circle cx="195" cy="155" r="1.7" fill="#005eb8" className="anim-prill-2" />
                <circle cx="198" cy="156" r="1.5" fill="#005eb8" className="anim-prill-3" />
              </g>

              {/* STAGE 03: SCR Catalyst Core */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect SCR-03: SCR Catalyst Core"
                onClick={() => handleSelect(2)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(2);
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                <rect
                  x="204"
                  y="144"
                  width="54"
                  height="24"
                  rx="3"
                  fill={activeIndex === 2 ? "#eaf2fa" : "#ffffff"}
                  stroke={activeIndex === 2 ? "#005eb8" : "#0f1d2e"}
                  strokeWidth={activeIndex === 2 ? "1.8" : "1.4"}
                />
                <rect
                  x="209"
                  y="148"
                  width="44"
                  height="16"
                  fill="#dbeafe"
                  stroke="#005eb8"
                  strokeWidth="0.9"
                  className="anim-pulse-soft"
                />
                <text x="231" y="159" textAnchor="middle" fontSize="7.2" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
                  03·SCR
                </text>
              </g>

              {/* STAGE 04: Clean Tailpipe & N₂ + H₂O Vapour */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect SCR-04: Clean Nitrogen and Water Vapour Outlet"
                onClick={() => handleSelect(3)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(3);
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                <path
                  d="M 258 156 L 366 156"
                  fill="none"
                  stroke="#46576c"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d="M 258 156 L 366 156"
                  fill="none"
                  stroke="#005eb8"
                  strokeWidth="2.6"
                  className="anim-flow"
                />

                {/* Clean N₂ + H₂O Vapour Plumes */}
                <g className="anim-vapour-1">
                  <circle cx="378" cy="150" r="10" fill="#dbeafe" stroke="#005eb8" strokeWidth="1" />
                  <text x="378" y="153" textAnchor="middle" fontSize="7" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
                    N₂
                  </text>
                </g>
                <g className="anim-vapour-2">
                  <circle cx="384" cy="146" r="11" fill="#eff6ff" stroke="#005eb8" strokeWidth="1" />
                  <text x="384" y="149" textAnchor="middle" fontSize="7" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
                    H₂O
                  </text>
                </g>
                <g className="anim-vapour-3">
                  <circle cx="380" cy="152" r="9.5" fill="#dbeafe" stroke="#005eb8" strokeWidth="1" />
                  <text x="380" y="155" textAnchor="middle" fontSize="6.5" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
                    CLEAN
                  </text>
                </g>

                <rect x="334" y="72" width="112" height="34" fill="#eaf2fa" stroke="#005eb8" strokeWidth="1.2" />
                <text x="390" y="87" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
                  CLEAN VAPOUR OUT
                </text>
                <text x="390" y="99" textAnchor="middle" fontSize="7.5" fontFamily="ui-monospace, monospace" fill="#0f1d2e">
                  N₂ + H₂O ONLY
                </text>
              </g>
            </svg>

            <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
              With AdBlue / DEF injected ahead of the SCR catalyst, toxic NOx
              converts into harmless{" "}
              <strong className="text-foreground">nitrogen (N₂)</strong> and{" "}
              <strong className="text-foreground">water vapour (H₂O)</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* 4-Stage Selector Tabs */}
      <div className="grid grid-cols-2 border-t border-border sm:grid-cols-4">
        {steps.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => handleSelect(idx)}
              className={cn(
                "border-b border-r border-border px-3 py-2.5 text-left transition-colors last:border-r-0 sm:border-b-0",
                isActive ? "bg-[#eaf2fa]" : "bg-card hover:bg-muted/50"
              )}
            >
              <span
                className={cn(
                  "block font-mono text-[10px] font-semibold",
                  isActive ? "text-[#005eb8]" : "text-muted-foreground"
                )}
              >
                {item.code}
              </span>
              <span className="mt-0.5 block font-heading text-xs font-bold text-foreground">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Step Readout + Business Scope Insight */}
      <div className="border-t border-border bg-[#f4f7fb] px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="border border-[#005eb8] bg-[#005eb8] px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
              {activeStep.code}
            </span>
            <h3 className="font-heading text-sm font-bold text-foreground sm:text-base">
              {activeStep.title}
            </h3>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            CASE B MECHANISM · STAGE 0{activeStep.step} / 04
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {activeStep.detail}
        </p>
        <p className="mt-2 border-t border-border/70 pt-2 font-mono text-[11px] text-[#0f1d2e]">
          BUSINESS SCOPE: Every diesel passenger car, SUV, truck, and bus built with SCR requires continuous DEF refills — making local DEF manufacturing a recurring consumable business.
        </p>
      </div>

      {showDetailsLink && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-secondary/40 px-4 py-3 text-xs">
          <span className="text-muted-foreground">
            From passenger diesel cars to heavy highway fleets, DEF demand grows with every SCR engine.
          </span>
          <Link
            href="/why-adblue"
            className="font-mono font-semibold text-[#005eb8] underline underline-offset-4 hover:text-[#004b94]"
          >
            Explore AdBlue pollution impact &amp; business possibilities →
          </Link>
        </div>
      )}
    </div>
  );
}
