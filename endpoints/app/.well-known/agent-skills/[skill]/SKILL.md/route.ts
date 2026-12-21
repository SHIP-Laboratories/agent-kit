/**
 * GET /.well-known/agent-skills/<skill-name>/SKILL.md
 * Serves the same content as /SKILL.md under the discovery path.
 */
import { agentKitConfig } from "@/agent-kit/config/agent-kit.config";
import { buildSkillMarkdown, TEXT_HEADERS } from "@/agent-kit/lib/skill";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ skill: agentKitConfig.skill.name }];
}

export async function GET(_req: Request, { params }: { params: Promise<{ skill: string }> }) {
  const { skill } = await params;
  if (skill !== agentKitConfig.skill.name) {
    return new Response("Not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  return new Response(buildSkillMarkdown(agentKitConfig), { headers: TEXT_HEADERS });
}
