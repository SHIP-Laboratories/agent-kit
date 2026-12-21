"use client";

/**
 * Row of agent buttons under the prompt box.
 * Each button copies the prompt, then opens the agent (prefilled where the
 * agent's link supports it). Same behavior and classes as ntwrk.party.
 */
import { useEffect, useState, type ReactNode } from "react";
import {
  agentHref,
  agentKitConfig,
  agentStatusText,
  type AgentId,
  type AgentKitConfig,
  type AgentTarget,
} from "../config/agent-kit.config";
import { AgentGlyph } from "./icons";
import { copyText } from "./AgentPromptCard";

type Device = "unknown" | "phone" | "mac" | "other";

function detectDevice(): Device {
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod/.test(ua)) return "phone";
  if (/Macintosh|Mac OS X/.test(ua)) return navigator.maxTouchPoints > 1 ? "phone" : "mac";
  return "other";
}

export interface AgentLaunchRowProps {
  config?: AgentKitConfig;
  onStatus?: (message: string, agent: AgentTarget) => void;
  /** Provide official brand icons if you have the right to use them. */
  renderIcon?: (agent: AgentTarget) => ReactNode;
  className?: string;
}

const tile =
  "grid size-12 shrink-0 place-items-center rounded-lg border border-border bg-transparent text-foreground transition duration-200 ease-out hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground hover:text-background active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function AgentLaunchRow({ config = agentKitConfig, onStatus, renderIcon, className = "" }: AgentLaunchRowProps) {
  const [mounted, setMounted] = useState(false);
  const [device, setDevice] = useState<Device>("unknown");

  useEffect(() => {
    setMounted(true);
    setDevice(detectDevice());
  }, []);

  const visible = config.agents.filter((a) => {
    if (a.requiresJs && !mounted) return false;
    if (a.hideOnPhone && device === "phone") return false;
    return true;
  });

  const choose = async (agent: AgentTarget) => {
    const copied = await copyText(config.prompt);
    onStatus?.(agentStatusText(agent, copied, config), agent);
  };

  return (
    <nav aria-label={config.copy.agentRowLabel} className={`flex flex-wrap gap-2 ${className}`}>
      {visible.map((agent) => {
        const href = agentHref(agent, config);
        const label = (agent.launch === "copy-only" ? config.copy.copyFor : config.copy.openIn) + agent.name;
        const icon = renderIcon ? renderIcon(agent) : <AgentGlyph agent={agent.id as AgentId} className="size-5 shrink-0" />;
        const inner = (
          <>
            {icon}
            <span className="sr-only">{agent.name}</span>
          </>
        );
        return (
          <span key={agent.id} className="group relative inline-flex">
            {agent.launch === "copy-only" || !href ? (
              <button type="button" aria-label={label} title={agent.name} className={tile} onClick={() => void choose(agent)}>
                {inner}
              </button>
            ) : (
              <a
                href={href}
                target="_blank"
                rel="noopener"
                aria-label={label}
                title={agent.name}
                className={tile}
                onClick={() => void choose(agent)}
              >
                {inner}
              </a>
            )}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-full z-10 mt-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
            >
              {agent.name}
            </span>
          </span>
        );
      })}
    </nav>
  );
}
