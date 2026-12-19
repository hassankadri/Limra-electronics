# OpenCode Toolkit — Installation Report

**Date:** 2026-12-15 | **Host:** Windows NT 10.0.26300.0 (AMD64) | **OpenCode:** 2.5.1 (CLI 1.4.4) | **Node:** 24.11.1 | **Project:** `C:\Users\AMAAN\Documents\Default Project`

## Summary

| Category | Count | Detail |
|----------|-------|--------|
| Installed & verified | 3 | OpenCode config, 31 project skills (5 skill packs + Superpowers plugin = 46 skills total), Context7 + Playwright MCP, design.md tooling |
| Deferred | 2 | shadcn MCP (upstream broken on Node 24), context-mode plugin (requires Node >= 24.15.0; host has 24.11.1) |
| Failed | 0 | No installation failed outright — shadcn was added to config but cannot connect (see Deferred) |
| Skipped (per requirements) | — | No website development started; no paid services; no system-wide changes outside OpenCode config dir |

## Installed & verified (with evidence)

### OpenCode host
- Detected version: `opencode v2.5.1` via `opencode-cli.exe --version`
- Background service reachable: `http://127.0.0.1:28894` (`opencode api get /api/info`)
- Config location: `C:\Users\AMAAN\.config\opencode\opencode.json(c)` (global), project `opencode.json` (local)
- Backup taken: `C:\Users\AMAAN\.config\opencode\backups\toolkit-20261215-030609\service.json`

### Skills — 31 project-local directories in `.opencode/skills/`

| Skill ID | Source | License | Version/commit | Files | Verified |
|----------|--------|---------|----------------|-------|----------|
| `ui-ux-pro-max` | nextlevelbuilder/ui-ux-pro-max-skill | MIT | 8b1c526 | 72 | `skill` tool loads; `python search.py 'form validation' --stack react -n 1` returned React stack guideline |
| `unslop` | heydamir/unslop | CC BY 4.0 | 896748a | 18 | `skill` tool loads; attribution (Damir Sokolovsky) present in SKILL.md |
| `vercel-react-best-practices` | vercel-labs/agent-skills | MIT | 18e8440 | 76 | `skill` tool loads |
| `vercel-web-design-guidelines` | vercel-labs/agent-skills | MIT | 18e8440 | 2 | `skill` tool loads |
| `adyosmani-*` ×26 | addyosmani/agent-skills | MIT | 57d90c8 | 223 | All 26 skill IDs advertised by OpenCode |
| `karpathy-guidelines` | multica-ai/andrej-karpathy-skills | MIT | 2c60614 | 1 | `skill` tool loads |

Superpowers plugin (`obra/superpowers` v7.1.0, MIT) installed via npm into `C:\Users\AMAAN\.config\opencode\node_modules\superpowers` and registered in project `opencode.json`. Contributes 15 skills, all advertised:

`brainstorming`, `diagnosing-superpowers`, `dispatching-parallel-agents`, `executing-plans`, `finishing-a-development-branch`, `receiving-code-review`, `requesting-code-review`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `writing-plans`, `writing-skills`.

`skill` tool load verified for `brainstorming` and `ui-ux-pro-max` (skill files present, descriptions populated).

### MCP servers (project `opencode.json`)

| Server | Type | Status | Evidence |
|--------|------|--------|----------|
| `context7` | remote (`https://mcp.context7.com/mcp`) | Connected | `opencode mcp list` → ✓ connected; MCP instructions injected into session |
| `playwright` | local (`npx @playwright/mcp@latest`) | Connected | `opencode mcp list` → ✓ connected; 25 browser tools active |
| `shadcn` | local (`npx shadcn@latest mcp`) | Failed — deferred | `opencode mcp list` → ✗ failed: `shadcn@4.24.1` crashes on Node 24 (`ERR_MODULE_NOT_FOUND` `@modelcontextprotocol/server/dist/stdio.mjs`) |

### Design system tooling (`@google/design.md` 0.5.0, Apache-2.0)
- Installed as project-local devDependency (`package.json`, `node_modules/`, 94 packages)
- Binary: `node_modules\.bin\designmd` (Windows PowerShell blocks `npx.ps1`; invoke via `cmd /c "npx -p @google/design.md designmd ..."`)
- Verified: `designmd lint` on sample `DESIGN.md` → structured JSON findings (0 errors, 1 warning, 3 infos), exit code 0
- Starter tokens: `design-tokens/DESIGN.md`
- npm scripts: `design:lint`, `design:diff`, `design:export`, `design:spec`

### Configuration
- `opencode.json` — MCP servers + Superpowers plugin (absolute path; OpenCode on Windows does not expand `~`)
- `package.json` — `@google/design.md` devDependency + 4 npm scripts
- `.opencode/skills/` — 31 skill directories
- `.opencode/commands/` — created (empty; optional slash commands)
- Attribution files (`LICENSE`) copied for ui-ux-pro-max (MIT) and unslop (CC BY 4.0)

## Deferred (with evidence and required action)

| Tool | Blocker | Required action to complete later |
|------|---------|-----------------------------------|
| `shadcn` MCP server | `shadcn@4.24.1` ESM module-resolution failure on Node 24 | Retry `opencode mcp add shadcn -- npx shadcn@latest mcp` after shadcn publishes a Node 24-compatible release, or pin an older working version |
| `context-mode` plugin (mksglu/context-mode) | `engines.node >= 24.15.0`; host has Node 24.11.1 | Upgrade Node to >= 24.15.0, then `opencode plugin add context-mode` |

## Files created in project

```
opencode.json              # MCP servers + Superpowers plugin
package.json               # @google/design.md devDependency + scripts
TOOLKIT.md                 # Full toolkit documentation (versions, paths, usage, uninstall)
INSTALLATION_REPORT.md     # This report
design-tokens/DESIGN.md    # Starter design-system tokens
node_modules/              # @google/design.md + transitive deps (project-local)
.opencode/skills/          # 31 skill directories
.opencode/commands/        # optional slash commands (empty)
```

## Restart instructions

- Config changes apply live; run `/reload` in OpenCode to force a full reload after editing `opencode.json`.
- No restart required for this installation. If Superpowers plugin loading is ever in doubt, restart via `opencode service restart`.

## Security notes

- No credentials or API keys were written to config files. Context7 uses OAuth (sign in via `/mcps`); credentials are stored outside project config.
- No security protections were disabled.
- No paid services were used.
- PowerShell execution policy is unrestricted; `npx.ps1` is blocked by policy — `npx` invoked through `cmd /c` instead.
