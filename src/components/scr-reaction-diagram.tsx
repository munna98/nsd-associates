"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { siteConfig } from "@/site.config";
import { cn } from "@/lib/utils";

/**
 * Animated CAD-style SVG schematic showing how AdBlue / DEF cuts diesel NOx pollution
 * inside a Selective Catalytic Reduction (SCR) exhaust system.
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
          FIG 0.1 — HOW ADBLUE / DEF NEUTRALISES DIESEL NOx POLLUTION (SCR)
        </span>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
            REACTION: NOx + NH₃ → N₂ + H₂O
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? "Pause SCR reaction cycle" : "Play SCR reaction cycle"}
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

      {/* Desktop / Tablet schematic */}
      <div className="hidden overflow-x-auto p-6 pb-4 md:block">
        <svg
          viewBox="0 0 1000 230"
          role="img"
          aria-label="Schematic of AdBlue DEF injection into a diesel SCR exhaust system converting NOx into harmless nitrogen and water vapour"
          className="h-auto w-full min-w-[760px]"
        >
          <defs>
            <marker
              id="scr-arrow-amber"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309" />
            </marker>
            <marker
              id="scr-arrow-blue"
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

          <rect
            x="1"
            y="1"
            width="998"
            height="228"
            fill="#faf9f5"
            stroke="#d5dce4"
            strokeWidth="1"
          />

          {/* Top DEF Tank + Injector Assembly (SCR-02) */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect SCR-02: Precision DEF Injection"
            onClick={() => handleSelect(1)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleSelect(1);
              }
            }}
            style={{ cursor: "pointer" }}
          >
            <rect
              x="292"
              y="16"
              width="176"
              height="44"
              fill={activeIndex === 1 ? "#dbeafe" : "#eaf2fa"}
              stroke="#005eb8"
              strokeWidth={activeIndex === 1 ? "1.75" : "1.2"}
            />
            <text
              x="380"
              y="34"
              textAnchor="middle"
              fontSize="10.5"
              fontFamily="ui-monospace, monospace"
              fill="#005eb8"
              fontWeight="700"
            >
              DEF TANK (32.5% UREA)
            </text>
            <text
              x="380"
              y="49"
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="ui-monospace, monospace"
              fill="#0f1d2e"
            >
              DOSING INJECTOR ↓
            </text>
            <line
              x1="380"
              y1="60"
              x2="380"
              y2="108"
              stroke="#005eb8"
              strokeWidth="1.75"
              className="anim-flow"
              markerEnd="url(#scr-arrow-blue)"
            />
            {/* Spray mist particles into exhaust pipe */}
            <circle cx="375" cy="116" r="2" fill="#005eb8" className="anim-prill-1" />
            <circle cx="380" cy="114" r="2" fill="#005eb8" className="anim-prill-2" />
            <circle cx="385" cy="116" r="2" fill="#005eb8" className="anim-prill-3" />
          </g>

          {/* 01: Diesel Engine Exhaust Inlet (SCR-01) */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect SCR-01: Diesel Exhaust NOx"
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
              x="24"
              y="96"
              width="180"
              height="84"
              fill={activeIndex === 0 ? "#fffbeb" : "#ffffff"}
              stroke={activeIndex === 0 ? "#b45309" : "#0f1d2e"}
              strokeWidth={activeIndex === 0 ? "1.75" : "1.25"}
            />
            <rect
              x="24"
              y="96"
              width="180"
              height="22"
              fill={activeIndex === 0 ? "#b45309" : "#0f1d2e"}
            />
            <text
              x="34"
              y="111"
              fontSize="10.5"
              fontFamily="ui-monospace, monospace"
              fill="#ffffff"
              fontWeight="600"
            >
              SCR-01 · ENGINE OUT
            </text>
            <text
              x="114"
              y="142"
              textAnchor="middle"
              fontSize="12.5"
              fontFamily="system-ui, sans-serif"
              fill="#0f1d2e"
              fontWeight="700"
            >
              Hot Exhaust + NOx
            </text>
            <text
              x="114"
              y="162"
              textAnchor="middle"
              fontSize="10"
              fontFamily="ui-monospace, monospace"
              fill="#b45309"
              fontWeight="600"
            >
              TOXIC NITROGEN OXIDES
            </text>
          </g>

          {/* Pipe 1 -> 2 */}
          <line
            x1="204"
            y1="138"
            x2="286"
            y2="138"
            stroke="#b45309"
            strokeWidth="2.2"
            className="anim-flow"
            markerEnd="url(#scr-arrow-amber)"
          />

          {/* 02: Mixing & Hydrolysis Pipe (SCR-02) */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect SCR-02: Urea Hydrolysis Pipe"
            onClick={() => handleSelect(1)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleSelect(1);
              }
            }}
            style={{ cursor: "pointer" }}
          >
            <rect
              x="292"
              y="112"
              width="176"
              height="52"
              fill={activeIndex === 1 ? "#f4f8fd" : "#ffffff"}
              stroke={activeIndex === 1 ? "#005eb8" : "#0f1d2e"}
              strokeWidth={activeIndex === 1 ? "1.75" : "1.25"}
            />
            <text
              x="380"
              y="135"
              textAnchor="middle"
              fontSize="11.5"
              fontFamily="system-ui, sans-serif"
              fill="#0f1d2e"
              fontWeight="700"
            >
              SCR-02 · Mixing Zone
            </text>
            <text
              x="380"
              y="152"
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="ui-monospace, monospace"
              fill="#005eb8"
            >
              UREA → AMMONIA (NH₃)
            </text>
          </g>

          {/* Pipe 2 -> 3 */}
          <line
            x1="468"
            y1="138"
            x2="536"
            y2="138"
            stroke="#005eb8"
            strokeWidth="2.2"
            className="anim-flow"
            markerEnd="url(#scr-arrow-blue)"
          />

          {/* 03: SCR Catalyst Chamber (SCR-03) */}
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
            <rect
              x="542"
              y="88"
              width="192"
              height="100"
              fill={activeIndex === 2 ? "#f4f8fd" : "#ffffff"}
              stroke={activeIndex === 2 ? "#005eb8" : "#0f1d2e"}
              strokeWidth={activeIndex === 2 ? "1.75" : "1.25"}
            />
            <rect
              x="542"
              y="88"
              width="192"
              height="22"
              fill={activeIndex === 2 ? "#005eb8" : "#0f1d2e"}
            />
            <text
              x="552"
              y="103"
              fontSize="10.5"
              fontFamily="ui-monospace, monospace"
              fill="#ffffff"
              fontWeight="600"
            >
              SCR-03 · CATALYST CORE
            </text>

            {/* Ceramic honeycomb mesh */}
            <rect
              x="560"
              y="118"
              width="156"
              height="34"
              fill="#eaf2fa"
              stroke="#005eb8"
              strokeWidth="1"
              className="anim-pulse-soft"
            />
            <line x1="590" y1="118" x2="590" y2="152" stroke="#93c5fd" strokeWidth="1" />
            <line x1="620" y1="118" x2="620" y2="152" stroke="#93c5fd" strokeWidth="1" />
            <line x1="650" y1="118" x2="650" y2="152" stroke="#93c5fd" strokeWidth="1" />
            <line x1="680" y1="118" x2="680" y2="152" stroke="#93c5fd" strokeWidth="1" />
            <text
              x="638"
              y="139"
              textAnchor="middle"
              fontSize="10"
              fontFamily="ui-monospace, monospace"
              fill="#005eb8"
              fontWeight="700"
            >
              NOx + NH₃ REACTION
            </text>
            <text
              x="638"
              y="173"
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="ui-monospace, monospace"
              fill="#46576c"
            >
              SELECTIVE CATALYTIC REDUCTION
            </text>
          </g>

          {/* Pipe 3 -> 4 */}
          <line
            x1="734"
            y1="138"
            x2="792"
            y2="138"
            stroke="#005eb8"
            strokeWidth="2.2"
            className="anim-flow"
            markerEnd="url(#scr-arrow-blue)"
          />

          {/* 04: Clean Exhaust Out (SCR-04) */}
          <g
            role="button"
            tabIndex={0}
            aria-label="Inspect SCR-04: Clean Exhaust Outlet"
            onClick={() => handleSelect(3)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleSelect(3);
              }
            }}
            style={{ cursor: "pointer" }}
          >
            <rect
              x="798"
              y="96"
              width="178"
              height="84"
              fill={activeIndex === 3 ? "#f4f8fd" : "#ffffff"}
              stroke={activeIndex === 3 ? "#005eb8" : "#0f1d2e"}
              strokeWidth={activeIndex === 3 ? "1.75" : "1.25"}
            />
            <rect
              x="798"
              y="96"
              width="178"
              height="22"
              fill={activeIndex === 3 ? "#005eb8" : "#0f1d2e"}
            />
            <text
              x="808"
              y="111"
              fontSize="10.5"
              fontFamily="ui-monospace, monospace"
              fill="#ffffff"
              fontWeight="600"
            >
              SCR-04 · TAILPIPE OUT
            </text>
            <text
              x="887"
              y="142"
              textAnchor="middle"
              fontSize="12.5"
              fontFamily="system-ui, sans-serif"
              fill="#0f1d2e"
              fontWeight="700"
            >
              Nitrogen + Water
            </text>
            <text
              x="887"
              y="162"
              textAnchor="middle"
              fontSize="10"
              fontFamily="ui-monospace, monospace"
              fill="#005eb8"
              fontWeight="600"
            >
              HARMLESS N₂ + H₂O VAPOUR
            </text>
          </g>

          <text
            x="24"
            y="214"
            fontSize="10.5"
            fontFamily="ui-monospace, monospace"
            fill="#46576c"
          >
            CLICK ANY ZONE TO INSPECT · DEF IS CONSUMED CONTINUOUSLY WHENEVER SCR DIESEL ENGINES RUN
          </text>
        </svg>
      </div>

      {/* Mobile clean vertical list */}
      <div className="divide-y divide-border md:hidden">
        {steps.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => handleSelect(idx)}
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
                {item.code}
              </span>
              <div>
                <h3 className="font-heading text-sm font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{item.detail}</p>
              </div>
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
