/**
 * GET /.well-known/agent-skills/index.json
 * Agent Skills discovery index. Lists each skill with its URL and a
 * sha256 digest of the served skill file, matching the shape ntwrk.party serves.
 */
import { agentKitConfig } from "@/agent-kit/config/agent-kit.config";
import { buildSkillMarkdown, JSON_HEADERS, sha256Hex } from "@/agent-kit/lib/skill";

export const dynamic = "force-static";

export async function GET() {
  const { skill, brand } = agentKitConfig;
  const digest = await sha256Hex(buildSkillMarkdown(agentKitConfig));
  const body = {
    $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
    skills: [
      {
        name: skill.name,
        type: "skill-md",
        description: skill.description,
        url: `/.well-known/agent-skills/${skill.name}/SKILL.md`,
        digest: `sha256:${digest}`,
      },
    ],
    site: brand.siteUrl,
  };
  return Response.json(body, { headers: JSON_HEADERS });
}
