"use client";

/**
 * Optional list of the site's agent endpoints with a copy button per row.
 * ntwrk.party does not show this on its landing page; it is added so docs,
 * /agents or developer pages can list the endpoints the kit serves.
 */
import { useState } from "react";
import { agentKitConfig, type AgentKitConfig } from "../config/agent-kit.config";
import { copyText } from "./AgentPromptCard";
import { CheckIcon, CopyIcon } from "./icons";

export function EndpointReferenceList({ config = agentKitConfig, className = "" }: { config?: AgentKitConfig; className?: string }) {
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const rows = config.endpoints.filter((e) => e.listed !== false);

  const copy = async (path: string) => {
    const url = config.brand.siteUrl + path;
    if (await copyText(url)) {
      setCopiedPath(path);
      window.setTimeout(() => setCopiedPath(null), 1500);
    }
  };

  return (
    <ul className={`divide-y divide-border rounded-xl border border-border ${className}`}>
      {rows.map((e) => (
        <li key={e.method + e.path} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:gap-4">
          <span className="w-12 shrink-0 font-mono text-xs font-semibold text-muted-foreground">{e.method}</span>
          <div className="min-w-0 flex-1">
            <a href={e.path} className="break-all font-mono text-sm text-foreground underline-offset-4 hover:underline">
              {e.path}
            </a>
            <p className="mt-0.5 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{e.label}.</span> {e.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void copy(e.path)}
            aria-label={`Copy URL for ${e.path}`}
            className="grid size-9 shrink-0 place-items-center rounded-md border border-border text-foreground hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {copiedPath === e.path ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
          </button>
        </li>
      ))}
    </ul>
  );
}
