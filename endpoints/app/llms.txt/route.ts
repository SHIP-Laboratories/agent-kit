/**
 * GET /llms.txt
 * Optional. ntwrk.party does not serve llms.txt (404); this template is included
 * because most AI answer engines and the AEO checklist look for it.
 */
import { agentKitConfig } from "@/agent-kit/config/agent-kit.config";
import { buildLlmsTxt, TEXT_HEADERS } from "@/agent-kit/lib/skill";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsTxt(agentKitConfig), { headers: TEXT_HEADERS });
}
