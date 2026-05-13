import fs from "fs/promises";
import path from "path";

import {
  buildSignedManifest,
  type ManifestItemInput,
  sha256HexOfBuffer,
} from "@/lib/crypto/manifest";
import {
  SAMPLE_CASE_ID,
  SAMPLE_CASE_TITLE,
  SAMPLE_EVIDENCE_DESCRIPTORS,
} from "@/lib/fixtures/sample-case";
import type {
  LoadedSampleItem,
  SampleCaseLoadResult,
  SampleCaseVerificationResult,
  SignedManifestView,
} from "@/lib/fixtures/types";
import { scoreEvidencePackage } from "@/lib/verify/rules-score";
import { getSampleEvidenceRoot } from "@/lib/sample-evidence/root";

const SIMULATED_TIMESTAMP_ANCHOR =
  "PROTOTYPE_SIMULATED_ANCHOR (no external timestamp authority)" as const;

export async function getSampleCaseVerification(): Promise<SampleCaseVerificationResult> {
  const evidenceRoot = getSampleEvidenceRoot();

  if (!evidenceRoot) {
    const emptyItems: LoadedSampleItem[] = SAMPLE_EVIDENCE_DESCRIPTORS.map(
      (d) => ({
        ...d,
        error:
          "Sample evidence folder was not found (expected ../sample-evidence next to web/).",
        present: false,
        sha256Hex: null,
      }),
    );
    const assessment = scoreEvidencePackage(
      emptyItems.map((i) => ({
        category: i.category,
        label: i.label,
        present: i.present,
      })),
    );
    return {
      assessment,
      signedManifest: null,
      summary: {
        caseId: SAMPLE_CASE_ID,
        evidenceRoot: null,
        items: emptyItems,
        title: SAMPLE_CASE_TITLE,
      },
    };
  }

  const items: LoadedSampleItem[] = await Promise.all(
    SAMPLE_EVIDENCE_DESCRIPTORS.map(async (d) => {
      const fullPath = path.join(evidenceRoot, d.filename);
      try {
        const buf = await fs.readFile(fullPath);
        return {
          ...d,
          present: true,
          sha256Hex: sha256HexOfBuffer(buf),
          sizeBytes: buf.length,
        };
      } catch (e) {
        const message = e instanceof Error ? e.message : "Unknown read error";
        return {
          ...d,
          error: message,
          present: false,
          sha256Hex: null,
        };
      }
    }),
  );

  const summary: SampleCaseLoadResult = {
    caseId: SAMPLE_CASE_ID,
    evidenceRoot,
    items,
    title: SAMPLE_CASE_TITLE,
  };

  const assessment = scoreEvidencePackage(
    items.map((i) => ({
      category: i.category,
      label: i.label,
      present: i.present,
    })),
  );

  const generatedAt = new Date().toISOString();

  const manifestItems: ManifestItemInput[] = items.map((i) => ({
    category: i.category,
    filename: i.filename,
    id: i.id,
    sha256Hex: i.present && i.sha256Hex ? i.sha256Hex : null,
    sizeBytes: i.present && i.sizeBytes != null ? i.sizeBytes : null,
  }));

  const signed = buildSignedManifest({
    caseId: SAMPLE_CASE_ID,
    generatedAt,
    hmacSecret: process.env.HMAC_SECRET,
    items: manifestItems,
  });

  const signedManifest: SignedManifestView = {
    certificateFingerprint: signed.certificateFingerprint,
    generatedAt: signed.generatedAt,
    hmacError: signed.hmacError,
    hmacSha256Hex: signed.hmacSha256Hex,
    manifestBody: signed.manifestBody,
    manifestSha256Hex: signed.manifestSha256Hex,
    simulatedTimestampAnchor: SIMULATED_TIMESTAMP_ANCHOR,
  };

  return { assessment, signedManifest, summary };
}
