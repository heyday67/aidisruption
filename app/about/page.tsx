import Link from "next/link";
import { AXIS_FULL_LABELS, AXIS_ORDER, type AxisKey } from "@/lib/types";

export const metadata = {
  title: "Methodology | AI Disruption Risk Analyzer",
  description:
    "How the AI Disruption Risk Analyzer applies Christensen's disruption theory across five quantitative axes.",
};

const AXIS_DESCRIPTIONS: Record<AxisKey, { rationale: string; high: string; low: string }> = {
  informationAsymmetry: {
    rationale:
      "Pre-AI, many businesses earned rents by gatekeeping or arbitraging information — legal research, equity research, stock photography, reference content, homework solutions. Frontier LLMs collapse the cost of synthesizing public information to near zero, eliminating the willingness-to-pay that supported those rents.",
    high: "Sell-side equity research, traditional consulting, edtech Q&A archives (CHGG), legal research, content publishers reliant on search referral.",
    low: "Physical infrastructure, regulated utilities, brand-driven CPG, payment networks.",
  },
  cognitiveLabor: {
    rationale:
      "Roughly 30-40% of US GDP is labor compensation, and a meaningful share of that is bounded white-collar cognitive work — drafting, classifying, summarizing, scheduling, basic analysis. LLMs perform these tasks at marginal cost approaching zero, compressing labor-intensive cost structures and the gross margins built on them.",
    high: "BPO providers, call centers, paralegal services, basic accounting and tax preparation, outsourced creative gigs, customer-support-heavy SaaS.",
    low: "Heavy industrial manufacturing, energy extraction, hospitality, physical logistics.",
  },
  networkDefense: {
    rationale:
      "Christensen's classic insight: incumbents are not displaced when the entrant is merely better technically — they are displaced when the entrant builds a new value network the incumbent cannot copy. Network effects, two-sided liquidity, and platform-developer ecosystems are the structural features that block this. Single-product SaaS and content destinations have weak defenses; embedded marketplaces and OSes have strong ones. (We score the WEAKNESS, so high = exposed.)",
    high: "Single-product SaaS, search-dependent content sites, commodity gig marketplaces.",
    low: "Two-sided marketplaces with deep liquidity, payment rails, OS/platform incumbents with developer ecosystems.",
  },
  dataMoat: {
    rationale:
      "Christensen's Jobs-to-be-Done framework asks: what unique 'job' does this dataset solve that no substitute can? Public or scrapable data is not a moat — frontier models have already trained on it. Proprietary transactional, behavioral, or sensor data tied to a specific job-to-be-done is. (We score the WEAKNESS, so high = exposed.)",
    high: "Companies whose perceived data moat is largely public web content or licensable third-party feeds.",
    low: "Visa (transaction graph), Bloomberg (institutional terminal data), Tesla (driving telemetry), Deere (yield/sensor data).",
  },
  incumbentDilemma: {
    rationale:
      "From The Innovator's Dilemma (1997): incumbents fail not because they cannot see the disruption, but because their best customers, their highest margins, and their organizational incentives all push against the cannibalization required to embrace it. High-margin legacy revenue, channel conflict, and quarterly public-market pressure are the principal traps. Founder-led, dual-class, or already-pivoted firms are freer to act.",
    high: "Mature public companies with high-margin legacy products threatened by cheaper AI substitutes (Intuit's TurboTax fees vs. free AI tax prep, Google search vs. AI chat).",
    low: "Founder-led firms with dual-class share structures already invested in AI-native models (Meta, Tesla), or new entrants with no legacy to defend.",
  },
};

export default function AboutPage() {
  return (
    <div className="px-4 sm:px-8 py-10 max-w-4xl w-full mx-auto">
      <div className="font-mono text-[11px] text-fg-faint uppercase tracking-widest mb-3">
        <Link href="/" className="hover:text-accent">▌ terminal</Link>
        <span className="mx-2">›</span>
        <span>methodology</span>
      </div>
      <h1 className="font-mono text-2xl sm:text-3xl text-accent terminal-glow mb-2">
        METHODOLOGY
      </h1>
      <p className="text-fg-dim text-sm mb-8">
        How the analyzer translates Christensen&apos;s disruption theory into a structured score.
      </p>

      <Section title="01 // Christensen's three modes of disruption">
        <p>
          Clayton Christensen&apos;s{" "}
          <em>The Innovator&apos;s Dilemma</em> (Harvard Business School Press,
          1997) and its successor work distinguish three relationships between an
          incumbent business and a new technology:
        </p>
        <ul className="space-y-2 mt-3">
          <li>
            <span className="font-mono text-risk-low">▸ sustaining innovation</span> —
            the new technology improves the existing value proposition along axes
            customers already care about. Incumbents typically win, because they
            have the customer relationships and capital to absorb it.
          </li>
          <li>
            <span className="font-mono text-risk-mid">▸ low-end disruption</span> —
            the new technology serves the least-profitable segment of the
            incumbent&apos;s market with a &quot;good enough&quot; offer at a much lower price.
            Incumbents rationally cede that segment, then find the entrant has
            climbed the value chain.
          </li>
          <li>
            <span className="font-mono text-risk-high">▸ new-market disruption</span> —
            the new technology creates an entirely new value network with new
            customers and new metrics. The incumbent&apos;s assets are not relevant
            in this network.
          </li>
        </ul>
        <p className="mt-3">
          Generative AI is producing all three patterns simultaneously across
          different industries. The question for any given public company is not{" "}
          <em>whether</em> AI matters, but <em>which mode of disruption</em>{" "}
          applies — because the playbook for the incumbent is radically different
          in each case.
        </p>
      </Section>

      <Section title="02 // The five axes">
        <p>
          The analyzer breaks the question into five orthogonal axes, each scored
          0-20 by either an analyst-curated rubric (for pre-scored tickers) or a
          live call to Anthropic&apos;s Claude Sonnet 4.6 model with the same rubric
          (for novel tickers). The total 0-100 score maps to a Christensen tier:
        </p>
        <ul className="font-mono text-sm mt-3 space-y-1">
          <li><span className="text-risk-low">0-35</span>{"  "}— Sustaining-Defensible</li>
          <li><span className="text-risk-mid">36-65</span> — Low-End Disruption Risk</li>
          <li><span className="text-risk-high">66-100</span> — New-Market Disruption Risk</li>
        </ul>
        <div className="mt-5 space-y-5">
          {AXIS_ORDER.map((key, i) => (
            <div key={key} className="panel p-4">
              <div className="font-mono text-[11px] text-fg-faint uppercase tracking-widest">
                axis {String(i + 1).padStart(2, "0")}
              </div>
              <div className="font-mono text-accent text-sm sm:text-base mb-2 mt-0.5">
                {AXIS_FULL_LABELS[key]}
              </div>
              <p className="text-fg-dim text-sm leading-relaxed mb-2">
                {AXIS_DESCRIPTIONS[key].rationale}
              </p>
              <p className="text-fg-dim text-xs leading-relaxed">
                <span className="text-risk-high font-mono">HIGH:</span> {AXIS_DESCRIPTIONS[key].high}
                <br />
                <span className="text-risk-low font-mono">LOW:</span> {AXIS_DESCRIPTIONS[key].low}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="03 // Why these five axes (and not others)">
        <p>
          The framework deliberately separates <em>where AI substitutes value</em>{" "}
          (axes 1-2) from <em>what protects the incumbent against substitution</em>{" "}
          (axes 3-4) from <em>whether the incumbent can act on the threat</em>{" "}
          (axis 5). This decomposition matters because each component implies a
          different investor response.
        </p>
        <p className="mt-3">
          A high score on axes 1-2 alone is a thesis about AI capabilities. A high
          score on 3-4 alone is a thesis about competitive structure. A high score
          on axis 5 alone is a thesis about governance and capital allocation.
          Companies tend to fail when they are exposed on multiple components
          simultaneously, which is why the aggregate score (rather than any single
          axis) drives the Christensen tier classification.
        </p>
      </Section>

      <Section title="04 // What this prototype is not">
        <p>
          <span className="text-risk-high font-mono">▸ not investment advice.</span>{" "}
          The scores are an analytical framework, not a market-cap-weighted
          consensus or a quantitative model of stock returns. They are intentionally
          counterfactual to consensus where the framework warrants it.
        </p>
        <p className="mt-3">
          <span className="text-risk-mid font-mono">▸ not a financial model.</span>{" "}
          We do not connect to real-time price data, fundamentals, or earnings
          estimates. The scores reflect business-model exposure to AI disruption,
          not enterprise value at risk.
        </p>
        <p className="mt-3">
          <span className="text-fg-dim font-mono">▸ not a static system.</span>{" "}
          Pre-scored tickers were evaluated against the rubric in early 2026.
          Companies move fast; rerunning the rubric in 12 months would shift many
          scores. The prototype is an instrument for thinking, not an oracle.
        </p>
      </Section>

      <Section title="05 // Stack & build">
        <ul className="font-mono text-sm space-y-1 text-fg-dim">
          <li>▸ next.js 16 (app router) {"//"} typescript {"//"} tailwind v4</li>
          <li>▸ recharts (radar chart)</li>
          <li>▸ anthropic claude sonnet 4.6 via @anthropic-ai/sdk</li>
          <li>▸ deployed on vercel</li>
          <li>▸ no database — pre-scored tickers in a typed json structure</li>
        </ul>
      </Section>

      <div className="mt-10 panel p-5">
        <div className="font-mono text-[11px] text-fg-faint uppercase tracking-widest mb-2">
          ▌ author
        </div>
        <p className="text-fg text-sm">
          Hiroki Tanaka, Columbia Business School &apos;27.
          <br />
          Final project for Technology Strategy (Spring 2026), Prof. Dan Wang.
        </p>
      </div>

      <p className="mt-8 text-fg-faint text-xs leading-relaxed">
        <em>
          This is an academic prototype, not investment advice. Scores are
          AI-generated and reflect a structured analytical framework, not market
          consensus.
        </em>
      </p>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="font-mono text-accent text-base sm:text-lg uppercase tracking-widest mb-3">
        {title}
      </h2>
      <div className="text-fg-dim text-[14px] sm:text-[15px] leading-relaxed space-y-2">
        {children}
      </div>
    </section>
  );
}
