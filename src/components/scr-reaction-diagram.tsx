"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { siteConfig } from "@/site.config";
import { cn } from "@/lib/utils";

/**
 * Animated CAD-style commercial diesel truck elevation & SCR exhaust cutaway.
 * Visualises how AdBlue / DEF turns toxic NOx exhaust into harmless N₂ + H₂O vapour.
 * Pure CSS/SVG animations, zero external JS animation libraries.
 */
export function ScrReactionDiagram({
  showDetailsLink = true,
}: {
  showDetailsLink?: boolean;
}) {
  const steps = siteConfig.whyAdBlue.scrSteps;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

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
    <div className="border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary/60 px-4 py-2.5">
        <span className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
          FIG 0.1 — DIESEL VEHICLE SCR EXHAUST CUTAWAY (NOx → N₂ + H₂O)
        </span>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
            LIVE CUTAWAY: ENGINE → DEF DOSING → SCR CATALYST → CLEAN VAPOUR
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={
              isPlaying ? "Pause vehicle emission animation" : "Play vehicle emission animation"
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

      {/* Vehicle Cutaway SVG (visible across mobile, tablet, and desktop) */}
      <div className="overflow-x-auto bg-[#faf9f5] p-4 sm:p-6">
        <svg
          viewBox="0 0 940 295"
          role="img"
          aria-label="Cutaway diagram of a diesel truck showing hot NOx exhaust leaving the engine, 32.5% AdBlue DEF dosing from the blue tank, catalytic conversion in the SCR chamber, and clean nitrogen and water vapour exiting the tailpipe"
          className="h-auto w-full min-w-[640px]"
        >
          <defs>
            <marker
              id="veh-arrow-amber"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309" />
            </marker>
            <marker
              id="veh-arrow-blue"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5.5"
              markerHeight="5.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#005eb8" />
            </marker>
          </defs>

          {/* Subtle blueprint background */}
          <rect
            x="1"
            y="1"
            width="938"
            height="293"
            fill="#faf9f5"
            stroke="#d5dce4"
            strokeWidth="1"
          />

          {/* Road / Ground Datum Line */}
          <line
            x1="28"
            y1="256"
            x2="912"
            y2="256"
            stroke="#0f1d2e"
            strokeWidth="1.5"
          />
          <line
            x1="28"
            y1="262"
            x2="912"
            y2="262"
            stroke="#cbd5e1"
            strokeWidth="1"
            strokeDasharray="10 8"
          />

          {/* ================= TRUCK BODY SILHOUETTE ================= */}
          {/* Cargo Box Body (translucent cutaway so under-chassis & tank stand out) */}
          <rect
            x="270"
            y="42"
            width="486"
            height="142"
            fill="#ffffff"
            fillOpacity="0.65"
            stroke="#94a3b8"
            strokeWidth="1.4"
          />
          {/* Cargo vertical rib lines */}
          <line x1="365" y1="42" x2="365" y2="184" stroke="#e2e8f0" strokeWidth="1" />
          <line x1="465" y1="42" x2="465" y2="184" stroke="#e2e8f0" strokeWidth="1" />
          <line x1="565" y1="42" x2="565" y2="184" stroke="#e2e8f0" strokeWidth="1" />
          <line x1="665" y1="42" x2="665" y2="184" stroke="#e2e8f0" strokeWidth="1" />
          <text
            x="513"
            y="72"
            textAnchor="middle"
            fontSize="11"
            fontFamily="ui-monospace, monospace"
            fill="#64748b"
            letterSpacing="2"
          >
            COMMERCIAL SCR DIESEL VEHICLE · CHASSIS CUTAWAY
          </text>

          {/* Chassis Frame Rail */}
          <rect
            x="92"
            y="184"
            width="672"
            height="11"
            fill="#cbd5e1"
            stroke="#46576c"
            strokeWidth="1"
          />

          {/* Truck Cab */}
          <path
            d="M 88 214 L 88 148 L 112 82 L 246 82 L 256 184 L 256 214 L 210 214 A 34 34 0 0 0 138 214 Z"
            fill="#ffffff"
            stroke="#0f1d2e"
            strokeWidth="1.75"
          />
          {/* Cab Windshield */}
          <polygon
            points="96,144 118,90 162,90 162,144"
            fill="#eaf2fa"
            stroke="#0f1d2e"
            strokeWidth="1.2"
          />
          {/* Cab Side Window */}
          <rect
            x="172"
            y="92"
            width="58"
            height="50"
            fill="#eaf2fa"
            stroke="#0f1d2e"
            strokeWidth="1.2"
          />
          {/* Headlight & Front Grille */}
          <rect x="88" y="176" width="12" height="14" fill="#fef3c7" stroke="#0f1d2e" strokeWidth="1" />
          <line x1="88" y1="158" x2="112" y2="158" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="88" y1="165" x2="112" y2="165" stroke="#94a3b8" strokeWidth="1.2" />

          {/* Front Wheel */}
          <g>
            <circle cx="174" cy="224" r="31" fill="#0f1d2e" />
            <circle cx="174" cy="224" r="17" fill="#e2e8f0" stroke="#0f1d2e" strokeWidth="1.2" />
            <circle cx="174" cy="224" r="5" fill="#0f1d2e" />
          </g>

          {/* Rear Dual Wheels */}
          {[614, 686].map((wx) => (
            <g key={wx}>
              <circle cx={wx} cy="224" r="31" fill="#0f1d2e" />
              <circle cx={wx} cy="224" r="17" fill="#e2e8f0" stroke="#0f1d2e" strokeWidth="1.2" />
              <circle cx={wx} cy="224" r="5" fill="#0f1d2e" />
            </g>
          ))}

          {/* ================= STAGE 01: DIESEL ENGINE & RAW NOx ================= */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect SCR-01: Diesel Engine Exhaust NOx"
            onClick={() => handleSelect(0)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleSelect(0);
              }
            }}
            style={{ cursor: "pointer" }}
          >
            {/* Engine Block inside cab */}
            <rect
              x="160"
              y="152"
              width="66"
              height="40"
              rx="2"
              fill={activeIndex === 0 ? "#fef3c7" : "#f1efe7"}
              stroke={activeIndex === 0 ? "#b45309" : "#0f1d2e"}
              strokeWidth={activeIndex === 0 ? "2" : "1.4"}
            />
            <text
              x="193"
              y="170"
              textAnchor="middle"
              fontSize="9"
              fontFamily="ui-monospace, monospace"
              fill="#0f1d2e"
              fontWeight="700"
            >
              DIESEL
            </text>
            <text
              x="193"
              y="182"
              textAnchor="middle"
              fontSize="8.5"
              fontFamily="ui-monospace, monospace"
              fill="#b45309"
              fontWeight="700"
            >
              ENGINE
            </text>

            {/* Exhaust Manifold Pipe from Engine to Mixing Zone */}
            <path
              d="M 226 178 L 246 178 L 246 212 L 336 212"
              fill="none"
              stroke="#46576c"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 226 178 L 246 178 L 246 212 L 336 212"
              fill="none"
              stroke="#b45309"
              strokeWidth="3"
              className="anim-flow"
            />
            {/* Moving NOx particles inside pre-catalyst pipe */}
            <circle cx="256" cy="212" r="2.6" fill="#92400e" className="anim-nox-1" />
            <circle cx="256" cy="212" r="2.2" fill="#b45309" className="anim-nox-2" />
            <circle cx="256" cy="212" r="2.4" fill="#78350f" className="anim-nox-3" />

            {/* Top Callout 01 */}
            <line x1="193" y1="152" x2="193" y2="54" stroke="#b45309" strokeWidth="1" strokeDasharray="3 2" />
            <rect
              x="98"
              y="16"
              width="156"
              height="38"
              fill={activeIndex === 0 ? "#fef3c7" : "#ffffff"}
              stroke={activeIndex === 0 ? "#b45309" : "#0f1d2e"}
              strokeWidth={activeIndex === 0 ? "1.6" : "1.1"}
            />
            <text x="176" y="32" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#b45309" fontWeight="700">
              01 · RAW EXHAUST (NOx)
            </text>
            <text x="176" y="45" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#46576c">
              HOT GAS FROM ENGINE
            </text>
          </g>

          {/* ================= STAGE 02: DEF TANK & DOSING INJECTOR ================= */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect SCR-02: AdBlue DEF Tank and Dosing Injector"
            onClick={() => handleSelect(1)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleSelect(1);
              }
            }}
            style={{ cursor: "pointer" }}
          >
            {/* Chassis-mounted Blue DEF Tank */}
            <rect
              x="294"
              y="128"
              width="66"
              height="48"
              rx="3"
              fill="#ffffff"
              stroke={activeIndex === 1 ? "#005eb8" : "#0f1d2e"}
              strokeWidth={activeIndex === 1 ? "2" : "1.5"}
            />
            <rect
              x="297"
              y="144"
              width="60"
              height="29"
              fill="#93c5fd"
              fillOpacity="0.65"
              className="anim-tank-level"
            />
            {/* Blue Tank Cap */}
            <rect x="304" y="122" width="14" height="6" fill="#005eb8" />
            <text
              x="327"
              y="149"
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="ui-monospace, monospace"
              fill="#0f1d2e"
              fontWeight="700"
            >
              DEF
            </text>
            <text
              x="327"
              y="162"
              textAnchor="middle"
              fontSize="8"
              fontFamily="ui-monospace, monospace"
              fill="#005eb8"
              fontWeight="700"
            >
              32.5%
            </text>

            {/* Dosing Line to Injector */}
            <path
              d="M 360 156 L 392 156 L 392 198"
              fill="none"
              stroke="#005eb8"
              strokeWidth="2.2"
              className="anim-flow"
              markerEnd="url(#veh-arrow-blue)"
            />

            {/* Mixing Pipe Section */}
            <rect
              x="336"
              y="204"
              width="124"
              height="16"
              fill="#f1efe7"
              stroke="#46576c"
              strokeWidth="1.2"
            />
            {/* Injector Nozzle */}
            <rect x="386" y="197" width="12" height="9" fill="#005eb8" />
            {/* Fine Urea Spray Mist inside mixing pipe */}
            <circle cx="388" cy="208" r="1.8" fill="#005eb8" className="anim-prill-1" />
            <circle cx="392" cy="207" r="2" fill="#005eb8" className="anim-prill-2" />
            <circle cx="396" cy="208" r="1.8" fill="#005eb8" className="anim-prill-3" />

            {/* Top Callout 02 */}
            <line x1="342" y1="128" x2="342" y2="54" stroke="#005eb8" strokeWidth="1" strokeDasharray="3 2" />
            <rect
              x="278"
              y="16"
              width="156"
              height="38"
              fill={activeIndex === 1 ? "#eaf2fa" : "#ffffff"}
              stroke={activeIndex === 1 ? "#005eb8" : "#0f1d2e"}
              strokeWidth={activeIndex === 1 ? "1.6" : "1.1"}
            />
            <text x="356" y="32" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
              02 · DEF TANK &amp; DOSING
            </text>
            <text x="356" y="45" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#46576c">
              SPRAYS 32.5% UREA MIST
            </text>
          </g>

          {/* ================= STAGE 03: SCR CATALYST MUFFLER ================= */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect SCR-03: SCR Catalyst Chamber"
            onClick={() => handleSelect(2)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleSelect(2);
              }
            }}
            style={{ cursor: "pointer" }}
          >
            {/* SCR Muffler Housing */}
            <rect
              x="460"
              y="190"
              width="112"
              height="44"
              rx="4"
              fill={activeIndex === 2 ? "#eaf2fa" : "#ffffff"}
              stroke={activeIndex === 2 ? "#005eb8" : "#0f1d2e"}
              strokeWidth={activeIndex === 2 ? "2" : "1.6"}
            />
            {/* Honeycomb ceramic catalyst block */}
            <rect
              x="472"
              y="197"
              width="88"
              height="30"
              fill="#dbeafe"
              stroke="#005eb8"
              strokeWidth="1"
              className="anim-pulse-soft"
            />
            <line x1="494" y1="197" x2="494" y2="227" stroke="#93c5fd" strokeWidth="1" />
            <line x1="516" y1="197" x2="516" y2="227" stroke="#93c5fd" strokeWidth="1" />
            <line x1="538" y1="197" x2="538" y2="227" stroke="#93c5fd" strokeWidth="1" />
            <text
              x="516"
              y="215"
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="ui-monospace, monospace"
              fill="#005eb8"
              fontWeight="700"
            >
              SCR CORE
            </text>

            {/* Top Callout 03 */}
            <line x1="516" y1="190" x2="516" y2="54" stroke="#005eb8" strokeWidth="1" strokeDasharray="3 2" />
            <rect
              x="456"
              y="16"
              width="156"
              height="38"
              fill={activeIndex === 2 ? "#eaf2fa" : "#ffffff"}
              stroke={activeIndex === 2 ? "#005eb8" : "#0f1d2e"}
              strokeWidth={activeIndex === 2 ? "1.6" : "1.1"}
            />
            <text x="534" y="32" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
              03 · SCR CATALYST
            </text>
            <text x="534" y="45" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#46576c">
              NOx + NH₃ REACTION
            </text>
          </g>

          {/* ================= STAGE 04: TAILPIPE & CLEAN VAPOUR ================= */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect SCR-04: Clean Tailpipe Nitrogen and Water Vapour"
            onClick={() => handleSelect(3)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleSelect(3);
              }
            }}
            style={{ cursor: "pointer" }}
          >
            {/* Clean Tailpipe extending past rear dual wheels */}
            <path
              d="M 572 212 L 774 212 L 792 202"
              fill="none"
              stroke="#46576c"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 572 212 L 774 212 L 792 202"
              fill="none"
              stroke="#005eb8"
              strokeWidth="2.8"
              className="anim-flow"
            />

            {/* Animated Clean Nitrogen + Water Vapour Plumes */}
            <g className="anim-vapour-1">
              <circle cx="808" cy="196" r="10" fill="#dbeafe" stroke="#005eb8" strokeWidth="1" />
              <circle cx="820" cy="191" r="7" fill="#eff6ff" />
            </g>
            <g className="anim-vapour-2">
              <circle cx="814" cy="192" r="11" fill="#dbeafe" stroke="#005eb8" strokeWidth="1" />
              <text
                x="814"
                y="195"
                textAnchor="middle"
                fontSize="7.5"
                fontFamily="ui-monospace, monospace"
                fill="#005eb8"
                fontWeight="700"
              >
                N₂
              </text>
            </g>
            <g className="anim-vapour-3">
              <circle cx="812" cy="198" r="11" fill="#eff6ff" stroke="#005eb8" strokeWidth="1" />
              <text
                x="812"
                y="201"
                textAnchor="middle"
                fontSize="7.5"
                fontFamily="ui-monospace, monospace"
                fill="#005eb8"
                fontWeight="700"
              >
                H₂O
              </text>
            </g>

            {/* Clean Outlet Badge */}
            <rect
              x="796"
              y="124"
              width="124"
              height="42"
              fill={activeIndex === 3 ? "#eaf2fa" : "#ffffff"}
              stroke={activeIndex === 3 ? "#005eb8" : "#0f1d2e"}
              strokeWidth={activeIndex === 3 ? "1.6" : "1.2"}
            />
            <text x="858" y="142" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
              CLEAN VAPOUR OUT
            </text>
            <text x="858" y="156" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#0f1d2e">
              HARMLESS N₂ + H₂O
            </text>

            {/* Top Callout 04 */}
            <line x1="782" y1="206" x2="782" y2="54" stroke="#005eb8" strokeWidth="1" strokeDasharray="3 2" />
            <rect
              x="656"
              y="16"
              width="172"
              height="38"
              fill={activeIndex === 3 ? "#eaf2fa" : "#ffffff"}
              stroke={activeIndex === 3 ? "#005eb8" : "#0f1d2e"}
              strokeWidth={activeIndex === 3 ? "1.6" : "1.1"}
            />
            <text x="742" y="32" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
              04 · TAILPIPE OUTLET
            </text>
            <text x="742" y="45" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#46576c">
              REDUCED NOx EMISSIONS
            </text>
          </g>

          <text
            x="28"
            y="282"
            fontSize="10"
            fontFamily="ui-monospace, monospace"
            fill="#46576c"
          >
            CLICK ANY CALLOUT (01–04) TO INSPECT · APPLIES TO SCR TRUCKS, BUSES, EXCAVATORS, TRACTORS &amp; GENSETS
          </text>
        </svg>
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

      {/* Live Step Readout */}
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
            REACTION STAGE 0{activeStep.step} / 04
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {activeStep.detail}
        </p>
      </div>

      {showDetailsLink && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-secondary/40 px-4 py-3 text-xs">
          <span className="text-muted-foreground">
            Every modern SCR truck, bus, excavator, and genset needs steady DEF supply.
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
