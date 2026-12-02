/**
 * Static CAD-style SVG schematic for each of the 6 DEF plant stages.
 */
export function StageSchematic({ step }: { step: number }) {
  return (
    <svg
      viewBox="0 0 280 140"
      role="img"
      aria-label={`Technical schematic for stage ${step}`}
      className="h-auto w-full border border-border bg-[#f4f7fb]"
    >
      {/* Blueprint border & grid lines */}
      <line x1="0" y1="35" x2="280" y2="35" stroke="#dbe4ee" strokeWidth="1" />
      <line x1="0" y1="70" x2="280" y2="70" stroke="#dbe4ee" strokeWidth="1" />
      <line x1="0" y1="105" x2="280" y2="105" stroke="#dbe4ee" strokeWidth="1" />
      <line x1="70" y1="0" x2="70" y2="140" stroke="#dbe4ee" strokeWidth="1" />
      <line x1="140" y1="0" x2="140" y2="140" stroke="#dbe4ee" strokeWidth="1" />
      <line x1="210" y1="0" x2="210" y2="140" stroke="#dbe4ee" strokeWidth="1" />

      {step === 1 && (
        <g>
          <text x="12" y="20" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
            STAGE 01 · RO + EDI TRAIN
          </text>
          <line x1="16" y1="74" x2="48" y2="74" stroke="#0f1d2e" strokeWidth="2" />
          <rect x="48" y="48" width="54" height="52" fill="#ffffff" stroke="#0f1d2e" strokeWidth="1.5" />
          <text x="75" y="78" textAnchor="middle" fontSize="10" fontFamily="ui-monospace, monospace" fill="#0f1d2e" fontWeight="700">
            PRE + RO
          </text>
          <line x1="102" y1="74" x2="138" y2="74" stroke="#005eb8" strokeWidth="2" />
          <rect x="138" y="48" width="54" height="52" fill="#eaf2fa" stroke="#005eb8" strokeWidth="1.5" />
          <text x="165" y="78" textAnchor="middle" fontSize="10" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
            EDI UNIT
          </text>
          <line x1="192" y1="74" x2="262" y2="74" stroke="#005eb8" strokeWidth="2" />
          <text x="230" y="65" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#0f1d2e">
            DM WATER
          </text>
        </g>
      )}

      {step === 2 && (
        <g>
          <text x="12" y="20" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
            STAGE 02 · DISSOLUTION VESSEL
          </text>
          <polygon points="118,28 162,28 150,46 130,46" fill="#eaf2fa" stroke="#005eb8" strokeWidth="1.3" />
          <text x="140" y="40" textAnchor="middle" fontSize="8" fontFamily="ui-monospace, monospace" fill="#0f1d2e">
            UREA
          </text>
          <rect x="92" y="48" width="96" height="66" rx="4" fill="#ffffff" stroke="#0f1d2e" strokeWidth="1.5" />
          <line x1="140" y1="48" x2="140" y2="96" stroke="#005eb8" strokeWidth="1.5" />
          <line x1="120" y1="96" x2="160" y2="96" stroke="#005eb8" strokeWidth="2.5" />
          <path d="M 102 104 Q 112 99 122 104 T 142 104 T 162 104" fill="none" stroke="#b45309" strokeWidth="1.3" />
          <text x="140" y="128" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#46576c">
            CONTROLLED HEATING + AGITATION
          </text>
        </g>
      )}

      {step === 3 && (
        <g>
          <text x="12" y="20" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
            STAGE 03 · HOMOGENISATION &amp; CHECK
          </text>
          <rect x="64" y="44" width="90" height="68" fill="#ffffff" stroke="#0f1d2e" strokeWidth="1.5" />
          <circle cx="109" cy="78" r="18" fill="#eaf2fa" stroke="#005eb8" strokeWidth="1.3" />
          <text x="109" y="81" textAnchor="middle" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
            32.5%
          </text>
          <line x1="154" y1="78" x2="196" y2="78" stroke="#005eb8" strokeWidth="2" />
          <rect x="196" y="54" width="60" height="48" fill="#ffffff" stroke="#0f1d2e" strokeWidth="1.3" />
          <text x="226" y="75" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#0f1d2e" fontWeight="700">
            RI / DENS
          </text>
          <text x="226" y="89" textAnchor="middle" fontSize="8" fontFamily="ui-monospace, monospace" fill="#46576c">
            VERIFY
          </text>
        </g>
      )}

      {step === 4 && (
        <g>
          <text x="12" y="20" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
            STAGE 04 · MULTI-STAGE FILTRATION
          </text>
          <line x1="22" y1="76" x2="66" y2="76" stroke="#0f1d2e" strokeWidth="2" />
          <rect x="66" y="46" width="44" height="60" fill="#ffffff" stroke="#0f1d2e" strokeWidth="1.5" />
          <line x1="88" y1="52" x2="88" y2="100" stroke="#005eb8" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="110" y1="76" x2="154" y2="76" stroke="#005eb8" strokeWidth="2" />
          <rect x="154" y="46" width="44" height="60" fill="#eaf2fa" stroke="#005eb8" strokeWidth="1.5" />
          <line x1="176" y1="52" x2="176" y2="100" stroke="#0f1d2e" strokeWidth="1.5" strokeDasharray="2 2" />
          <line x1="198" y1="76" x2="256" y2="76" stroke="#005eb8" strokeWidth="2" />
          <text x="140" y="126" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#46576c">
            COARSE + FINE POLISHING CARTRIDGES
          </text>
        </g>
      )}

      {step === 5 && (
        <g>
          <text x="12" y="20" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
            STAGE 05 · DEDICATED STORAGE
          </text>
          <rect x="52" y="42" width="76" height="74" rx="3" fill="#ffffff" stroke="#0f1d2e" strokeWidth="1.5" />
          <rect x="56" y="64" width="68" height="48" fill="#eaf2fa" />
          <text x="90" y="92" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
            TANK A
          </text>
          <rect x="152" y="42" width="76" height="74" rx="3" fill="#ffffff" stroke="#0f1d2e" strokeWidth="1.5" />
          <rect x="156" y="64" width="68" height="48" fill="#eaf2fa" />
          <text x="190" y="92" textAnchor="middle" fontSize="9" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
            TANK B
          </text>
          <text x="140" y="130" textAnchor="middle" fontSize="8.5" fontFamily="ui-monospace, monospace" fill="#46576c">
            SS316L / COMPATIBLE HDPE · BREATHER VENT
          </text>
        </g>
      )}

      {step === 6 && (
        <g>
          <text x="12" y="20" fontSize="9.5" fontFamily="ui-monospace, monospace" fill="#005eb8" fontWeight="700">
            STAGE 06 · FILLING &amp; DISPENSING
          </text>
          <line x1="24" y1="54" x2="246" y2="54" stroke="#0f1d2e" strokeWidth="2" />
          {[
            { x: 34, label: "CAN" },
            { x: 92, label: "BUCKET" },
            { x: 150, label: "BARREL" },
            { x: 208, label: "IBC" },
          ].map((pkg) => (
            <g key={pkg.label}>
              <line x1={pkg.x + 20} y1="54" x2={pkg.x + 20} y2="72" stroke="#005eb8" strokeWidth="1.5" />
              <rect x={pkg.x} y="72" width="40" height="40" fill="#ffffff" stroke="#0f1d2e" strokeWidth="1.4" />
              <text
                x={pkg.x + 20}
                y="96"
                textAnchor="middle"
                fontSize="8.5"
                fontFamily="ui-monospace, monospace"
                fill="#005eb8"
                fontWeight="700"
              >
                {pkg.label}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
