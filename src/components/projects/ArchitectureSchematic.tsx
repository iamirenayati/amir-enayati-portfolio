import { useLanguage } from '../../context/LanguageContext';
import type { ArchitectureDiagramType } from '../../types/portfolio';

interface ArchitectureSchematicProps {
  type: ArchitectureDiagramType;
  title: string;
}

/**
 * Bespoke system-architecture schematic plate using semantic CSS variables.
 * Crisp ink-and-terracotta blueprints with sharp readability across desktop and mobile.
 */
export function ArchitectureSchematic({
  type,
  title,
}: ArchitectureSchematicProps) {
  const { ui } = useLanguage();

  return (
    <figure className="relative overflow-hidden border border-input bg-sidebar p-5 shadow-[0_1px_2px_rgba(20,20,19,0.06)] sm:p-6">
      <span aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 border-l-2 border-t-2 border-card-foreground/45" />
      <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 h-2.5 w-2.5 border-r-2 border-t-2 border-card-foreground/45" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b-2 border-l-2 border-card-foreground/45" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b-2 border-r-2 border-card-foreground/45" />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 font-mono-tech text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
        <span>
          {ui.schematic.headerPrefix} · <span dir="ltr">{title}</span>
        </span>
        <span className="font-semibold text-primary">{ui.schematic.badge}</span>
      </div>

      <div dir="ltr">

      {type === 'omnichannel' ? (
        <svg
          viewBox="0 0 520 230"
          role="img"
          aria-label="SupportPilot AI architecture schematic: Web, Telegram, and Instagram flows enter an Agentic RAG and Tool Calling router with policy grounding, order lookup, and human handoff."
          className="w-full"
        >
          {['Web Chat', 'Telegram', 'Instagram'].map((label, idx) => {
            const y = 26 + idx * 66;
            return (
              <g key={label}>
                <rect x="12" y={y} width="112" height="44" fill="var(--popover)" stroke="var(--input)" strokeWidth="1.5" />
                <text x="68" y={y + 27} textAnchor="middle" fill="var(--card-foreground)" fontSize="12.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                  {label}
                </text>
                <line x1="124" y1={y + 22} x2="174" y2="114" stroke="var(--primary)" strokeOpacity="0.75" strokeWidth="1.6" />
              </g>
            );
          })}

          <rect x="174" y="62" width="160" height="104" fill="var(--popover)" stroke="var(--primary)" strokeWidth="2" />
          <text x="254" y="94" textAnchor="middle" fill="var(--primary)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            PERSIAN-FIRST AGENT
          </text>
          <text x="254" y="118" textAnchor="middle" fill="var(--card-foreground)" fontSize="13.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Policy RAG + Tools
          </text>
          <text x="254" y="142" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11" fontWeight="500" fontFamily="JetBrains Mono, monospace">
            Simulated Flows
          </text>

          <line x1="334" y1="92" x2="384" y2="56" stroke="var(--input)" strokeWidth="1.6" />
          <line x1="334" y1="132" x2="384" y2="168" stroke="var(--primary)" strokeWidth="1.6" />

          <rect x="384" y="28" width="124" height="56" fill="var(--popover)" stroke="var(--input)" strokeWidth="1.5" />
          <text x="446" y="53" textAnchor="middle" fill="var(--card-foreground)" fontSize="12.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            Order Lookup
          </text>
          <text x="446" y="72" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5" fontWeight="500" fontFamily="JetBrains Mono, monospace">
            Tool Execution
          </text>

          <rect x="384" y="140" width="124" height="56" fill="var(--popover)" stroke="var(--chart-2)" strokeWidth="1.8" />
          <text x="446" y="165" textAnchor="middle" fill="var(--card-foreground)" fontSize="12.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            Human Handoff
          </text>
          <text x="446" y="184" textAnchor="middle" fill="var(--primary)" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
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
          <rect x="14" y="74" width="108" height="78" fill="var(--popover)" stroke="var(--input)" strokeWidth="1.5" />
          <text x="68" y="108" textAnchor="middle" fill="var(--card-foreground)" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            NL Query
          </text>
          <text x="68" y="130" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5" fontWeight="500" fontFamily="JetBrains Mono, monospace">
            Retail / Logistics
          </text>

          <line x1="122" y1="113" x2="150" y2="113" stroke="var(--primary)" strokeWidth="1.6" />

          <rect x="150" y="40" width="142" height="146" fill="var(--popover)" stroke="var(--primary)" strokeWidth="2" />
          <text x="221" y="72" textAnchor="middle" fill="var(--primary)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            TEXT-TO-SQL ENGINE
          </text>
          <rect x="166" y="88" width="110" height="36" fill="var(--sidebar)" stroke="var(--input)" strokeWidth="1.2" />
          <text x="221" y="110" textAnchor="middle" fill="var(--card-foreground)" fontSize="11.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            Schema-Aware
          </text>
          <rect x="166" y="134" width="110" height="38" fill="var(--sidebar)" stroke="#059669" strokeWidth="1.6" />
          <text x="221" y="157" textAnchor="middle" fill="#047857" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            Read-Only Guard
          </text>

          <line x1="292" y1="113" x2="326" y2="113" stroke="var(--input)" strokeWidth="1.6" />

          <rect x="326" y="40" width="180" height="146" fill="var(--popover)" stroke="var(--input)" strokeWidth="1.5" />
          <text x="416" y="68" textAnchor="middle" fill="var(--foreground)" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            SYNTHETIC BI OUTPUT
          </text>
          <rect x="352" y="128" width="18" height="34" fill="var(--chart-3)" />
          <rect x="380" y="110" width="18" height="52" fill="var(--chart-2)" fillOpacity="0.78" />
          <rect x="408" y="92" width="18" height="70" fill="var(--primary)" />
          <rect x="436" y="104" width="18" height="58" fill="var(--card-foreground)" fillOpacity="0.82" />
          <rect x="464" y="84" width="18" height="78" fill="var(--chart-1)" />
        </svg>
      ) : null}

      {type === 'local-mcp' ? (
        <svg
          viewBox="0 0 520 230"
          role="img"
          aria-label="DASTA architecture schematic: Local audio stays inside an on-device privacy boundary for transcription and summarization, connecting outward via MCP to calendar and reminder tools."
          className="w-full"
        >
          <rect
            x="14"
            y="22"
            width="288"
            height="184"
            fill="var(--popover)"
            stroke="var(--primary)"
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />
          <text x="30" y="46" fill="var(--primary)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            ON-DEVICE PRIVACY BOUNDARY
          </text>

          <rect x="30" y="68" width="114" height="54" fill="var(--sidebar)" stroke="var(--input)" strokeWidth="1.3" />
          <text x="87" y="92" textAnchor="middle" fill="var(--card-foreground)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            Local Audio
          </text>
          <text x="87" y="110" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5" fontWeight="500" fontFamily="JetBrains Mono, monospace">
            Transcription
          </text>

          <line x1="144" y1="95" x2="170" y2="95" stroke="var(--input)" strokeWidth="1.5" />

          <rect x="170" y="68" width="114" height="54" fill="var(--sidebar)" stroke="var(--input)" strokeWidth="1.3" />
          <text x="227" y="92" textAnchor="middle" fill="var(--card-foreground)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            Local LLM
          </text>
          <text x="227" y="110" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5" fontWeight="500" fontFamily="JetBrains Mono, monospace">
            Summarization
          </text>

          <rect x="30" y="142" width="254" height="46" fill="var(--muted)" stroke="var(--input)" strokeWidth="1.2" />
          <text x="157" y="169" textAnchor="middle" fill="var(--card-foreground)" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            Desktop Prototype · Local Inference
          </text>

          <line x1="284" y1="95" x2="348" y2="95" stroke="var(--primary)" strokeWidth="1.8" />
          <rect x="316" y="76" width="54" height="38" fill="var(--popover)" stroke="var(--primary)" strokeWidth="1.8" />
          <text x="343" y="99" textAnchor="middle" fill="var(--card-foreground)" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            MCP
          </text>

          <line x1="370" y1="95" x2="398" y2="62" stroke="var(--input)" strokeWidth="1.5" />
          <line x1="370" y1="95" x2="398" y2="148" stroke="var(--input)" strokeWidth="1.5" />

          <rect x="398" y="34" width="110" height="54" fill="var(--popover)" stroke="var(--input)" strokeWidth="1.5" />
          <text x="453" y="65" textAnchor="middle" fill="var(--card-foreground)" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            Calendar
          </text>

          <rect x="398" y="122" width="110" height="54" fill="var(--popover)" stroke="var(--input)" strokeWidth="1.5" />
          <text x="453" y="153" textAnchor="middle" fill="var(--card-foreground)" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            Reminders
          </text>
        </svg>
      ) : null}
      </div>
    </figure>
  );
}
