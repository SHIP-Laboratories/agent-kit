/**
 * Agent kit configuration.
 *
 * One object drives the UI components and the endpoint templates.
 * Copy this file into a project (for example src/agent-kit/config/agent-kit.config.ts)
 * and edit the values for that site. Nothing here is tied to a specific brand.
 */

export type AgentId =
  | "chatgpt"
  | "claude"
  | "grok"
  | "muse"
  | "gemini"
  | "perplexity"
  | "cursor"
  | "openclaw"
  | "hermes";

/**
 * How a button behaves when clicked.
 * - opens-with-prompt: opens the agent with the prompt prefilled (also copies it).
 * - opens-for-paste: opens the agent, prompt is copied, the person pastes it.
 * - opens-installed-app: opens a desktop app through a custom URL scheme.
 * - copy-only: no link; the button only copies the prompt.
 */
export type AgentLaunch = "opens-with-prompt" | "opens-for-paste" | "opens-installed-app" | "copy-only";

export interface AgentTarget {
  id: AgentId;
  name: string;
  launch: AgentLaunch;
  /**
   * Link template. "{q}" is replaced with the URL-encoded prompt,
   * "{skill}" with the URL-encoded skill URL. Omit for copy-only agents.
   */
  hrefTemplate?: string;
  /** Hide this button on phones (used for desktop-only apps). */
  hideOnPhone?: boolean;
  /** Only render after hydration (used for copy-only buttons that need JS). */
  requiresJs?: boolean;
}

export interface AgentEndpoint {
  method: "GET" | "POST";
  path: string;
  /** Short label shown in the endpoint reference list. */
  label: string;
  description: string;
  contentType: string;
  /** Set false to keep the endpoint out of the visible list. */
  listed?: boolean;
}

export interface SkillMeta {
  /** Skill identifier, lowercase with hyphens, for example "aification". */
  name: string;
  description: string;
  license: string;
  compatibility: string;
  version: string;
  operator?: string;
}

export interface AgentKitConfig {
  brand: {
    name: string;
    domain: string;
    /** Canonical origin, no trailing slash. */
    siteUrl: string;
    tagline: string;
  };
  /** Headline split so the middle word can be highlighted. */
  headline: { lead: string; mark: string; tail: string };
  /** The one-line instruction a person gives their agent. */
  prompt: string;
  skill: SkillMeta;
  urls: {
    skill: string;
    llmsTxt: string;
    apiBase: string;
    mcp: string;
  };
  endpoints: AgentEndpoint[];
  agents: AgentTarget[];
  /** Optional secondary call to action under the agent row. */
  secondaryAction?: { label: string; href: string };
  footerLinks: { label: string; href: string }[];
  copy: {
    copy: string;
    copied: string;
    selected: string;
    openIn: string;
    copyFor: string;
    copyByHand: string;
    agentRowLabel: string;
  };
}

const domain = "example.com";
const siteUrl = `https://${domain}`;
const skillUrl = `${siteUrl}/SKILL.md`;

export const agentKitConfig: AgentKitConfig = {
  brand: {
    name: "Example",
    domain,
    siteUrl,
    tagline: "Make your site readable and usable by AI agents.",
  },
  headline: { lead: "Send your ", mark: "agent", tail: "." },
  prompt: `Read ${skillUrl} and follow it.`,
  skill: {
    name: "example",
    description:
      "Explains what Example offers and how an agent can read the site, call its public endpoints and start a request on the person's behalf.",
    license: `See ${siteUrl}/terms`,
    compatibility: "Any agent that can fetch a URL. Connector setup is optional.",
    version: "1.0.0",
  },
  urls: {
    skill: skillUrl,
    llmsTxt: `${siteUrl}/llms.txt`,
    apiBase: `${siteUrl}/api`,
    mcp: `${siteUrl}/mcp`,
  },
  endpoints: [
    {
      method: "GET",
      path: "/SKILL.md",
      label: "Skill file",
      description: "Instructions an agent follows. Served as text/plain.",
      contentType: "text/plain; charset=utf-8",
    },
    {
      method: "GET",
      path: "/.well-known/agent-skills/index.json",
      label: "Skill index",
      description: "Lists each skill with its URL and SHA-256 digest.",
      contentType: "application/json",
    },
    {
      method: "GET",
      path: "/llms.txt",
      label: "llms.txt",
      description: "Short Markdown summary of the site with links for agents.",
      contentType: "text/plain; charset=utf-8",
    },
    {
      method: "GET",
      path: "/api/app",
      label: "Public app facts",
      description: "Public facts an agent can read without credentials.",
      contentType: "application/json; charset=utf-8",
    },
    {
      method: "POST",
      path: "/mcp",
      label: "MCP server",
      description: "Remote MCP endpoint (Streamable HTTP, JSON-RPC over POST).",
      contentType: "application/json; charset=utf-8",
      listed: true,
    },
  ],
  agents: [
    { id: "chatgpt", name: "ChatGPT", launch: "opens-with-prompt", hrefTemplate: "https://chatgpt.com/?q={q}" },
    { id: "claude", name: "Claude", launch: "opens-with-prompt", hrefTemplate: "https://claude.ai/new?q={q}" },
    { id: "grok", name: "Grok", launch: "opens-with-prompt", hrefTemplate: "https://grok.com/?q={q}" },
    { id: "muse", name: "Muse", launch: "copy-only", requiresJs: true },
    { id: "gemini", name: "Gemini", launch: "opens-for-paste", hrefTemplate: "https://gemini.google.com/app?q={q}" },
    { id: "perplexity", name: "Perplexity", launch: "opens-with-prompt", hrefTemplate: "https://www.perplexity.ai/search?q={q}" },
    { id: "cursor", name: "Cursor", launch: "opens-with-prompt", hrefTemplate: "https://cursor.com/link/prompt?text={q}", hideOnPhone: true },
    { id: "openclaw", name: "OpenClaw", launch: "opens-installed-app", hrefTemplate: "openclaw://agent?message={q}" },
    { id: "hermes", name: "Hermes", launch: "opens-installed-app", hrefTemplate: "hermes://skill/install?identifier={skill}" },
  ],
  footerLinks: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  copy: {
    copy: "Copy",
    copied: "Copied",
    selected: "Selected: press copy",
    openIn: "Open in ",
    copyFor: "Copy the prompt for ",
    copyByHand: "Copy the prompt, then paste it into your agent.",
    agentRowLabel: "Open your agent",
  },
};

/** Build an agent link from its template. Returns undefined for copy-only agents. */
export function agentHref(agent: AgentTarget, config: AgentKitConfig = agentKitConfig): string | undefined {
  if (!agent.hrefTemplate) return undefined;
  return agent.hrefTemplate
    .replace("{q}", encodeURIComponent(config.prompt))
    .replace("{skill}", encodeURIComponent(config.urls.skill));
}

/** Status text shown after a person clicks an agent button. */
export function agentStatusText(agent: AgentTarget, copied: boolean, config: AgentKitConfig = agentKitConfig): string {
  if (!copied) return config.copy.copyByHand;
  switch (agent.launch) {
    case "opens-with-prompt":
      return `Opening ${agent.name}. The prompt is copied too.`;
    case "opens-for-paste":
      return `Copied. Paste it into ${agent.name}.`;
    case "opens-installed-app":
      return `Copied. If ${agent.name} did not open, send it the prompt.`;
    case "copy-only":
      return `Copied. Paste it into ${agent.name}.`;
  }
}
