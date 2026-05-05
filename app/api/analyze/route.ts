import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { getPreScored } from "@/lib/preScored";
import {
  type AnalysisResponse,
  type DisruptionAnalysis,
  classify,
} from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

const MODEL_ID = "claude-sonnet-4-6";

const SYSTEM_PROMPT = `You are an equity analyst who specializes in evaluating how vulnerable public companies are to disruption from generative AI and emerging technologies. You apply Clayton Christensen's disruption theory rigorously.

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

If the ticker is not a real publicly-traded company, return: {"error": "Ticker not recognized"}`;

let cachedClient: Anthropic | null = null;
function getClient(): Anthropic {
  if (!cachedClient) {
    cachedClient = new Anthropic();
  }
  return cachedClient;
}

function normalizeTicker(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const trimmed = input.trim().toUpperCase();
  if (!/^[A-Z][A-Z0-9.\-]{0,8}$/.test(trimmed)) return null;
  return trimmed;
}

function isValidAnalysis(obj: unknown): obj is DisruptionAnalysis {
  if (!obj || typeof obj !== "object") return false;
  const a = obj as Record<string, unknown>;
  if (typeof a.ticker !== "string" || typeof a.companyName !== "string") return false;
  if (!a.axes || typeof a.axes !== "object") return false;
  const axes = a.axes as Record<string, unknown>;
  const keys = [
    "informationAsymmetry",
    "cognitiveLabor",
    "networkDefense",
    "dataMoat",
    "incumbentDilemma",
  ];
  for (const k of keys) {
    const v = axes[k] as { score?: unknown; rationale?: unknown } | undefined;
    if (!v || typeof v.score !== "number" || typeof v.rationale !== "string") return false;
    if (v.score < 0 || v.score > 20) return false;
  }
  if (typeof a.totalScore !== "number") return false;
  if (typeof a.classification !== "string") return false;
  if (!Array.isArray(a.investorImplications)) return false;
  return true;
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const ticker = normalizeTicker((body as { ticker?: unknown })?.ticker);
  if (!ticker) {
    return NextResponse.json(
      { error: "Provide a ticker symbol (1-9 chars, A-Z 0-9 . -)" },
      { status: 400 },
    );
  }

  const cached = getPreScored(ticker);
  if (cached) {
    return NextResponse.json(cached satisfies AnalysisResponse);
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "Server misconfigured: ANTHROPIC_API_KEY not set" },
      { status: 500 },
    );
  }

  const client = getClient();

  let response;
  try {
    response = await client.messages.create({
      model: MODEL_ID,
      max_tokens: 4096,
      thinking: { type: "adaptive" },
      output_config: { effort: "medium" },
      system: [
        {
          type: "text",
          text: SYSTEM_PROMPT,
          cache_control: { type: "ephemeral" },
        },
      ],
      messages: [{ role: "user", content: ticker }],
    });
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError) {
      return NextResponse.json({ error: "API key invalid" }, { status: 500 });
    }
    if (err instanceof Anthropic.RateLimitError) {
      return NextResponse.json(
        { error: "Rate limited; try again shortly" },
        { status: 429 },
      );
    }
    if (err instanceof Anthropic.APIError) {
      return NextResponse.json(
        { error: `Upstream error: ${err.message}` },
        { status: 502 },
      );
    }
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }

  const textBlock = response.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    return NextResponse.json(
      { error: "Empty response from model" },
      { status: 502 },
    );
  }

  let parsed: unknown;
  try {
    const cleaned = textBlock.text.trim().replace(/^```(?:json)?\n?|\n?```$/g, "");
    parsed = JSON.parse(cleaned);
  } catch {
    return NextResponse.json(
      { error: "Model did not return valid JSON" },
      { status: 502 },
    );
  }

  if (
    parsed &&
    typeof parsed === "object" &&
    "error" in parsed &&
    typeof (parsed as { error: unknown }).error === "string"
  ) {
    return NextResponse.json(
      { error: (parsed as { error: string }).error } satisfies AnalysisResponse,
      { status: 404 },
    );
  }

  if (!isValidAnalysis(parsed)) {
    return NextResponse.json(
      { error: "Model returned malformed analysis" },
      { status: 502 },
    );
  }

  const total =
    parsed.axes.informationAsymmetry.score +
    parsed.axes.cognitiveLabor.score +
    parsed.axes.networkDefense.score +
    parsed.axes.dataMoat.score +
    parsed.axes.incumbentDilemma.score;

  const result: DisruptionAnalysis = {
    ...parsed,
    ticker,
    totalScore: total,
    classification: classify(total),
    source: "live",
  };

  return NextResponse.json(result satisfies AnalysisResponse);
}
