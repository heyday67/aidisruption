"use client";

import Link from "next/link";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import {
  AXIS_FULL_LABELS,
  AXIS_LABELS,
  AXIS_ORDER,
  type DisruptionAnalysis,
} from "@/lib/types";

function riskColor(score: number, max = 100): "low" | "mid" | "high" {
  const pct = score / max;
  if (pct <= 0.35) return "low";
  if (pct <= 0.65) return "mid";
  return "high";
}

const COLOR_MAP: Record<"low" | "mid" | "high", { hex: string; cls: string; bg: string }> = {
  low: { hex: "#00ff41", cls: "text-risk-low", bg: "bg-risk-low" },
  mid: { hex: "#ffb800", cls: "text-risk-mid", bg: "bg-risk-mid" },
  high: { hex: "#ff3b3b", cls: "text-risk-high", bg: "bg-risk-high" },
};

export default function ResultDisplay({ analysis }: { analysis: DisruptionAnalysis }) {
  const riskTier = riskColor(analysis.totalScore);
  const color = COLOR_MAP[riskTier];

  const radarData = AXIS_ORDER.map((key) => ({
    axis: AXIS_LABELS[key],
    score: analysis.axes[key].score,
    fullMark: 20,
  }));

  return (
    <div className="px-4 sm:px-8 py-8 max-w-6xl w-full mx-auto">
      {/* Breadcrumb */}
      <div className="font-mono text-[11px] text-fg-faint uppercase tracking-widest mb-4">
        <Link href="/" className="hover:text-accent">▌ terminal</Link>
        <span className="mx-2">›</span>
        <span>analyze::{analysis.ticker}</span>
        {analysis.source === "preScored" && (
          <span className="ml-3 text-accent">[CACHED]</span>
        )}
        {analysis.source === "live" && (
          <span className="ml-3 text-risk-mid">[LIVE]</span>
        )}
      </div>

      {/* Header */}
      <div className="panel p-5 sm:p-6 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-fg-faint uppercase tracking-widest">
              ticker
            </div>
            <div className="font-mono text-3xl sm:text-5xl text-accent terminal-glow leading-tight">
              {analysis.ticker}
            </div>
            <div className="text-fg-dim text-sm sm:text-base mt-1">
              {analysis.companyName}
            </div>
          </div>
          <div className="flex items-end gap-6">
            <div>
              <div className="font-mono text-xs text-fg-faint uppercase tracking-widest">
                disruption score
              </div>
              <div className={`font-mono text-5xl sm:text-6xl tabular ${color.cls} terminal-glow leading-none`}>
                {analysis.totalScore.toString().padStart(2, "0")}
                <span className="text-fg-faint text-2xl sm:text-3xl">/100</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-5">
          <ClassificationBadge classification={analysis.classification} tier={riskTier} />
        </div>
      </div>

      {/* Chart + Axis breakdown grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6 mb-6">
        {/* Radar */}
        <div className="panel p-4 sm:p-6 lg:col-span-2">
          <div className="font-mono text-[11px] text-fg-faint uppercase tracking-widest mb-3">
            ▸ axis profile (0-20 each)
          </div>
          <div className="aspect-square w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="78%">
                <PolarGrid stroke="#1a1a1a" />
                <PolarAngleAxis dataKey="axis" />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 20]}
                  tickCount={5}
                  stroke="#1a1a1a"
                  axisLine={false}
                />
                <Radar
                  name="score"
                  dataKey="score"
                  stroke={color.hex}
                  fill={color.hex}
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Axis breakdown */}
        <div className="lg:col-span-3 grid grid-cols-1 gap-px bg-grid border border-grid">
          {AXIS_ORDER.map((key) => {
            const axis = analysis.axes[key];
            const axisTier = riskColor(axis.score, 20);
            const axisColor = COLOR_MAP[axisTier];
            return (
              <div key={key} className="bg-bg-elev p-4 sm:p-5">
                <div className="flex items-baseline justify-between gap-3 mb-1.5">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-fg-dim">
                    {AXIS_FULL_LABELS[key]}
                  </div>
                  <div className={`font-mono tabular ${axisColor.cls}`}>
                    {axis.score.toString().padStart(2, "0")}
                    <span className="text-fg-faint">/20</span>
                  </div>
                </div>
                <ScoreBar score={axis.score} max={20} tier={axisTier} />
                <p className="text-fg-dim text-[13px] sm:text-sm mt-2 leading-relaxed">
                  {axis.rationale}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Investor implications */}
      <div className="panel p-5 sm:p-6">
        <div className="font-mono text-[11px] text-fg-faint uppercase tracking-widest mb-3">
          ▸ investor implications
        </div>
        <ul className="space-y-2">
          {analysis.investorImplications.map((imp, i) => (
            <li key={i} className="flex gap-3 text-sm sm:text-[15px] leading-relaxed">
              <span className={`font-mono shrink-0 ${color.cls}`}>0{i + 1}</span>
              <span className="text-fg">{imp}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ClassificationBadge({
  classification,
  tier,
}: {
  classification: string;
  tier: "low" | "mid" | "high";
}) {
  const color = COLOR_MAP[tier];
  return (
    <div
      className={`inline-flex items-center gap-2 border ${color.cls} font-mono text-xs sm:text-sm px-3 py-1.5 uppercase tracking-widest`}
      style={{ borderColor: color.hex }}
    >
      <span className={`w-2 h-2 ${color.bg} inline-block`} />
      {classification}
    </div>
  );
}

function ScoreBar({
  score,
  max,
  tier,
}: {
  score: number;
  max: number;
  tier: "low" | "mid" | "high";
}) {
  const pct = (score / max) * 100;
  const color = COLOR_MAP[tier];
  return (
    <div className="h-1 bg-bg-elev-2 w-full">
      <div className={`h-full ${color.bg}`} style={{ width: `${pct}%` }} />
    </div>
  );
}
