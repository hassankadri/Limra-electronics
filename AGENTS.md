# AGENTS.md — Project Agent Instructions (persistent)

This file permanently enforces intelligent skill and MCP selection for every task in this project. It applies to all future sessions. Do not delete or weaken these rules.

## 1. Mandatory rule — check skills BEFORE any response or action

Before you answer, clarify, explore files, or write code, determine which skill applies to the task and invoke it with OpenCode's native `skill` tool:

```
skill({ id: "<skill-id>" })
```

- **User instructions (CLAUDE.md, AGENTS.md, direct requests) take precedence over skills.**
- Skills override default behavior.
- If you are unsure which skill applies, invoke `using-superpowers` / `adyosmani-using-agent-skills` first to decide.
- Never claim a skill or tool was used without actually invoking it.

## 2. Skill → task mapping (verified installed identifiers)

Actual skill IDs were verified against `.opencode/skills/` and the Superpowers plugin (`opencode.json`) before writing this table. Use these exact IDs.

| Task | Skill(s) to invoke | Skill ID(s) |
|------|-------------------|-------------|
| UI/UX design, interface direction, visual design system | UI UX Pro Max | `ui-ux-pro-max` |
| Frontend development (React components, pages, data fetching, layout, state) | Frontend UI Engineering | `adyosmani-frontend-ui-engineering` |
| Frontend development (React/Next.js performance, bundle optimization) | Vercel React Best Practices | `vercel-react-best-practices` |
| Visual refinement — unslop AI-generated UI, polish spacing/color/type/layout | Unslop | `unslop` |
| Visual refinement — web design guidelines / interface guidelines audit | Vercel Web Design Guidelines | `vercel-web-design-guidelines` |
| Architecture, planning, task breakdown, specs | Superpowers (planning family) | `writing-plans`, `planning-and-task-breakdown`, `spec-driven-development`, `brainstorming`, `incremental-implementation` |
| Debugging — root-cause analysis, test failures, build breaks | Systematic Debugging | `systematic-debugging` |
| Testing — red-green-refactor, prove logic works | Test-Driven Development | `test-driven-development` |
| Code review — multi-axis quality review before merging | Code Review and Quality | `adyosmani-code-review-and-quality` |
| Documentation — ADRs, decision records, docs drift detection | Documentation and ADRs | `adyosmani-documentation-and-adrs` |
| Browser testing, visual verification, DOM inspection, console/network logs | Playwright MCP | `playwright` MCP server |
| Design consistency — DESIGN.md tokens, lint/export/diff/spec | DESIGN.md validation CLI | `npm run design:lint` (etc.) |
| Library/framework API correctness before writing code | Context7 (official docs) | `context7` MCP server |

### Notes on the mapping

- `systematic-debugging` and `test-driven-development` come from the **Superpowers plugin** (registered in `opencode.json`), not `.opencode/skills/`. Invoke them with the same `skill({ id: "..." })` call.
- `adyosmani-debugging-and-error-recovery` and `adyosmani-test-driven-development` are also installed as alternatives; prefer the Superpowers variants above per this mapping, but either is acceptable when the primary is unavailable.
- `shadcn` MCP is configured in `opencode.json` but **failed/deferred** on Node 24 (see TOOLKIT.md §6). Do not rely on it; retry only after it publishes a Node 24-compatible release.
- `context7` requires OAuth sign-in via `/mcps` before it can return library docs.

## 3. Load skills on demand, avoid overlap

- Load **only relevant skills** for the current task. Do not load a stack of skills "just in case."
- Avoid overlapping workflows and unnecessary subagents. One skill per concern; do not invoke two skills that do the same thing in the same step.
- Avoid excessive token consumption — prefer targeted reads (`grep`, `glob`, targeted `read`) over dumping whole directories.

## 4. Karpathy guidelines (apply throughout development)

Follow Andrej Karpathy's development guidelines: iterate quickly, verify behavior empirically, keep changes small and incremental, prioritize working code over perfection, and instrument/observe so production behavior is visible and diagnosable.

## 5. Design consistency — DESIGN.md

- The project design system lives at `design-tokens/DESIGN.md`.
- Validate it with the design.md CLI:
  - `npm run design:lint` — lint DESIGN.md (structured JSON findings)
  - `npm run design:diff` — compare two DESIGN.md files
  - `npm run design:export` — export tokens to Tailwind / DTCG formats
  - `npm run design:spec` — print the DESIGN.md format spec
- On Windows, PowerShell blocks `npx.ps1`; invoke via `cmd /c "npx -p @google/design.md designmd ..."` or `node node_modules\.bin\designmd lint DESIGN.md`.

## 6. MCP server selection

| MCP server | Purpose | Status | When to use |
|------------|---------|--------|-------------|
| `context7` | Up-to-date library docs (official source) | Connected (OAuth sign-in required via `/mcps`) | Before writing code that uses any library/framework; verify API, options, defaults, limits, versions |
| `playwright` | Browser automation (25 tools), DOM/console/network, accessibility snapshots | Connected | Browser testing and visual verification |
| `shadcn` | shadcn/ui component MCP | Failed — deferred (Node 24 incompatibility) | Do not use; retry after upstream fix |

## 7. Persistence

These rules are persistent across all future sessions in this project. They apply to planning, implementation, debugging, testing, review, documentation, and design work. Do not modify unrelated configurations or start website development based on this file alone.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Limra Electronics redesign handoff

OpenCode must read root MOTION.md, DESIGN.md and IMPLEMENTATION.md before redesign work. Follow their motion, visual, copy, build-order and acceptance requirements. Root DESIGN.md governs the redesign where legacy tokens differ. Preserve these project rules. Use documented fallbacks only under their stated conditions. Report the trigger and impact of any fallback and obtain approval for other material deviations. Never silently downgrade the three signature experiences or imply that preview bookings are sent.
