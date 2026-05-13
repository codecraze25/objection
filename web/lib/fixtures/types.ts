/** Evidence categories used by the rules rubric (intake, email, memo, audio, notes). */
export type EvidenceCategory =
  | "intake_notes"
  | "email_chain"
  | "data_comparison_memo"
  | "witness_audio"
  | "personal_notes";

export type SampleEvidenceDescriptor = {
  id: string;
  category: EvidenceCategory;
  label: string;
  filename: string;
};

export type LoadedSampleItem = SampleEvidenceDescriptor & {
  present: boolean;
  sizeBytes?: number;
  error?: string;
};

export type SampleCaseLoadResult = {
  caseId: string;
  title: string;
  evidenceRoot: string | null;
  items: LoadedSampleItem[];
};
