/**
 * GET /api/app
 * Public facts an agent can read without credentials.
 * Edit the payload for each site; keep it free of private data.
 */
import { agentKitConfig } from "@/agent-kit/config/agent-kit.config";
import { JSON_HEADERS } from "@/agent-kit/lib/skill";

export const dynamic = "force-static";

export function GET() {
  const { brand, skill, urls } = agentKitConfig;
  return Response.json(
    {
      id: skill.name,
      name: brand.name,
      domain: brand.domain,
      tagline: brand.tagline,
      skill: urls.skill,
      llmsTxt: urls.llmsTxt,
      mcp: urls.mcp,
    },
    { headers: { ...JSON_HEADERS, "content-type": "application/json; charset=utf-8" } },
  );
}
