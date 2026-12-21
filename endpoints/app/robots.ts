/**
 * app/robots.ts
 * ntwrk.party serves "User-agent: * / Allow: /". This version keeps that and
 * adds a Sitemap line. Add AI crawler rules or Content Signals here if needed.
 */
import type { MetadataRoute } from "next";
import { agentKitConfig } from "@/agent-kit/config/agent-kit.config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${agentKitConfig.brand.siteUrl}/sitemap.xml`,
  };
}
