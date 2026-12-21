import type { AgentKitConfig } from "../config/agent-kit.config";
import { agentKitConfig } from "../config/agent-kit.config";

/** Large headline with one highlighted word, as on the ntwrk.party landing page. */
export function HighlightedHeadline({
  headline = agentKitConfig.headline,
  className = "",
}: {
  headline?: AgentKitConfig["headline"];
  className?: string;
}) {
  return (
    <h1
      className={`max-w-4xl text-balance text-5xl font-semibold leading-snug tracking-tighter text-foreground sm:text-7xl lg:text-8xl ${className}`}
    >
      {headline.lead}
      <mark className="box-decoration-clone rounded-md bg-primary px-2 text-primary-foreground">{headline.mark}</mark>
      {headline.tail}
    </h1>
  );
}
