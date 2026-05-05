"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const SAMPLE_TICKERS = ["NYT", "ADBE", "V", "CHGG"];

export default function TickerSearch() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);

  function submit(ticker: string) {
    const t = ticker.trim().toUpperCase();
    if (!t) return;
    if (!/^[A-Z][A-Z0-9.\-]{0,8}$/.test(t)) {
      return;
    }
    setBusy(true);
    router.push(`/analyze/${encodeURIComponent(t)}`);
  }

  return (
    <div className="space-y-3">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(value);
        }}
        className="flex flex-col sm:flex-row gap-2"
      >
        <div className="flex-1 panel-elev flex items-center px-4 py-3">
          <span className="text-accent font-mono mr-3 select-none">$</span>
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value.toUpperCase())}
            placeholder="ENTER TICKER  e.g. NYT, BLK, GIS, SHOP..."
            className="bg-transparent border-0 outline-none flex-1 font-mono text-base sm:text-lg text-fg placeholder:text-fg-faint placeholder:tracking-wider tracking-wider"
            spellCheck={false}
            autoComplete="off"
            autoFocus
            maxLength={9}
          />
        </div>
        <button
          type="submit"
          disabled={busy || !value.trim()}
          className="font-mono text-sm uppercase tracking-widest px-6 py-3 border border-accent text-accent hover:bg-accent hover:text-bg disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-accent transition-colors"
        >
          {busy ? "▸ analyzing..." : "▸ analyze"}
        </button>
      </form>
      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
        <span className="text-fg-faint uppercase tracking-widest mr-1">try:</span>
        {SAMPLE_TICKERS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setValue(t);
              submit(t);
            }}
            className="border border-grid px-2 py-1 text-fg-dim hover:border-accent hover:text-accent transition-colors"
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
