import type { EvidenceCategory } from "@/lib/fixtures/evidence-category";

/** Points when the expected file for that category is present. */
export const CATEGORY_POINTS: Record<EvidenceCategory, number> = {
  intake_notes: 25,
  email_chain: 25,
  data_comparison_memo: 20,
  witness_audio: 15,
  personal_notes: 15,
};

/** Subtracted once per expected category that is missing. */
export const MISSING_CATEGORY_PENALTY = 10;

export type ConfidenceBand = "high" | "medium" | "low";

export type RulesBreakdownRow = {
  category: EvidenceCategory;
  label: string;
  present: boolean;
  points: number;
};

export type RulesAssessment = {
  score: number;
  band: ConfidenceBand;
  bandLabel: string;
  breakdown: RulesBreakdownRow[];
  dimensions: {
    consistency: string[];
    corroboration: string[];
    plausibility: string[];
  };
};

export function scoreEvidencePackage(
  items: Array<{ category: EvidenceCategory; label: string; present: boolean }>,
): RulesAssessment {
  let raw = 0;
  const breakdown: RulesBreakdownRow[] = items.map((i) => {
    const award = CATEGORY_POINTS[i.category];
    if (i.present) {
      raw += award;
      return {
        category: i.category,
        label: i.label,
        points: award,
        present: true,
      };
    }
    raw -= MISSING_CATEGORY_PENALTY;
    return {
      category: i.category,
      label: i.label,
      points: -MISSING_CATEGORY_PENALTY,
      present: false,
    };
  });

  const score = Math.max(0, Math.min(100, raw));
  const band: ConfidenceBand =
    score >= 80 ? "high" : score >= 60 ? "medium" : "low";
  const bandLabel =
    band === "high"
      ? "High confidence"
      : band === "medium"
        ? "Medium confidence"
        : "Low confidence";

  const intake = items.find((x) => x.category === "intake_notes")?.present;
  const email = items.find((x) => x.category === "email_chain")?.present;
  const memo = items.find((x) => x.category === "data_comparison_memo")
    ?.present;
  const audio = items.find((x) => x.category === "witness_audio")?.present;
  const notes = items.find((x) => x.category === "personal_notes")?.present;
  const presentCount = [intake, email, memo, audio, notes].filter(Boolean)
    .length;

  const consistency: string[] = [];
  if (intake && memo) {
    consistency.push(
      "Intake notes and a quantitative comparison memo are both present, which supports cross-checking narrative against numbers.",
    );
  } else if (intake) {
    consistency.push(
      "Journalist intake is present; adding the comparison memo would strengthen consistency checks.",
    );
  } else {
    consistency.push(
      "Without intake notes, it is harder to relate the package to how the story was assessed editorially.",
    );
  }

  const corroboration: string[] = [];
  const modalityCount = [email, audio, memo, notes].filter(Boolean).length;
  if (audio && email) {
    corroboration.push(
      "Written correspondence plus audio gives corroboration across different modalities.",
    );
  } else if (modalityCount >= 2) {
    corroboration.push(
      "Multiple independent artifact types are available for cross-artifact corroboration.",
    );
  } else {
    corroboration.push(
      "Corroboration is limited when fewer independent channels are present.",
    );
  }

  const plausibility: string[] = [];
  if (presentCount >= 4) {
    plausibility.push(
      "Most expected categories are present, which supports a plausible path from allegation to publication diligence.",
    );
  } else if (presentCount >= 2) {
    plausibility.push(
      "Partial coverage: plausibility improves as missing expected items are added.",
    );
  } else {
    plausibility.push(
      "Sparse coverage limits how far plausibility can be assessed from structure alone.",
    );
  }

  return {
    band,
    bandLabel,
    breakdown,
    dimensions: { consistency, corroboration, plausibility },
    score,
  };
}
