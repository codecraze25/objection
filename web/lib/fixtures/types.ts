import type { EvidenceCategory } from "@/lib/fixtures/evidence-category";
import type { RulesAssessment } from "@/lib/verify/rules-score";

export type { EvidenceCategory };
export type SampleEvidenceDescriptor = {
  id: string;
  category: EvidenceCategory;
  label: string;
  filename: string;
};

export type LoadedSampleItem = SampleEvidenceDescriptor & {
  present: boolean;
  sizeBytes?: number;
  /** Present only when file was read successfully. */
  sha256Hex?: string | null;
  error?: string;
};

export type SampleCaseLoadResult = {
  caseId: string;
  title: string;
  evidenceRoot: string | null;
  items: LoadedSampleItem[];
};

export type SignedManifestView = {
  manifestBody: string;
  manifestSha256Hex: string;
  hmacSha256Hex: string | null;
  hmacError: string | null;
  certificateFingerprint: string;
  generatedAt: string;
  /** Prototype placeholder; production would use OpenTimestamps / TSA / transparency log. */
  simulatedTimestampAnchor: string;
};

export type SampleCaseVerificationResult = {
  summary: SampleCaseLoadResult;
  signedManifest: SignedManifestView | null;
  assessment: RulesAssessment;
};
