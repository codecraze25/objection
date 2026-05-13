import fs from "fs";
import path from "path";

/**
 * Resolve the folder that holds the sample evidence files.
 * Prefers the sibling `sample-evidence` next to `web/` (normal clone layout).
 */
export function getSampleEvidenceRoot(): string | null {
  const sibling = path.resolve(process.cwd(), "..", "sample-evidence");
  if (fs.existsSync(sibling)) return sibling;

  const nested = path.resolve(process.cwd(), "sample-evidence");
  if (fs.existsSync(nested)) return nested;

  return null;
}
