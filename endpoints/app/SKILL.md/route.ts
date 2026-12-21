/**
 * GET /SKILL.md
 * Place at app/SKILL.md/route.ts. Serves the skill file as text/plain,
 * the same way ntwrk.party does. Note: the path is case-sensitive there
 * (/skill.md returns 404).
 */
import { agentKitConfig } from "@/agent-kit/config/agent-kit.config";
import { buildSkillMarkdown, TEXT_HEADERS } from "@/agent-kit/lib/skill";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildSkillMarkdown(agentKitConfig), { headers: TEXT_HEADERS });
}
