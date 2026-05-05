# AI Disruption Risk Analyzer — Build Spec

## Project Goal
Build a deployable web prototype that evaluates how vulnerable a given publicly-traded company is to disruption by generative AI and emerging technologies. This is a final project for Columbia Business School's Technology Strategy course (Prof. Dan Wang). The prototype must connect to Christensen's disruption theory.

## Tech Stack
- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts (for radar chart)
- **AI**: Anthropic Claude API (`@anthropic-ai/sdk`), model `claude-sonnet-4-5`
- **Deploy**: Vercel
- **No database needed** — pre-scored tickers live in a JSON file

## Design Direction
Bloomberg Terminal aesthetic:
- Background: pure black (`#000000`) or near-black (`#0a0a0a`)
- Primary accent: terminal green (`#00ff41` or `#39ff14`)
- Risk colors: green (low risk) → amber (`#ffb800`) → red (`#ff3b3b`) (high risk)
- Font: monospace for data (`JetBrains Mono` or `IBM Plex Mono`), sans-serif for prose
- Tight grid layout, dense information, slight scanline/CRT feel optional

## Core User Flow
1. Landing page: large search input "Enter ticker symbol (e.g., NYT, BLK, GIS)"
2. User submits ticker
3. App checks: is this ticker in the pre-scored database?
   - **Yes**: instantly return cached result
   - **No**: call Anthropic API with structured prompt, return result, optionally cache in memory
4. Result page shows:
   - Company name + ticker header
   - Overall AI Disruption Risk Score (0-100, color-coded)
   - Radar chart of 5 axes
   - Each axis: score (0-20) + 2-3 sentence AI-generated rationale
   - Christensen classification badge: "Sustaining-Defensible" / "Low-End Disruption Risk" / "New-Market Disruption Risk"
   - "Investor Implications" section: 3 bullet points
   - Disclaimer footer

## The 5 Axes (DO NOT MODIFY — these are the academic core)

### Axis 1: Information Asymmetry Moat Erosion (0-20)
How much of the company's value comes from gatekeeping or arbitraging information? Generative AI flattens information asymmetry. High score = high erosion risk.
- Examples of HIGH erosion: legal research firms, sell-side equity research, traditional consulting, stock photo libraries
- Examples of LOW erosion: physical infrastructure, regulated utilities, brand-driven CPG

### Axis 2: Cognitive Labor Substitution Risk (0-20)
What share of the company's cost base is human white-collar cognitive work that LLMs can plausibly automate?
- HIGH: BPO, call centers, paralegal services, basic accounting
- LOW: heavy industrial, energy extraction, hospitality

### Axis 3: Distribution & Network Effects Defense (0-20, INVERTED — high score means WEAK defense)
Does the company have network effects, switching costs, or distribution lock-in that prevents AI-native challengers from peeling off users? Score the WEAKNESS of the defense.
- HIGH score (weak defense): single-product SaaS, content sites, search-dependent businesses
- LOW score (strong defense): two-sided marketplaces with liquidity, platforms with embedded developer ecosystems

### Axis 4: Proprietary Data Moat Quality (0-20, INVERTED — high score means WEAK moat)
Does the company own training data that AI competitors cannot replicate? Connect to Christensen's Jobs-to-be-Done: what job does this data uniquely solve?
- HIGH score (weak moat): companies whose data is mostly public or scrapable
- LOW score (strong moat): companies with proprietary transactional/behavioral/sensor data (e.g., Visa, Bloomberg, Tesla)

### Axis 5: Incumbent's Dilemma Score (0-20)
How trapped is this company in Christensen's innovator's dilemma? Can it cannibalize its own legacy revenue to embrace AI-native models?
- HIGH (very trapped): mature companies with high-margin legacy products, public-market quarterly pressure, channel conflict
- LOW (free to pivot): founder-led, dual-class share structure, already invested in AI, small legacy base

## Christensen Classification Logic
- Total score 0-35 → "Sustaining-Defensible" (green badge): existing moats hold; AI is a sustaining innovation
- Total score 36-65 → "Low-End Disruption Risk" (amber badge): AI competitors will attack from below with cheaper, "good-enough" offerings
- Total score 66-100 → "New-Market Disruption Risk" (red badge): AI enables entirely new value networks that bypass this company's market

## Pre-Scored Ticker Database
Create `lib/preScored.ts` with at least 20 tickers covering a spectrum. Include short company names. Suggested seed list (have Claude Code generate plausible scores using the rubric above; mark these as "AI-evaluated, illustrative"):

HIGH RISK (likely 65-90 total):
- CHGG (Chegg) — homework help, already disrupted
- GTLB (GitLab) — but counter-argument: developer ecosystem
- IAC (IAC/Dotdash Meredith) — content businesses
- WIX (Wix) — website builders vs AI site generation
- FVRR (Fiverr) — gig labor for tasks LLMs do
- NYT (New York Times) — but strong brand moat
- GOOGL (Alphabet) — search disruption tension

MEDIUM RISK (likely 35-65):
- ADBE (Adobe) — creative tools, mixed picture
- CRM (Salesforce) — embedded enterprise data
- META (Meta) — network effects strong, but content risk
- NFLX (Netflix) — content production economics shift
- MSFT (Microsoft) — both threatened and benefiting
- INTU (Intuit) — tax/accounting workflows

LOW RISK (likely 10-35):
- V (Visa) — payment rails
- BRK.B (Berkshire Hathaway) — physical assets
- DE (Deere) — industrial + ag
- LMT (Lockheed Martin) — defense
- COST (Costco) — physical retail + membership
- NEE (NextEra Energy) — utility
- WM (Waste Management) — physical infrastructure

For each ticker, the JSON object should look like:
```ts
{
  ticker: "CHGG",
  companyName: "Chegg, Inc.",
  axes: {
    informationAsymmetry: { score: 18, rationale: "..." },
    cognitiveLabor: { score: 17, rationale: "..." },
    networkDefense: { score: 16, rationale: "..." },
    dataMoat: { score: 15, rationale: "..." },
    incumbentDilemma: { score: 14, rationale: "..." }
  },
  totalScore: 80,
  classification: "New-Market Disruption Risk",
  investorImplications: [
    "...",
    "...",
    "..."
  ]
}
```

## API Route Spec: `/api/analyze`

POST endpoint. Body: `{ ticker: string }`.

Logic:
1. Normalize ticker (uppercase, trim)
2. If in preScored database, return that
3. Otherwise call Claude API with the prompt below
4. Validate response shape, return JSON

System prompt for Claude API call:

```
You are an equity analyst who specializes in evaluating how vulnerable public companies are to disruption from generative AI and emerging technologies. You apply Clayton Christensen's disruption theory rigorously.

You will be given a stock ticker. Evaluate the company on 5 axes, each scored 0-20:

1. Information Asymmetry Moat Erosion: How much of the company's value depends on gatekeeping information that AI can now flatten? (higher = more eroded)

2. Cognitive Labor Substitution Risk: What share of the cost base is human white-collar work that LLMs can plausibly automate? (higher = more substitutable)

3. Distribution & Network Effects Defense WEAKNESS: How weak are the network effects, switching costs, or distribution lock-in that would otherwise block AI-native challengers? (higher = weaker defense)

4. Proprietary Data Moat WEAKNESS: How weak is the company's proprietary data advantage? Consider whether the data is replicable or merely public/scrapable. (higher = weaker moat)

5. Incumbent's Dilemma Score: How trapped is the company in Christensen's innovator's dilemma — high-margin legacy revenue, channel conflict, public-market pressure preventing self-cannibalization? (higher = more trapped)

For each axis, provide a 2-3 sentence rationale grounded in the company's actual business model. Be specific. Avoid generic AI commentary.

Then sum the 5 scores for a Total Disruption Risk Score (0-100).

Classify:
- 0-35: "Sustaining-Defensible"
- 36-65: "Low-End Disruption Risk"
- 66-100: "New-Market Disruption Risk"

Finally, write 3 concise investor implications (one sentence each).

Return STRICTLY valid JSON in this exact shape (no markdown, no preamble):

{
  "ticker": "...",
  "companyName": "...",
  "axes": {
    "informationAsymmetry": {"score": N, "rationale": "..."},
    "cognitiveLabor": {"score": N, "rationale": "..."},
    "networkDefense": {"score": N, "rationale": "..."},
    "dataMoat": {"score": N, "rationale": "..."},
    "incumbentDilemma": {"score": N, "rationale": "..."}
  },
  "totalScore": N,
  "classification": "...",
  "investorImplications": ["...", "...", "..."]
}

If the ticker is not a real publicly-traded company, return: {"error": "Ticker not recognized"}
```

User message: just the ticker.

## Environment Variables
- `ANTHROPIC_API_KEY` — set in `.env.local` for dev, in Vercel dashboard for production
- NEVER commit the key. Add `.env.local` to `.gitignore`.

## Pages
- `/` — search interface
- `/analyze/[ticker]` — result page (server component, calls API route or pre-scored data)
- `/about` — methodology page explaining the 5 axes and Christensen connection (this also helps the writeup; the TA can read it)

## "About / Methodology" Page Content
Must include:
- One paragraph on Christensen's three modes of disruption (sustaining, low-end, new-market) with a citation to "The Innovator's Dilemma" (1997)
- Explanation of each of the 5 axes and why they were chosen
- Explicit acknowledgment: "This is an academic prototype, not investment advice. Scores are AI-generated and reflect a structured analytical framework, not market consensus."
- Built-by line: "Hiroki Tanaka, Columbia Business School '27"

## Disclaimer (footer on every page)
"Educational prototype for Columbia Business School Technology Strategy (Spring 2026). Not investment advice. AI-generated analysis may contain errors."

## Acceptance Criteria
- [ ] Can enter NYT, get a result page in <2 seconds (cached)
- [ ] Can enter a non-cached ticker (e.g., SHOP), get a result page in <15 seconds (live API)
- [ ] Radar chart renders the 5 axes
- [ ] Christensen classification badge color matches risk tier
- [ ] About page explains the framework
- [ ] Mobile responsive
- [ ] Deployed to Vercel with a public URL
- [ ] No API key exposed to the client (all Claude calls happen in `/api/analyze`)

## Stretch Goals (only if time permits)
- "Compare two tickers" view
- Share button that copies a permalink to the result
- Sample tickers shown as quick-launch buttons on landing page (NYT, ADBE, V, CHGG)

## Out of Scope
- Real stock price data
- User accounts / saved analyses
- Historical backtesting
- Anything that resembles financial advice

---

# BUILD ORDER

1. `npx create-next-app@latest disruption-risk --typescript --tailwind --app --no-src-dir`
2. Install: `npm install @anthropic-ai/sdk recharts`
3. Create `lib/types.ts` with shared TypeScript types
4. Create `lib/preScored.ts` with the 20-ticker database (use the rubric to score them; be intellectually honest)
5. Create `app/api/analyze/route.ts` (POST handler)
6. Create `app/page.tsx` (landing page with ticker search)
7. Create `app/analyze/[ticker]/page.tsx` (result page with radar chart)
8. Create `app/about/page.tsx` (methodology)
9. Style everything in Bloomberg Terminal aesthetic
10. Test locally with `npm run dev`
11. Deploy: push to GitHub, import to Vercel, set `ANTHROPIC_API_KEY`, deploy
