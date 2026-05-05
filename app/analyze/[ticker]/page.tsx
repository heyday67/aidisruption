import Link from "next/link";
import ResultDisplay from "@/components/ResultDisplay";
import LiveAnalysisLoader from "@/components/LiveAnalysisLoader";
import { getPreScored } from "@/lib/preScored";

type Props = { params: Promise<{ ticker: string }> };

export async function generateMetadata({ params }: Props) {
  const { ticker } = await params;
  const t = decodeURIComponent(ticker).toUpperCase();
  const cached = getPreScored(t);
  return {
    title: cached
      ? `${t} — ${cached.companyName} | AI Disruption Risk`
      : `${t} | AI Disruption Risk Analysis`,
    description: cached
      ? `${cached.classification} (score ${cached.totalScore}/100). ${cached.companyName}.`
      : `Live AI disruption risk analysis for ${t}.`,
  };
}

export default async function AnalyzePage({ params }: Props) {
  const { ticker: rawTicker } = await params;
  const ticker = decodeURIComponent(rawTicker).trim().toUpperCase();

  if (!/^[A-Z][A-Z0-9.\-]{0,8}$/.test(ticker)) {
    return (
      <div className="px-4 sm:px-8 py-12 max-w-3xl w-full mx-auto">
        <div className="panel p-6">
          <div className="font-mono text-[11px] text-risk-high uppercase tracking-widest mb-2">
            ▌ error::invalid-ticker
          </div>
          <p className="text-fg text-sm mb-4">
            &quot;{ticker}&quot; is not a valid ticker symbol. Tickers are 1-9 characters,
            letters/digits/dot/hyphen only.
          </p>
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

  const cached = getPreScored(ticker);
  if (cached) {
    return <ResultDisplay analysis={cached} />;
  }

  return <LiveAnalysisLoader ticker={ticker} />;
}
