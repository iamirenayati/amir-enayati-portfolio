import type { ArchitectureDiagramType } from '../../types/portfolio';

interface ArchitectureSchematicProps {
  type: ArchitectureDiagramType;
  title: string;
}

/**
 * Bespoke system-architecture schematic plate for each flagship prototype.
 * Clearly labeled as a system-flow schematic (never a fabricated UI screenshot).
 */
export function ArchitectureSchematic({
  type,
  title,
}: ArchitectureSchematicProps) {
  return (
    <figure className="relative overflow-hidden border border-white/[0.1] bg-[#0B0B11] p-5 sm:p-6">
      {/* Subtle architectural corner marks */}
      <span aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 h-2 w-2 border-l border-t border-white/20" />
      <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 h-2 w-2 border-r border-t border-white/20" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 h-2 w-2 border-b border-l border-white/20" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-2 w-2 border-b border-r border-white/20" />

      <div className="mb-4 flex items-center justify-between border-b border-white/[0.07] pb-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-500">
        <span>System Architecture · {title}</span>
        <span className="text-[#8B5CF6]">Prototype Schematic</span>
      </div>

      {type === 'omnichannel' ? (
        <svg
          viewBox="0 0 520 230"
          role="img"
          aria-label="SupportPilot AI architecture schematic: Web, Telegram, and Instagram flows enter an Agentic RAG and Tool Calling router with policy grounding, order lookup, and human handoff."
          className="w-full"
        >
          {/* Channels */}
          {['Web Chat', 'Telegram', 'Instagram'].map((label, idx) => {
            const y = 26 + idx * 66;
            return (
              <g key={label}>
                <rect x="14" y={y} width="108" height="42" fill="#050508" stroke="rgba(255,255,255,0.16)" />
                <text x="68" y={y + 25} textAnchor="middle" fill="#F3F3F7" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  {label}
                </text>
                <line x1="122" y1={y + 21} x2="176" y2="113" stroke="rgba(139,92,246,0.5)" strokeWidth="1.2" />
              </g>
            );
          })}

          {/* Core Agentic Router */}
          <rect x="176" y="64" width="156" height="98" fill="#101018" stroke="#8B5CF6" strokeWidth="1.3" />
          <text x="254" y="96" textAnchor="middle" fill="#8B5CF6" fontSize="10" fontFamily="JetBrains Mono, monospace">
            PERSIAN-FIRST AGENT
          </text>
          <text x="254" y="117" textAnchor="middle" fill="#F3F3F7" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Policy RAG + Tools
          </text>
          <text x="254" y="138" textAnchor="middle" fill="#A4A4B3" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Simulated Flows
          </text>

          {/* Downstream */}
          <line x1="332" y1="92" x2="386" y2="56" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          <line x1="332" y1="132" x2="386" y2="168" stroke="rgba(139,92,246,0.65)" strokeWidth="1.2" />

          <rect x="386" y="30" width="120" height="52" fill="#050508" stroke="rgba(255,255,255,0.16)" />
          <text x="446" y="53" textAnchor="middle" fill="#F3F3F7" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Order Lookup
          </text>
          <text x="446" y="70" textAnchor="middle" fill="#A4A4B3" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Tool Execution
          </text>

          <rect x="386" y="142" width="120" height="52" fill="#050508" stroke="rgba(139,92,246,0.45)" />
          <text x="446" y="165" textAnchor="middle" fill="#F3F3F7" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Human Handoff
          </text>
          <text x="446" y="182" textAnchor="middle" fill="#A78BFA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Unified Inbox
          </text>
        </svg>
      ) : null}

      {type === 'text-to-sql' ? (
        <svg
          viewBox="0 0 520 230"
          role="img"
          aria-label="DataPilot AI architecture schematic: Natural-language question flows through Schema Context, Text-to-SQL synthesis, Read-Only SQL Safety Validator, and Interactive BI Charts."
          className="w-full"
        >
          {/* Pipeline steps */}
          <rect x="16" y="76" width="104" height="74" fill="#050508" stroke="rgba(255,255,255,0.16)" />
          <text x="68" y="108" textAnchor="middle" fill="#F3F3F7" fontSize="11" fontFamily="JetBrains Mono, monospace">
            NL Query
          </text>
          <text x="68" y="128" textAnchor="middle" fill="#A4A4B3" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Retail / Logistics
          </text>

          <line x1="120" y1="113" x2="152" y2="113" stroke="rgba(139,92,246,0.6)" strokeWidth="1.2" />

          <rect x="152" y="42" width="136" height="142" fill="#101018" stroke="#8B5CF6" strokeWidth="1.3" />
          <text x="220" y="74" textAnchor="middle" fill="#8B5CF6" fontSize="10" fontFamily="JetBrains Mono, monospace">
            TEXT-TO-SQL ENGINE
          </text>
          <rect x="168" y="88" width="104" height="34" fill="#050508" stroke="rgba(255,255,255,0.12)" />
          <text x="220" y="109" textAnchor="middle" fill="#F3F3F7" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            Schema-Aware
          </text>
          <rect x="168" y="132" width="104" height="36" fill="#050508" stroke="rgba(16,185,129,0.45)" />
          <text x="220" y="154" textAnchor="middle" fill="#6EE7B7" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            Read-Only Guard
          </text>

          <line x1="288" y1="113" x2="326" y2="113" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />

          <rect x="326" y="42" width="176" height="142" fill="#050508" stroke="rgba(255,255,255,0.16)" />
          <text x="414" y="68" textAnchor="middle" fill="#A4A4B3" fontSize="10" fontFamily="JetBrains Mono, monospace">
            SYNTHETIC BI OUTPUT
          </text>
          {/* Minimalist bar chart graphic */}
          <rect x="352" y="128" width="18" height="32" fill="rgba(255,255,255,0.16)" />
          <rect x="380" y="110" width="18" height="50" fill="rgba(139,92,246,0.55)" />
          <rect x="408" y="92" width="18" height="68" fill="#8B5CF6" />
          <rect x="436" y="104" width="18" height="56" fill="rgba(243,243,247,0.7)" />
          <rect x="464" y="84" width="18" height="76" fill="rgba(139,92,246,0.85)" />
        </svg>
      ) : null}

      {type === 'local-mcp' ? (
        <svg
          viewBox="0 0 520 230"
          role="img"
          aria-label="DASTA architecture schematic: Local audio stays inside an on-device privacy boundary for transcription and summarization, connecting outward via MCP to calendar and reminder tools."
          className="w-full"
        >
          {/* Privacy boundary */}
          <rect
            x="16"
            y="24"
            width="284"
            height="180"
            fill="#101018"
            stroke="rgba(139,92,246,0.55)"
            strokeDasharray="5 4"
          />
          <text x="32" y="46" fill="#A78BFA" fontSize="10" fontFamily="JetBrains Mono, monospace">
            ON-DEVICE PRIVACY BOUNDARY
          </text>

          <rect x="34" y="68" width="110" height="52" fill="#050508" stroke="rgba(255,255,255,0.16)" />
          <text x="89" y="92" textAnchor="middle" fill="#F3F3F7" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            Local Audio
          </text>
          <text x="89" y="108" textAnchor="middle" fill="#A4A4B3" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Transcription
          </text>

          <line x1="144" y1="94" x2="170" y2="94" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />

          <rect x="170" y="68" width="112" height="52" fill="#050508" stroke="rgba(255,255,255,0.16)" />
          <text x="226" y="92" textAnchor="middle" fill="#F3F3F7" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            Local LLM
          </text>
          <text x="226" y="108" textAnchor="middle" fill="#A4A4B3" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Summarization
          </text>

          <rect x="34" y="140" width="248" height="44" fill="#050508" stroke="rgba(255,255,255,0.12)" />
          <text x="158" y="166" textAnchor="middle" fill="#A4A4B3" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Desktop Prototype · Local Inference
          </text>

          {/* MCP Bridge */}
          <line x1="282" y1="94" x2="348" y2="94" stroke="#8B5CF6" strokeWidth="1.4" />
          <rect x="316" y="76" width="52" height="36" fill="#050508" stroke="#8B5CF6" />
          <text x="342" y="98" textAnchor="middle" fill="#F3F3F7" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            MCP
          </text>

          <line x1="368" y1="94" x2="398" y2="62" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          <line x1="368" y1="94" x2="398" y2="148" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />

          <rect x="398" y="36" width="108" height="52" fill="#050508" stroke="rgba(255,255,255,0.16)" />
          <text x="452" y="66" textAnchor="middle" fill="#F3F3F7" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Calendar
          </text>

          <rect x="398" y="124" width="108" height="52" fill="#050508" stroke="rgba(255,255,255,0.16)" />
          <text x="452" y="154" textAnchor="middle" fill="#F3F3F7" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Reminders
          </text>
        </svg>
      ) : null}
    </figure>
  );
}
