# OpenCode Website Development Toolkit

Professional full-stack website development toolkit configured on OpenCode for Windows.

## 1. Environment detected

| Item | Value |
|------|-------|
| OS | Windows NT 10.0.26300.0 (AMD64) |
| OpenCode (desktop + CLI) | 2.5.1 (CLI: 1.4.4) |
| OpenCode install directory | `C:\Users\AMAAN\AppData\Local\Programs\ai.opencode.desktop\` |
| OpenCode executable | `...\ai.opencode.desktop\OpenCode.exe` |
| OpenCode CLI | `...\ai.opencode.desktop\resources\opencode-cli.exe` |
| Node.js | v24.11.1 (`C:\Program Files\nodejs\node.exe`) |
| npm | 11.6.2 (`C:\Program Files\nodejs\npm.cmd`) |
| git | 2.46.2.windows.1 (`C:\Program Files\Git\cmd\git.exe`) |
| Python | 3.13 (`C:\Users\AMAAN\AppData\Local\Programs\Python\Python313\python.exe`) |
| PowerShell | 5.1.26100.10248 (execution policy unrestricted — `npx.ps1` blocked; invoke `npx` via `cmd /c`) |
| Browser | Microsoft Edge + Google Chrome available |
| Project (this directory) | `C:\Users\AMAAN\Documents\Default Project` |

OpenCode background service is running on `http://127.0.0.1:28894`. Config changes apply live (`/reload`) — no restart required for config edits.

## 2. Configuration files

| File | Location | Purpose |
|------|----------|---------|
| `opencode.json` | Project root (`C:\Users\AMAAN\Documents\Default Project\opencode.json`) | Project-local MCP servers + Superpowers plugin |
| `package.json` | Project root | Project-local `@google/design.md` devDependency + npm scripts |
| `~/.config/opencode/opencode.json(c)` | `C:\Users\AMAAN\.config\opencode\` | Global OpenCode config (backed up) |
| `~/.config/opencode/service.json` | `C:\Users\AMAAN\.config\opencode\` | OpenCode service credentials (backed up) |
| `~/.config/opencode/cli.json(c)` | `C:\Users\AMAAN\.config\opencode\` | CLI/TUI preferences (backed up if present) |
| `.opencode/skills/` | Project root | 31 project-local skill directories |
| `.opencode/commands/` | Project root | Optional slash-command definitions |
| `node_modules/` | Project root | `@google/design.md` + transitive deps (project-local) |

### Project `opencode.json` contents

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "context7": {
        "type": "remote",
        "url": "https://mcp.context7.com/mcp"
      },
      "playwright": {
        "type": "local",
        "command": ["npx", "@playwright/mcp@latest"]
      },
      "shadcn": {
        "type": "local",
        "command": ["npx", "shadcn@latest", "mcp"]
      }
    }
  },
  "plugins": [
    "C:\\Users\\AMAAN\\.config\\opencode\\node_modules\\superpowers"
  ]
}
```

`opencode mcp add` was used for MCP servers (CLI preserves unrelated config). The Superpowers plugin path is absolute because OpenCode on Windows does not expand `~`.

## 3. Skills installed

31 skill directories in `.opencode/skills/` (project-local), discovered by OpenCode and advertised via the `skill` tool:

| Skill ID | Source | License | Commit / Version |
|----------|--------|---------|------------------|
| `ui-ux-pro-max` | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | MIT | 8b1c526 (main) |
| `unslop` | https://github.com/heydamir/unslop | CC BY 4.0 | 896748a (main) |
| `vercel-react-best-practices` | https://github.com/vercel-labs/agent-skills | MIT | 18e8440 (main) |
| `vercel-web-design-guidelines` | https://github.com/vercel-labs/agent-skills | MIT | 18e8440 (main) |
| `adyosmani-*` (26 skills) | https://github.com/addyosmani/agent-skills | MIT | 57d90c8 (main) |
| `karpathy-guidelines` | https://github.com/multica-ai/andrej-karpathy-skills | MIT | 2c60614 (main) |

Superpowers plugin (`obra/superpowers` v7.1.0, MIT) installed via npm into `C:\Users\AMAAN\.config\opencode\node_modules\superpowers` and registered in `opencode.json`. It contributes 15 skills:

`brainstorming`, `diagnosing-superpowers`, `dispatching-parallel-agents`, `executing-plans`, `finishing-a-development-branch`, `receiving-code-review`, `requesting-code-review`, `subagent-driven-development`, `systematic-debugging`, `test-driven-development`, `using-git-worktrees`, `using-superpowers`, `verification-before-completion`, `writing-plans`, `writing-skills`.

### Skill attribution preserved

- `ui-ux-pro-max`: MIT, Next Level Builder — `LICENSE` copied into `.opencode/skills/ui-ux-pro-max/`
- `unslop`: CC BY 4.0, Damir Sokolovsky (@heydamir) — credit retained in `SKILL.md`, `LICENSE` copied
- vercel-labs / addyosmani agent skills: MIT — `LICENSE` present in source clones (staging dir)
- karpathy guidelines: MIT — `LICENSE` not present in repo; guidelines MIT per README
- Superpowers: MIT, Prime Radiant — npm package

### How to use skills

Run any task through the matching skill first (per `using-superpowers` / `using-agent-skills` meta-skills):

```
skill({ id: "<skill-id>" })
```

Examples:
- New feature/spec → `spec-driven-development` → `incremental-implementation` → `test-driven-development`
- Bug / failure → `systematic-debugging` or `debugging-and-error-recovery`
- UI/UX design → `ui-ux-pro-max`, `vercel-web-design-guidelines`, `unslop`
- React/Next.js code → `vercel-react-best-practices`, `frontend-ui-engineering`
- Code review → `code-review-and-quality` / `requesting-code-review`
- Accessibility audit → `accessibility-engineering`
- Before claiming completion → `verification-before-completion`
- Deciding which skill applies → `using-superpowers` / `using-agent-skills`

Project-local skills take precedence over global skills for the same ID.

### Uninstall a skill

```
Remove-Item -Recurse -Force .opencode\skills\<skill-id>
```
Then `/reload` in OpenCode.

## 4. MCP servers

| Server | Type | Command / URL | Status | Notes |
|--------|------|---------------|--------|-------|
| `context7` | remote | `https://mcp.context7.com/mcp` | Connected | Up-to-date library docs. **OAuth sign-in required** — run `/mcps` in OpenCode, select context7, and sign in via the browser. Credentials stored outside project config. |
| `playwright` | local | `npx @playwright/mcp@latest` | Connected | 25 browser-automation tools. Requires Playwright browsers (`npx playwright install chromium`) for headed automation; works for accessibility snapshots without a display. |
| `shadcn` | local | `npx shadcn@latest mcp` | Failed — deferred | `shadcn@4.24.1` crashes on Node 24 (`ERR_MODULE_NOT_FOUND` for `@modelcontextprotocol/server/dist/stdio.mjs`). Upstream issue; retry after shadcn publishes a Node 24-compatible release. |

### MCP management commands

```
opencode mcp list              # connection state
opencode mcp add <name> --url <url>    # add remote server
opencode mcp add <name> -- <cmd...>    # add local server
opencode mcp auth <name>               # OAuth sign-in
opencode mcp logout <name>             # clear OAuth credentials
```

Remove a server by deleting its entry from `opencode.json`.

## 5. Design system tooling (design.md)

| Item | Value |
|------|-------|
| Package | `@google/design.md` 0.5.0 (Apache-2.0) |
| Install scope | Project-local devDependency (`package.json`, `node_modules/`) |
| Binary | `node_modules\.bin\designmd` (use `designmd`, not `design.md`, on Windows/PowerShell) |
| Starter tokens | `design-tokens\DESIGN.md` |

### npm scripts (in `package.json`)

```
npm run design:lint        # lint DESIGN.md (structured JSON findings)
npm run design:diff        # compare two DESIGN.md files
npm run design:export      # export tokens to Tailwind / DTCG formats
npm run design:spec        # print the DESIGN.md format spec
```

### Direct invocation (PowerShell execution policy blocks `npx.ps1`)

```powershell
cmd /c "npx -p @google/design.md designmd lint DESIGN.md"
# or via the local binary
node node_modules\.bin\designmd lint DESIGN.md
```

### Verification performed

`designmd lint` on a sample `DESIGN.md` returned structured findings (0 errors, 1 warning, 3 infos) — tooling works end-to-end.

### Uninstall

```powershell
npm uninstall @google/design.md
Remove-Item -Recurse -Force design-tokens
```

## 6. Deferred / incompatible tools

| Tool | Reason | What to do later |
|------|--------|------------------|
| `shadcn` MCP server | `shadcn@4.24.1` crashes on Node 24 (ESM module resolution failure in `@modelcontextprotocol/server`) | Retry `opencode mcp add shadcn -- npx shadcn@latest mcp` after shadcn publishes a Node 24-compatible release, or pin an older working version |
| `context-mode` plugin (mksglu/context-mode) | Requires Node >= 24.15.0; system has Node 24.11.1 | Upgrade Node to >=24.15.0, then `opencode plugin add context-mode` |

No paid services were used. All skill/MCP data is free and local except Context7 OAuth (free tier, optional API key at context7.com/dashboard).

## 7. Backups

Taken before any configuration change:

```
C:\Users\AMAAN\.config\opencode\backups\toolkit-20261215-030609\
  service.json   (global OpenCode service credentials)
```

Project-local `opencode.json` and `package.json` are created fresh in this project directory (no prior project config existed to back up).

## 8. Usage checklist before building anything

1. **Check which skill applies** — invoke `using-superpowers` / `using-agent-skills` first (mandatory per the skill system).
2. **Load the matching skill** via the `skill` tool before acting.
3. **For library/framework code** — call Context7 docs *before* writing code that uses the library (`context7` MCP must be signed in via `/mcps`).
4. **Design first** — use `ui-ux-pro-max` (`--design-system`) for UI direction; `design-tokens/DESIGN.md` is the starter token file.
5. **Verify before completion** — run `verification-before-completion` and confirm test/build output before claiming done.
6. **Do not start website development yet** — toolkit configuration is complete; development begins on your next instruction.

## 9. Uninstall the whole toolkit

```powershell
# Remove project-local config & skills
Remove-Item -Recurse -Force opencode.json, package.json, node_modules, .opencode, design-tokens, TOOLKIT.md

# Remove Superpowers from OpenCode plugins (edit opencode.json globally if added there)
# Remove global Superpowers npm install
npm uninstall superpowers --prefix "$HOME\.config\opencode"
```

MCP server entries live in `opencode.json`; delete the file or the `mcp.servers` block to remove them.

---

**Installed and verified.** OpenCode 2.5.1 + 31 project skills + Superpowers plugin (15 skills) + Context7 + Playwright MCP + design.md tooling. `shadcn` MCP and `context-mode` are deferred (see §6). No restart required; config changes apply live via `/reload`.
