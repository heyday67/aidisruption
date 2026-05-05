"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ResultDisplay from "./ResultDisplay";
import {
  type AnalysisResponse,
  type DisruptionAnalysis,
  isAnalysisError,
} from "@/lib/types";

const STAGES = [
  "▸ initializing analysis frame",
  "▸ loading christensen rubric",
  "▸ scoring axis 1: information asymmetry erosion",
  "▸ scoring axis 2: cognitive labor substitution",
  "▸ scoring axis 3: distribution & network defense",
  "▸ scoring axis 4: proprietary data moat",
  "▸ scoring axis 5: incumbent's dilemma",
  "▸ aggregating disruption score",
  "▸ classifying per christensen tiers",
  "▸ drafting investor implications",
];

export default function LiveAnalysisLoader({ ticker }: { ticker: string }) {
  const [state, setState] = useState<
    | { kind: "loading"; stageIndex: number }
    | { kind: "ok"; analysis: DisruptionAnalysis }
    | { kind: "error"; message: string }
  >({ kind: "loading", stageIndex: 0 });

  const ranRef = useRef(false);

  useEffect(() => {
    if (ranRef.current) return;
    ranRef.current = true;

    const stageInterval = setInterval(() => {
      setState((s) =>
        s.kind === "loading" && s.stageIndex < STAGES.length - 1
          ? { ...s, stageIndex: s.stageIndex + 1 }
          : s,
      );
    }, 1300);

    fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticker }),
    })
      .then(async (res) => {
        const data = (await res.json()) as AnalysisResponse;
        clearInterval(stageInterval);
        if (isAnalysisError(data)) {
          setState({ kind: "error", message: data.error });
        } else {
          setState({ kind: "ok", analysis: data });
        }
      })
      .catch((err: unknown) => {
        clearInterval(stageInterval);
        setState({
          kind: "error",
          message:
            err instanceof Error ? err.message : "Network error contacting analyzer",
        });
      });

    return () => clearInterval(stageInterval);
  }, [ticker]);

  if (state.kind === "ok") {
    return <ResultDisplay analysis={state.analysis} />;
  }

  if (state.kind === "error") {
    return (
      <div className="px-4 sm:px-8 py-12 max-w-3xl w-full mx-auto">
        <div className="panel p-6">
          <div className="font-mono text-[11px] text-risk-high uppercase tracking-widest mb-2">
            ▌ error::analyze::{ticker}
          </div>
          <p className="text-fg text-base mb-4">{state.message}</p>
          <Link
            href="/"
            className="font-mono text-xs uppercase tracking-widest border border-accent text-accent hover:bg-accent hover:text-bg px-4 py-2 inline-block transition-colors"
          >
            ▸ back to terminal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-8 py-12 max-w-3xl w-full mx-auto">
      <div className="font-mono text-[11px] text-fg-faint uppercase tracking-widest mb-3">
        ▌ analyzing :: {ticker} :: calling claude (sonnet 4.6) live
      </div>
      <div className="panel p-6 font-mono text-sm space-y-1.5">
        {STAGES.slice(0, state.stageIndex + 1).map((line, i) => (
          <div
            key={i}
            className={
              i === state.stageIndex
                ? "text-accent terminal-glow"
                : "text-fg-faint"
            }
          >
            {line}
            {i === state.stageIndex && <BlinkingCaret />}
          </div>
        ))}
      </div>
      <p className="text-fg-faint text-xs font-mono mt-3">
        live analysis takes ~10-15 seconds. cached tickers return instantly — see the home
        page for the pre-scored set.
      </p>
    </div>
  );
}

function BlinkingCaret() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const id = setInterval(() => setOn((v) => !v), 500);
    return () => clearInterval(id);
  }, []);
  return <span className={on ? "" : "opacity-0"}> ▮</span>;
}
