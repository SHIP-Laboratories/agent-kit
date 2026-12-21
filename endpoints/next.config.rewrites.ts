/**
 * Optional alias: serve the skill at lowercase /skill.md too.
 * ntwrk.party only answers /SKILL.md. Merge this into your next.config.ts
 * if you want both spellings to work.
 */
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/skill.md", destination: "/SKILL.md" }];
  },
};

export default nextConfig;
