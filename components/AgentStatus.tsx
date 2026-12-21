"use client";

/** Live status line under the agent row. Keeps its height so the layout does not jump. */
export function AgentStatus({ message = "", className = "" }: { message?: string; className?: string }) {
  return (
    <p role="status" className={`min-h-6 text-sm text-muted-foreground ${className}`}>
      {message}
    </p>
  );
}
