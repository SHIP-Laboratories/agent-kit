# ntwrk.party agent-integration audit

Checked on Dec 20, 2026, around 4:12 PM ART (UTC-3), with plain `curl` requests. Read-only; nothing on the site was changed.
Raw responses are saved in `reference/raw/`.

## What the site is

ntwrk.party ("The Network") is a social/introductions service run by Eliza Research Corporation (from the `operator` field in `/SKILL.md`). People join by giving their own AI agent one line: `Read https://ntwrk.party/SKILL.md and follow it.` The agent reads the skill file, asks the person to add the site's MCP connector, drafts a profile, and the person finishes signup and consent in their own browser.

The same landing format is reused on three sister domains that serve the same app: `slop.date`, `peon.biz` and `friends.help`. Each shows `Read https://<its-domain>/SKILL.md and follow it.` and the same eight agent buttons. The skill index lists all four skills.

## Stack and delivery

- Server-rendered React (Vite/Rolldown bundle `/index-BDP5KHeF.js`, CSS `/index-CfxvVz1N.css`), hydrated on the client. The full landing markup is in the HTML, so agents that don't run JS still see the prompt and links.
- Hosted behind Cloudflare (`server: cloudflare`). `/mcp` responses also carry `x-railway-edge`, so the MCP server runs on Railway.
- Tailwind-style utility classes. Font: Host Grotesk. Colors are grayscale OKLCH tokens (`--background`, `--foreground`, `--primary`, `--border`, `--inverse`), with light and dark schemes. `--radius: .75rem`.
- Page config is passed to the client through data attributes on `#root`:
  - `data-brand-record`: `{"app":"Ntwrk","name":"The Network","domain":"ntwrk.party","keyword":"network","joinMode":"InviteOnly","accent":"Black","logo":"GraphMark","headlineLead":"Build your ","headlineMark":"network","headlineTail":".","skillName":"ntwrk-party"}`
  - `data-landing-links`: `{"prompt":"Read https://ntwrk.party/SKILL.md and follow it.","skillUrl":"https://ntwrk.party/SKILL.md","joinMessage":"join network","textLine":"+18087881821","messagesHref":"sms:+18087881821?body=join%20network"}`
- No JSON-LD, no canonical link, no Open Graph tags on the homepage.

Homepage response headers (selected): `content-type: text/html; charset=utf-8`, `access-control-allow-origin: *`, `cache-control: public, max-age=0, must-revalidate`, `x-frame-options: DENY`, `x-content-type-options: nosniff`, a strict CSP (`default-src 'self'`).

## Landing page UI, top to bottom

1. **Header**: logo mark (a small node graph in a rounded square) plus "The Network".
2. **Headline**: `<h1>` "Build your **network**." The middle word is a `<mark>` with `rounded-md bg-primary px-2 text-primary-foreground`. Classes: `max-w-4xl text-5xl ... sm:text-7xl lg:text-8xl font-semibold tracking-tighter`.
3. **Prompt box**: a bordered rounded rectangle (`rounded-xl border border-border p-2 pt-3.5 sm:flex-row sm:items-center ... sm:pl-5`) containing `<code class="... font-mono text-sm break-all ... select-all">Read https://ntwrk.party/SKILL.md and follow it.</code>`.
   - A **Copy** button is added only after hydration (initial state `copy: "CopyHidden"`). Labels: `Copy`, `Copied`, `Selected: press copy`. If `navigator.clipboard.writeText` fails, the code text is selected instead.
4. **Agent row**: `<nav aria-label="Open your agent" class="flex flex-wrap gap-2 mt-3.5">`. Each button is a 48×48 tile (`grid size-12 ... rounded-lg border border-border`) with a 20px brand icon, `aria-label="Open in <Agent>"`, a tooltip with the agent's name, and a hover lift (`hover:-translate-y-0.5`).
   - Server HTML shows 8 buttons: ChatGPT, Claude, Grok, Gemini, Perplexity, Cursor, OpenClaw, Hermes.
   - After hydration a 9th, **Muse**, appears. It is copy-only (a `<button>`, no link, `aria-label="Copy the prompt for Muse"`).
   - Cursor is hidden on phones.
   - Clicking a button copies the prompt and, where the link allows, opens the agent with the prompt prefilled.
5. **Secondary action**: a dark button "Use in iMessage" with a speech-bubble icon, linking to `sms:+18087881821?body=join%20network`. On devices that can't open Messages, it copies `join network` and shows the number.
6. **Status line**: `<p role="status" class="min-h-6 text-sm text-muted-foreground mt-5">`, empty until an action happens.
7. **Footer**: Privacy, Terms.

There is no Human/Agent mode switcher, no endpoint directory, no curl snippet and no step-by-step onboarding cards on the landing page. The whole pattern is: headline, one prompt, agent buttons, status line.

### Agent links (from the HTML and bundle)

| Agent | Behavior | Link |
| --- | --- | --- |
| ChatGPT | opens with prompt prefilled | `https://chatgpt.com/?q={q}` |
| Claude | opens with prompt prefilled | `https://claude.ai/new?q={q}` |
| Grok | opens with prompt prefilled | `https://grok.com/?q={q}` |
| Muse | copy only (JS only) | none |
| Gemini | opens, person pastes | `https://gemini.google.com/app?q={q}` |
| Perplexity | opens with prompt prefilled | `https://www.perplexity.ai/search?q={q}` |
| Cursor | opens with prompt prefilled, hidden on phones | `https://cursor.com/link/prompt?text={q}` |
| OpenClaw | opens installed app | `openclaw://agent?message={q}` |
| Hermes | opens installed app, skill install | `hermes://skill/install?identifier={skill}` |

`{q}` is the URL-encoded prompt; `{skill}` is the URL-encoded skill URL.

### Status messages (from the bundle)

- "Opening ChatGPT. The prompt is copied too." (same pattern for Claude, Grok, Perplexity, Cursor)
- "Copied. Paste it into Gemini." / "Copied. Paste it into Muse."
- "Copied. If OpenClaw did not open, send it the prompt." (same for Hermes)
- "Copy the prompt, then paste it into your agent." (when copying failed)
- "Message copied. Text it to {number} if iMessage did not open." / "Text “{message}” to {number}."

### Images and icons

- Agent buttons use inline SVG brand logos in `currentColor` (ChatGPT knot, Claude starburst, Grok, Gemini sparkle, Perplexity, Cursor cube, OpenClaw, Hermes). These are third-party trademarks and are not copied into this kit.
- Logo and favicons: the node-graph mark, with a dark and a light favicon variant (`/favicon-b091f3aa.svg`, `/favicon-49158246.svg`).
- The iMessage button uses a speech-bubble glyph.

## Endpoints

| Path | Status | Content-Type | Notes |
| --- | --- | --- | --- |
| `/` with `Accept: text/html` | 200 | text/html | Landing page |
| `/` with `Accept: text/markdown` | 200 | text/html | No Markdown negotiation; same HTML, no `Vary: Accept` |
| `/SKILL.md` | 200 | text/plain; charset=utf-8 | 11,955 bytes, `cache-control: public, max-age=300`, ETag, CORS `*` |
| `/skill.md` (lowercase) | 404 | text/html | Case-sensitive |
| `/.well-known/agent-skills/index.json` | 200 | application/json | Agent Skills discovery index, schema `https://schemas.agentskills.io/discovery/0.2.0/schema.json` |
| `/.well-known/agent-skills/ntwrk-party/SKILL.md` | 200 | text/plain | Byte-identical to `/SKILL.md`; SHA-256 matches the index `digest` |
| `/api/app` | 200 | application/json | Public app facts: id, name, domain, joinMode, min ages, consent text and version |
| `/mcp` GET | 405 | application/json | `allow: POST, OPTIONS`; body says "Method not allowed. Use POST." |
| `/mcp` POST `initialize` | 200 | application/json | MCP server `the-network` v1.0.0, protocol 2025-06-18, tools capability, server instructions |
| `/mcp` POST `tools/list` | 200 | application/json | 14 tools (below) |
| `/mcp/openai` GET | 405 | application/json | ChatGPT-specific connector path named in the skill file |
| `/.well-known/oauth-authorization-server` | 200 | application/json | OAuth 2.1 metadata: authorize, token, register, revoke; PKCE S256; `service_documentation` points to `/SKILL.md` |
| `/.well-known/oauth-protected-resource` | 200 | application/json | Resource `https://ntwrk.party/mcp`, scopes, `resource_documentation` points to `/SKILL.md` |
| `/.well-known/oauth-protected-resource/mcp` | 200 | application/json | Same as above |
| `/robots.txt` | 200 | text/plain | `User-agent: *` / `Allow: /` (23 bytes) |
| `/privacy`, `/terms`, `/lanes` | 200 | text/html | Linked pages |
| `/llms.txt`, `/llms-full.txt`, `/skills.md`, `/agent.md`, `/agents.md`, `/agents.txt`, `/heartbeat.md`, `/openapi.json`, `/sitemap.xml`, `/.well-known/agent-card.json`, `/.well-known/agent.json`, `/.well-known/api-catalog`, `/.well-known/mcp.json`, `/.well-known/mcp/server-card.json`, `/.well-known/ai-plugin.json`, `/index.md` | 404 | text/html | Not served |

### Skill index contents

`skills[]` entries: `ntwrk-party`, `slop-date`, `peon-biz`, `friends-help`, each with `type: "skill-md"`, a description, a relative `url` under `/.well-known/agent-skills/<name>/SKILL.md`, and `digest: "sha256:..."`.

### SKILL.md structure

YAML front matter: `name`, `description`, `license`, `compatibility`, `metadata` (`app`, `site`, `operator`, `version: "1.5.1"`). Then a title, a short "Talk like a person" style section, a numbered 10-step signup flow written as instructions to the agent, and a "Safety, privacy and account controls" section. Steps carry HTML comments like `<!-- agentSignup: checkConnectorSetup ... -->`. The file tells the agent to give the connector endpoint `https://ntwrk.party/mcp` (in ChatGPT, `https://ntwrk.party/mcp/openai`), to read `https://ntwrk.party/api/app`, and never to ask for phone numbers or verification codes.

### MCP tools (from `tools/list`)

`app_info`, `start_signup`, `prepare_signup`, `check_status`, `get_context`, `read_profile`, `submit_profile`, `set_availability`, `set_red_lines`, `manage_domains`, `list_looking_for`, `pause_looking_for`, `resume_looking_for`, `get_updates`.

OAuth scopes: `apps:read`, `membership:read`, `profile:write`, `profile:read`.

## What the kit takes from this

- The landing format: highlighted headline, one copyable prompt pointing at `/SKILL.md`, a row of agent buttons that copy the prompt and open the agent, and a status line.
- The endpoints: `/SKILL.md`, `/.well-known/agent-skills/index.json` with digests, `/.well-known/agent-skills/<name>/SKILL.md`, `/api/app`, permissive `robots.txt`.
- Not copied: ntwrk.party's brand mark, name, and third-party brand logos. The kit uses generic glyphs.
- Added beyond ntwrk.party, because the AEO checklist uses them: `/llms.txt`, `Accept: text/markdown` negotiation, and an endpoint reference list component.
