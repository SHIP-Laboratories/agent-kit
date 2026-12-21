/**
 * Markdown version of a page, reached through the middleware rewrite.
 * Serves the llms.txt summary for the home page and the skill file otherwise.
 * Replace with real per-page Markdown when the site has more pages.
 */
import { agentKitConfig } from "@/agent-kit/config/agent-kit.config";
import { buildLlmsTxt, buildSkillMarkdown } from "@/agent-kit/lib/skill";

const headers = {
  "content-type": "text/markdown; charset=utf-8",
  "cache-control": "public, max-age=300",
  Vary: "Accept",
};

export async function GET(_req: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path } = await params;
  const body = !path || path.length === 0 ? buildLlmsTxt(agentKitConfig) : buildSkillMarkdown(agentKitConfig);
  return new Response(body, { headers });
}
