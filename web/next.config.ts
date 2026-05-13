import path from "path";
import type { NextConfig } from "next";

const monorepoRoot = path.resolve(process.cwd(), "..");

const nextConfig: NextConfig = {
  outputFileTracingRoot: monorepoRoot,
  outputFileTracingIncludes: {
    "/certificate/[caseId]": ["./sample-evidence/**/*"],
    "/verify": ["./sample-evidence/**/*"],
  },
};

export default nextConfig;
