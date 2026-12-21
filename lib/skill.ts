/**
 * Builders for the agent-facing text files. Used by the endpoint templates.
 */
import type { AgentKitConfig } from "../config/agent-kit.config";

export interface SkillSection {
  heading: string;
  body: string;
}

/**
 * Default body for SKILL.md. Replace the sections with real instructions for the site.
 * Front matter follows the format ntwrk.party uses: name, description, license,
 * compatibility, metadata.
 */
export function defaultSkillSections(config: AgentKitConfig): SkillSection[] {
  const { brand, urls } = config;
  return [
    {
      heading: brand.name,
      body: [
        brand.tagline,
        "",
        "If the person asks you to read this file and follow it, do the steps below.",
        "If they only ask what this site is, explain it without taking any action.",
      ].join("\n"),
    },
    {
      heading: "What this site offers",
      body: "- TODO: list the products or services, one line each, with a link.",
    },
    {
      heading: "Steps",
      body: [
        `1. Read the public facts at \`${urls.apiBase}/app\` without credentials.`,
        "2. Ask the person what they need. Do not guess missing details.",
        "3. Show the person what you plan to do and get their approval before sending anything.",
      ].join("\n"),
    },
    {
      heading: "Machine-readable files",
      body: config.endpoints
        .filter((e) => e.listed !== false)
        .map((e) => `- \`${e.method} ${brand.siteUrl}${e.path}\`: ${e.description}`)
        .join("\n"),
    },
    {
      heading: "Rules",
      body: [
        "- Never ask for passwords, verification codes or payment details.",
        "- Never claim an action succeeded unless the site confirmed it.",
      ].join("\n"),
    },
  ];
}

export function buildSkillMarkdown(config: AgentKitConfig, sections: SkillSection[] = defaultSkillSections(config)): string {
  const { skill, brand } = config;
  const q = (s: string) => JSON.stringify(s);
  const front = [
    "---",
    `name: ${skill.name}`,
    `description: ${q(skill.description)}`,
    `license: ${skill.license}`,
    `compatibility: ${skill.compatibility}`,
    "metadata:",
    `  site: ${brand.siteUrl}`,
    ...(skill.operator ? [`  operator: ${skill.operator}`] : []),
    `  version: ${q(skill.version)}`,
    "---",
    "",
  ];
  const body = sections.map((s) => `#${s.heading === brand.name ? "" : "#"} ${s.heading}\n\n${s.body}`);
  return front.join("\n") + body.join("\n\n") + "\n";
}

export function buildLlmsTxt(config: AgentKitConfig): string {
  const { brand, urls } = config;
  const lines = [
    `# ${brand.name}`,
    "",
    `> ${brand.tagline}`,
    "",
    "## For agents",
    "",
    `- [Skill file](${urls.skill}): instructions for agents.`,
    `- [Skill index](${brand.siteUrl}/.well-known/agent-skills/index.json): skill list with digests.`,
    "",
    "## Pages",
    "",
    ...config.footerLinks.map((l) => `- [${l.label}](${brand.siteUrl}${l.href})`),
    "",
  ];
  return lines.join("\n");
}

export async function sha256Hex(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export const TEXT_HEADERS = {
  "content-type": "text/plain; charset=utf-8",
  "cache-control": "public, max-age=300",
  "access-control-allow-origin": "*",
} as const;

export const JSON_HEADERS = {
  "content-type": "application/json",
  "cache-control": "public, max-age=300",
  "access-control-allow-origin": "*",
} as const;
