# Agent kit

Reusable agent-integration kit for Next.js App Router + Tailwind/shadcn projects. The landing block and public endpoints follow the format used by [ntwrk.party](https://ntwrk.party/): a one-line prompt, a copy button, a row of agent launchers, and machine-readable files such as `/SKILL.md`.

![Agent kit preview](./assets/preview-card.png)

## Install

From a Next.js project that already has shadcn/ui:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/SHIP-Laboratories/agent-kit/main/r/agent-kit.json
```

UI only (config, components, icons):

```bash
npx shadcn@latest add https://raw.githubusercontent.com/SHIP-Laboratories/agent-kit/main/r/agent-kit-ui.json
```

Endpoints only (config, lib, App Router routes, middleware):

```bash
npx shadcn@latest add https://raw.githubusercontent.com/SHIP-Laboratories/agent-kit/main/r/agent-kit-endpoints.json
```

The full item writes files to:

- `agent-kit/config/`, `agent-kit/lib/`, `agent-kit/components/`
- `app/SKILL.md/route.ts`
- `app/.well-known/agent-skills/index.json/route.ts`
- `app/.well-known/agent-skills/[skill]/SKILL.md/route.ts`
- `app/llms.txt/route.ts`
- `app/api/app/route.ts`
- `app/robots.ts`
- `app/md/[[...path]]/route.ts`
- `middleware.ts` (rewrites `Accept: text/markdown` to `/md/...`)
- `agent-kit/next.config.rewrites.ts` (optional `/skill.md` alias)

If the project already has `middleware.ts` or `app/robots.ts`, merge those files after install.

Then put the block on a page:

```tsx
import { AgentIntegrationSection } from "@/agent-kit/components";

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-24">
      <AgentIntegrationSection />
    </main>
  );
}
```

To list endpoints on a docs or agents page, add `<EndpointReferenceList />`.

## Configure

Edit `agent-kit/config/agent-kit.config.ts`.

Set these first:

- `brand.name`, `brand.domain`, `brand.siteUrl`, `brand.tagline`
- `headline.lead`, `headline.mark`, `headline.tail`
- `skill.name`, `skill.description`, `skill.license`, `skill.version`

`prompt`, `urls.skill`, and the other public URLs are derived from `domain`. Update `agents` if a launcher should be hidden or pointed at a different URL. Optional `secondaryAction` adds a button under the agent row.

Replace the placeholder copy in `defaultSkillSections` in `agent-kit/lib/skill.ts`, or pass your own sections to `buildSkillMarkdown`. The skill index digest is computed from the generated file.

After deploy:

```bash
curl -sI https://<domain>/SKILL.md
curl -s  https://<domain>/.well-known/agent-skills/index.json
curl -s  https://<domain>/llms.txt
```

## Folders

```
config/                 typed site config
lib/                    SKILL.md, llms.txt, digests, response headers
components/             landing block, prompt card, agent row, icons
endpoints/              Next.js App Router templates
assets/                 preview image, generic glyphs, badges
reference/              ntwrk.party audit notes and saved responses
r/                      built shadcn registry items with inline file content
scripts/build-registry.mjs
registry.json
```

Rebuild the registry after changing source files:

```bash
npm install
npm run build:registry
npm run typecheck
```

## Icons

Agent buttons use generic glyphs from `components/icons.tsx`, not official brand logos. To show logos you have the right to use, pass `renderIcon` to `AgentLaunchRow`:

```tsx
<AgentLaunchRow
  renderIcon={(agent) => <img src={`/agents/${agent.id}.svg`} alt="" className="size-5" />}
/>
```

`AgentIntegrationSection` renders `AgentLaunchRow` internally. Compose `HighlightedHeadline`, `AgentPromptCard`, `AgentLaunchRow`, and `AgentStatus` yourself when you need `renderIcon`.

## Notes

- Components use shadcn theme tokens (`border-border`, `text-foreground`, `bg-primary`, `text-muted-foreground`, `ring-ring`).
- The Copy button and the Muse button render after hydration. Without JavaScript the prompt stays visible and selectable.
- `/SKILL.md` is case-sensitive. Merge `agent-kit/next.config.rewrites.ts` into `next.config` if `/skill.md` should work too.
- MCP and OAuth endpoints are listed in the config and are not templated. They depend on each product's tools and auth.
