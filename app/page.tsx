import Link from "next/link";
import TickerSearch from "@/components/TickerSearch";
import { PRE_SCORED } from "@/lib/preScored";

export default function Home() {
  const byTier = {
    high: PRE_SCORED.filter((t) => t.classification === "New-Market Disruption Risk"),
    mid: PRE_SCORED.filter((t) => t.classification === "Low-End Disruption Risk"),
    low: PRE_SCORED.filter((t) => t.classification === "Sustaining-Defensible"),
  };

  return (
    <div className="flex-1 flex flex-col">
      <section className="px-4 sm:px-8 pt-12 sm:pt-20 pb-10 max-w-5xl w-full mx-auto">
        <div className="font-mono text-[11px] text-fg-faint uppercase tracking-widest mb-3">
          ▌ session // ai-disruption-risk-analyzer // christensen 1997
        </div>
        <h1 className="font-mono text-2xl sm:text-4xl text-accent terminal-glow leading-tight">
          QUERY: HOW VULNERABLE IS THIS COMPANY
          <br />
          TO AI DISRUPTION?
        </h1>
        <p className="text-fg-dim mt-5 max-w-2xl text-sm sm:text-base leading-relaxed">
          Enter a US public-equity ticker. The analyzer scores the company on five Christensen-grounded
          axes — information asymmetry, cognitive labor substitution, network defense, data moat, and
          incumbent&apos;s dilemma — and returns a 0-100 disruption-risk score with a structured rationale.
        </p>

        <div className="mt-8">
          <TickerSearch />
        </div>

        <div className="mt-4 font-mono text-[11px] text-fg-faint">
          <span className="text-accent">▸</span> {PRE_SCORED.length} tickers pre-scored. Anything else
          calls the model live (~10-15s).
        </div>
      </section>

      <section className="px-4 sm:px-8 pb-12 max-w-5xl w-full mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-grid border border-grid">
          <TierColumn
            label="NEW-MARKET DISRUPTION"
            range="66-100"
            color="risk-high"
            tickers={byTier.high}
          />
          <TierColumn
            label="LOW-END DISRUPTION"
            range="36-65"
            color="risk-mid"
            tickers={byTier.mid}
          />
          <TierColumn
            label="SUSTAINING-DEFENSIBLE"
            range="0-35"
            color="risk-low"
            tickers={byTier.low}
          />
        </div>
      </section>
    </div>
  );
}

type TickerEntry = (typeof PRE_SCORED)[number];

function TierColumn({
  label,
  range,
  color,
  tickers,
}: {
  label: string;
  range: string;
  color: "risk-high" | "risk-mid" | "risk-low";
  tickers: TickerEntry[];
}) {
  const colorClass = {
    "risk-high": "text-risk-high",
    "risk-mid": "text-risk-mid",
    "risk-low": "text-risk-low",
  }[color];
  const sorted = [...tickers].sort((a, b) => b.totalScore - a.totalScore);
  return (
    <div className="bg-bg-elev p-4 sm:p-5">
      <div className="font-mono text-[10px] uppercase tracking-widest flex items-baseline justify-between mb-3">
        <span className={colorClass}>● {label}</span>
        <span className="text-fg-faint">{range}</span>
      </div>
      <ul className="space-y-1">
        {sorted.map((t) => (
          <li key={t.ticker}>
            <Link
              href={`/analyze/${t.ticker}`}
              className="font-mono text-xs flex items-baseline justify-between py-1 px-2 -mx-2 rounded hover:bg-bg-elev-2 hover:no-underline group no-underline"
            >
              <span className="flex items-baseline gap-2 min-w-0">
                <span className={`${colorClass} font-bold`}>{t.ticker}</span>
                <span className="text-fg-faint truncate">{t.companyName}</span>
              </span>
              <span className="text-fg-dim tabular shrink-0 ml-2">
                {t.totalScore.toString().padStart(2, "0")}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
