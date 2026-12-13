# Graphify Setup & Usage Guide — MAI KIM TUYẾN Store

Guide for using **Graphify** (`graphifyy`) to build and query a local codebase knowledge graph for `mai-shop-prj`.

---

## 1. Current Setup

- **CLI & MCP:** Installed `graphifyy[mcp]` (`v0.9.124`) with `watchdog==7.1.1` via `uv tool` (`graphify`, `graphify-mcp`).
- **Antigravity Integration:** Configured via `graphify antigravity install`, which generated:
  - Rule: [`.agents/rules/graphify.md`](../.agents/rules/graphify.md)
  - Workflow: [`.agents/workflows/graphify.md`](../.agents/workflows/graphify.md)
  - Skill: `~/.gemini/config/skills/graphify/SKILL.md`
- **Generated Artifacts (ignored in `.gitignore`):**
  - `graphify-out/graph.json` — Structural code knowledge graph (used for queries).
  - `graphify-out/GRAPH_REPORT.md` — Summary report (God Nodes, Community Hubs, Surprising Connections).
  - `graphify-out/graph.html` — Interactive visual graph (open in any browser).

### Initial Scan Results (`2026-12-02`)

- **Corpus:** 244 files (~88,823 words)
- **Graph:** 1,057 nodes · 3,014 edges · 58 communities (0 LLM tokens)
- **Top God Nodes:** `Button()`, `Product`, `Card()`, `Input()`, `isSupabaseConfigured()`, `ok()`, `fail()`

---

## 2. Common Commands

### Update the graph after code changes (0 LLM tokens)

```bash
graphify update .
```

If you deleted files or refactored heavily and the node count decreased:

```bash
graphify update . --force
```

### Watch for changes during development

```bash
graphify watch .
```

### Query the graph from the terminal

```bash
# Explain a node (component, function, or file) and its connections
graphify explain "withAdminRoute"

# Find the shortest dependency path between two nodes
graphify path "ProductCatalogView.tsx" "products.ts"

# Print a specific Markdown section from indexed docs
graphify section "Layered Directory Structure"
```

### Regenerate interactive HTML map

```bash
graphify export html
```

### Install/check Git hooks for automatic updates (optional)

```bash
graphify hook install
graphify hook status
```

### Watch Node Map

```bash
xdg-open graphify-out/graph.html
```

---

## 3. Enable Graphify MCP Server for Antigravity (Optional)

To let Antigravity call Graphify tools directly over MCP, add this configuration to `~/.gemini/antigravity/mcp_config.json`:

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
    }
  }
}
```

---

## 4. Project-Specific Notes

- `graphify-out/` is listed in `.gitignore` to keep git status clean.
- The harness wraps Graphify via `scripts/graph.mjs`:
  ```bash
  npm run graph:update   # graphify update . (skips with a warning if graphify is not installed)
  npm run check:graph    # update + fail on circular imports (part of npm run harness)
  ```
- For architecture boundary and dead-code verification, continue running:
  ```bash
  npm run harness:quick
  ```
- `.sql` files under `supabase/migrations/` are not AST-parsed unless `graphifyy[sql]` (`tree_sitter_sql`) is installed; read migration files directly when modifying database schemas or RLS policies.

---

## 5. Context Recipes for Docs and Code

The docs hub uses unique, prefixed headings so one section can be fetched without opening the file:

| Need | Command |
| :--- | :--- |
| Where should this code go? | `graphify section "Architecture: Placement Table"` |
| Allowed imports between layers | `graphify section "Architecture: Dependency Direction"` |
| Request flow for storefront / admin / webhooks | `graphify section "Architecture: Data Flows"` |
| Why checkout is disabled | `graphify section "ADR-001: Zalo-First Commerce, Online Checkout Fenced"` |
| Known debt before refactoring | `graphify section "Progress: Known Issues and Debt"` |
| Impact of changing a helper | `graphify affected "isContactProduct"` |
| Hubs worth extra care | `graphify god-nodes` |

If a newly written doc section is not found, run `npm run graph:update` first. Doc headings must stay unique across `docs/` (`npm run check:docs` enforces it).
