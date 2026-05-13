import type { SampleEvidenceDescriptor } from "./types";

export const SAMPLE_CASE_ID = "academic-misconduct-sample" as const;

export const SAMPLE_CASE_TITLE =
  "Academic misconduct allegation (sample package)" as const;

/** Matches files under `sample-evidence/` at repository root. */
export const SAMPLE_EVIDENCE_DESCRIPTORS: readonly SampleEvidenceDescriptor[] =
  [
    {
      id: "intake-notes",
      category: "intake_notes",
      label: "Journalist intake notes",
      filename: "journalist_intake_notes.txt",
    },
    {
      id: "email-chain",
      category: "email_chain",
      label: "Email correspondence (PDF)",
      filename: "email_chain_vasquez_hargrove.pdf",
    },
    {
      id: "data-comparison",
      category: "data_comparison_memo",
      label: "Data comparison memo",
      filename: "data_comparison_memo.docx",
    },
    {
      id: "witness-audio",
      category: "witness_audio",
      label: "Recorded conversation (audio)",
      filename: "recorded_conversation_march_19.mp3",
    },
    {
      id: "personal-notes",
      category: "personal_notes",
      label: "Source personal notes",
      filename: "vasquez_personal_notes.docx",
    },
  ] as const;

/** URL segment for the public certificate route (`/certificate/sample`). */
export const SAMPLE_CERTIFICATE_SLUG = "sample" as const;
