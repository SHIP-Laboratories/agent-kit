"use client";

/**
 * Prompt box: the instruction a person gives their agent, in monospace,
 * with a Copy button. Mirrors the prompt box on ntwrk.party:
 * the button only appears after hydration, and if the clipboard is blocked
 * the prompt text is selected instead.
 */
import { useEffect, useRef, useState } from "react";
import { agentKitConfig, type AgentKitConfig } from "../config/agent-kit.config";

export type CopyState = "idle" | "copied" | "selected";

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function selectContents(el: HTMLElement | null) {
  const sel = typeof window !== "undefined" ? window.getSelection() : null;
  if (!el || !sel) return;
  const range = document.createRange();
  range.selectNodeContents(el);
  sel.removeAllRanges();
  sel.addRange(range);
}

export interface AgentPromptCardProps {
  config?: AgentKitConfig;
  /** Override the prompt text. Defaults to config.prompt. */
  prompt?: string;
  copyState?: CopyState;
  onCopied?: (copied: boolean) => void;
  className?: string;
}

export function AgentPromptCard({ config = agentKitConfig, prompt, copyState, onCopied, className = "" }: AgentPromptCardProps) {
  const text = prompt ?? config.prompt;
  const codeRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const [local, setLocal] = useState<CopyState>("idle");
  const state = copyState ?? local;

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (state === "idle") return;
    const t = window.setTimeout(() => setLocal("idle"), 2000);
    return () => window.clearTimeout(t);
  }, [state]);

  const onCopy = async () => {
    const ok = await copyText(text);
    if (!ok) selectContents(codeRef.current);
    setLocal(ok ? "copied" : "selected");
    onCopied?.(ok);
  };

  const label = state === "copied" ? config.copy.copied : state === "selected" ? config.copy.selected : config.copy.copy;

  return (
    <div
      className={`flex max-w-2xl flex-col items-stretch gap-2 rounded-xl border border-border p-2 pt-3.5 sm:min-h-16 sm:flex-row sm:items-center sm:gap-3 sm:py-2 sm:pl-5 ${className}`}
    >
      <code
        ref={codeRef}
        className="min-w-0 flex-1 select-all break-all px-2 pb-1.5 font-mono text-sm text-foreground sm:p-0 sm:py-2"
      >
        {text}
      </code>
      {mounted && (
        <button
          type="button"
          onClick={onCopy}
          className="h-11 min-w-20 shrink-0 rounded-lg bg-primary px-4 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {label}
        </button>
      )}
    </div>
  );
}
