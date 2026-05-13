import fs from "fs/promises";
import path from "path";

import {
  SAMPLE_CASE_ID,
  SAMPLE_CASE_TITLE,
  SAMPLE_EVIDENCE_DESCRIPTORS,
} from "@/lib/fixtures/sample-case";
import type { SampleCaseLoadResult } from "@/lib/fixtures/types";
import { getSampleEvidenceRoot } from "@/lib/sample-evidence/root";

export async function loadSampleCaseSummary(): Promise<SampleCaseLoadResult> {
  const evidenceRoot = getSampleEvidenceRoot();

  if (!evidenceRoot) {
    return {
      caseId: SAMPLE_CASE_ID,
      title: SAMPLE_CASE_TITLE,
      evidenceRoot: null,
      items: SAMPLE_EVIDENCE_DESCRIPTORS.map((d) => ({
        ...d,
        present: false,
        error: "Sample evidence folder was not found (expected ../sample-evidence next to web/).",
      })),
    };
  }

  const items = await Promise.all(
    SAMPLE_EVIDENCE_DESCRIPTORS.map(async (d) => {
      const fullPath = path.join(evidenceRoot, d.filename);
      try {
        const stat = await fs.stat(fullPath);
        if (!stat.isFile()) {
          return {
            ...d,
            present: false,
            error: "Path exists but is not a file.",
          };
        }
        return {
          ...d,
          present: true,
          sizeBytes: stat.size,
        };
      } catch (e) {
        const message = e instanceof Error ? e.message : "Unknown read error";
        return {
          ...d,
          present: false,
          error: message,
        };
      }
    }),
  );

  return {
    caseId: SAMPLE_CASE_ID,
    title: SAMPLE_CASE_TITLE,
    evidenceRoot,
    items,
  };
}
