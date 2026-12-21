/**
 * Generic glyphs for the agent kit.
 *
 * These are simple, original line drawings (speech bubble, spark, terminal, and so on),
 * not copies of any company's logo. Each agent button shows one of them plus the agent's
 * name as a tooltip and aria-label. If you have permission to use an official brand
 * icon, swap it in through the `renderIcon` prop on AgentLaunchRow.
 */
import type { ReactElement, SVGProps } from "react";
import type { AgentId } from "../config/agent-kit.config";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function CopyIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function TerminalIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="m7 9 3 3-3 3M13 15h4" />
    </svg>
  );
}

export function AgentIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="7" width="16" height="12" rx="3" />
      <path d="M12 3v4M9 12.5v1.5M15 12.5v1.5" />
    </svg>
  );
}

export function LinkIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </svg>
  );
}

const glyphs: Record<AgentId, ReactElement> = {
  chatgpt: (
    <>
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z" />
      <path d="M8.5 10h7M8.5 12.5h4" />
    </>
  ),
  claude: (
    <>
      <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
    </>
  ),
  grok: (
    <>
      <path d="M5 19 19 5" />
      <path d="M5 5h6M5 5v6M19 19h-6M19 19v-6" />
    </>
  ),
  muse: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  gemini: (
    <>
      <path d="M12 3c.6 4.8 3.2 7.4 8 8-4.8.6-7.4 3.2-8 8-.6-4.8-3.2-7.4-8-8 4.8-.6 7.4-3.2 8-8Z" />
    </>
  ),
  perplexity: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5M11 7.5v7M7.5 11h7" />
    </>
  ),
  cursor: (
    <>
      <path d="m5 4 14 7.5-6.2 1.8L10.5 20z" />
    </>
  ),
  openclaw: (
    <>
      <path d="M7 4c0 6 2 9 5 9s5-3 5-9" />
      <path d="M12 13v7M8.5 17h7" />
    </>
  ),
  hermes: (
    <>
      <path d="M4 7h10l6 5-6 5H4l4-5z" />
    </>
  ),
};

export function AgentGlyph({ agent, ...props }: IconProps & { agent: AgentId }) {
  return (
    <svg {...base} {...props}>
      {glyphs[agent]}
    </svg>
  );
}
