"use client";

/**
 * The full landing block: headline, prompt box, agent row, optional secondary
 * action, status line. Drop it into a page as <AgentIntegrationSection />.
 */
import { useState } from "react";
import { agentKitConfig, type AgentKitConfig } from "../config/agent-kit.config";
import { AgentLaunchRow } from "./AgentLaunchRow";
import { AgentPromptCard, type CopyState } from "./AgentPromptCard";
import { AgentStatus } from "./AgentStatus";
import { HighlightedHeadline } from "./HighlightedHeadline";

export function AgentIntegrationSection({
  config = agentKitConfig,
  showHeadline = true,
  className = "",
}: {
  config?: AgentKitConfig;
  showHeadline?: boolean;
  className?: string;
}) {
  const [status, setStatus] = useState("");
  const [copyState, setCopyState] = useState<CopyState | undefined>(undefined);
  const secondary = config.secondaryAction;

  return (
    <section className={`flex flex-col items-start ${className}`}>
      {showHeadline && <HighlightedHeadline headline={config.headline} />}
      <AgentPromptCard
        config={config}
        className="mt-9 w-full sm:mt-14"
        copyState={copyState}
        onCopied={(ok) => setCopyState(ok ? "copied" : "selected")}
      />
      <AgentLaunchRow config={config} className="mt-3.5" onStatus={(m) => setStatus(m)} />
      {secondary && (
        <div className="mt-7">
          <a
            href={secondary.href}
            className="inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-foreground px-6 text-base font-semibold text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {secondary.label}
          </a>
        </div>
      )}
      <AgentStatus message={status} className="mt-5" />
    </section>
  );
}
