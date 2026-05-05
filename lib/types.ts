export type AxisScore = {
  score: number;
  rationale: string;
};

export type AxisKey =
  | "informationAsymmetry"
  | "cognitiveLabor"
  | "networkDefense"
  | "dataMoat"
  | "incumbentDilemma";

export type Axes = Record<AxisKey, AxisScore>;

export type Classification =
  | "Sustaining-Defensible"
  | "Low-End Disruption Risk"
  | "New-Market Disruption Risk";

export type DisruptionAnalysis = {
  ticker: string;
  companyName: string;
  axes: Axes;
  totalScore: number;
  classification: Classification;
  investorImplications: string[];
  source?: "preScored" | "live";
};

export type AnalysisError = {
  error: string;
};

export type AnalysisResponse = DisruptionAnalysis | AnalysisError;

export const AXIS_LABELS: Record<AxisKey, string> = {
  informationAsymmetry: "Info Asymmetry Erosion",
  cognitiveLabor: "Cognitive Labor Sub.",
  networkDefense: "Network Defense Weakness",
  dataMoat: "Data Moat Weakness",
  incumbentDilemma: "Incumbent's Dilemma",
};

export const AXIS_FULL_LABELS: Record<AxisKey, string> = {
  informationAsymmetry: "Information Asymmetry Moat Erosion",
  cognitiveLabor: "Cognitive Labor Substitution Risk",
  networkDefense: "Distribution & Network Effects Defense Weakness",
  dataMoat: "Proprietary Data Moat Weakness",
  incumbentDilemma: "Incumbent's Dilemma Score",
};

export const AXIS_ORDER: AxisKey[] = [
  "informationAsymmetry",
  "cognitiveLabor",
  "networkDefense",
  "dataMoat",
  "incumbentDilemma",
];

export function classify(total: number): Classification {
  if (total <= 35) return "Sustaining-Defensible";
  if (total <= 65) return "Low-End Disruption Risk";
  return "New-Market Disruption Risk";
}

export function isAnalysisError(r: AnalysisResponse): r is AnalysisError {
  return (r as AnalysisError).error !== undefined;
}
