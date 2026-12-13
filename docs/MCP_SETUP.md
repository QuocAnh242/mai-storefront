# MCP & Cross-Machine AI Setup Guide — MAI KIM TUYẾN Store

Portable reference for setting up **Model Context Protocol (MCP)** servers and AI coding tools when working on `mai-shop-prj` from any machine.

---

## 1. Recommended MCP Stack (Keep <= 5 Active Servers)

Running too many MCP servers bloats every prompt with unused tool schemas ("Rule of 6"). Use this focused stack for `mai-shop-prj`:

| MCP Server | Purpose | Why It Matters Here |
|---|---|---|
| **Graphify MCP** (`graphifyy[mcp]`) | Local AST + Markdown knowledge graph queries | Impact analysis (`withAdminRoute`, `ProductCard`, etc.) with 0 LLM tokens |
| **Context7 MCP** (`@upstash/context7-mcp`) | Live, version-specific library documentation | Prevents hallucinating APIs for **Next.js 16.3**, **React 19.2**, **Zod 4**, **Tailwind v4** |
| **Supabase MCP** (`@supabase/mcp-server-supabase`) | Read-only schema, tables & RLS inspection | Lets the agent check DB tables/policies without reading every SQL migration file |
| **Serena MCP** (`oraios/serena`) *(Optional)* | LSP symbol-level code navigation & editing | Useful for large cross-file TypeScript refactors (70–95% fewer file-read tokens) |

---

## 2. Portable `mcp_config.json` Template

Copy the servers you need into `~/.gemini/antigravity/mcp_config.json` (or your IDE's MCP config). `uv` and `npx` automatically pull packages on first run:

```json
{
  "mcpServers": {
    "graphify": {
      "command": "uv",
      "args": [
        "run",
        "--with",
        "graphifyy",
        "--with",
        "mcp",
        "-m",
        "graphify.serve",
        "${workspace.path}/graphify-out/graph.json"
      ]
    },
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    },
    "supabase": {
      "command": "npx",
      "args": [
        "-y",
        "@supabase/mcp-server-supabase@latest",
        "--read-only",
        "--project-ref",
        "YOUR_SUPABASE_PROJECT_REF"
      ],
      "env": {
        "SUPABASE_ACCESS_TOKEN": "YOUR_SUPABASE_PAT"
      }
    }
  }
}
```

> **Security:** Never commit personal access tokens (`SUPABASE_ACCESS_TOKEN`) into git. Keep them only in your local `~/.gemini/antigravity/mcp_config.json`.

---

## 3. New-Machine Bootstrap Checklist (Pull & Check)

When cloning `mai-shop-prj` onto a fresh machine, run these commands once:

```bash
# 1. Install Node dependencies & Playwright Chromium (for ui:snap & E2E)
npm install
npx playwright install chromium

# 2. Install Graphify CLI + MCP + file watcher
uv tool install --with watchdog "graphifyy[mcp]"

# 3. Build the local knowledge graph & Antigravity integration
graphify update .
graphify antigravity install

# 4. Verify environment, architecture, design ratchet, tests & build
npm run harness
```

*(Optional)* Install `repomix` (`npx repomix --compress`) if you ever need a compressed AST snapshot of the repository for external architecture audits.
