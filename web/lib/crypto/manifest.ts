import { createHash, createHmac } from "crypto";

import { canonicalStringify } from "@/lib/crypto/canonical-json";

export type ManifestItemInput = {
  id: string;
  category: string;
  filename: string;
  sizeBytes: number | null;
  sha256Hex: string | null;
};

export type SignedManifestResult = {
  manifestBody: string;
  manifestSha256Hex: string;
  hmacSha256Hex: string | null;
  hmacError: string | null;
  /** Short display handle derived from manifest + signature (prototype). */
  certificateFingerprint: string;
  generatedAt: string;
};

export function sha256HexOfUtf8(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

export function sha256HexOfBuffer(buf: Buffer): string {
  return createHash("sha256").update(buf).digest("hex");
}

export function buildSignedManifest(args: {
  caseId: string;
  generatedAt: string;
  items: ManifestItemInput[];
  hmacSecret: string | undefined;
}): SignedManifestResult {
  const itemsSorted = [...args.items].sort((a, b) => a.id.localeCompare(b.id));

  const payload = {
    case_id: args.caseId,
    generated_at: args.generatedAt,
    items: itemsSorted.map((i) => ({
      category: i.category,
      filename: i.filename,
      id: i.id,
      sha256_hex: i.sha256Hex,
      size_bytes: i.sizeBytes,
    })),
    schema_version: "objection-manifest-v1",
  };

  const manifestBody = canonicalStringify(payload);
  const manifestSha256Hex = sha256HexOfUtf8(manifestBody);

  const secret = args.hmacSecret?.trim();
  if (!secret) {
    return {
      certificateFingerprint: fingerprintDisplay(manifestSha256Hex, null),
      generatedAt: args.generatedAt,
      hmacError: "HMAC_SECRET is not set; add it to .env.local for a valid signature.",
      hmacSha256Hex: null,
      manifestBody,
      manifestSha256Hex,
    };
  }

  const hmacSha256Hex = createHmac("sha256", secret)
    .update(manifestBody, "utf8")
    .digest("hex");

  return {
    certificateFingerprint: fingerprintDisplay(manifestSha256Hex, hmacSha256Hex),
    generatedAt: args.generatedAt,
    hmacError: null,
    hmacSha256Hex,
    manifestBody,
    manifestSha256Hex,
  };
}

function fingerprintDisplay(
  manifestSha256Hex: string,
  hmacSha256Hex: string | null,
): string {
  const head = manifestSha256Hex.slice(0, 12);
  if (!hmacSha256Hex) return `fp_${head}…(unsigned)`;
  const tail = hmacSha256Hex.slice(-12);
  return `fp_${head}…${tail}`;
}
