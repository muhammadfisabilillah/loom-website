---
title: Roadmap
description: Loom Phases 1-7 are shipped in 0.4.4 (Phase 7 technical items landed in 0.4.1). Phase 8 (ecosystem) is planned — plugins and marketplace listings are not available yet.
---

Loom is built in phases, each with a definition of done. **Phases 1–7 are shipped** in the current release (0.4.4) — Phase 7's technical items landed in 0.4.1. Two Phase 7 evaluations (a paid team package, and revisiting marketplaces) remain planned and gated on real hosted usage. **Phase 8 (ecosystem) is in progress/planned** — its plugin/editor items are not available today.

## Principles

1. **Distribution before features** — a stranger should install Loom and get value in under five minutes.
2. **Retrieval quality is measured, not claimed** — ranking changes must pass the benchmark (Recall@10 ≥ 0.8, currently 0.929).
3. **Freshness before depth** — a stale graph is more dangerous than a shallow one; an agent will trust wrong context.
4. **Stable interfaces** — CLI, HTTP API, and MCP tools are the public contract; breaking changes wait for a major version.
5. **Offline-first stays** — cloud features are always optional and opt-in. Local mode is the default and stays free.

## Shipped

| Phase | Theme | Shipped as | Outcome |
| --- | --- | --- | --- |
| 1 | Distribution | 0.2.0 (2026-12-13) | `pip install loom-context-graph`, `loom setup`, `loom doctor`, CI + trusted publishing to PyPI |
| 2 | Always-fresh | 0.3.0 | `loom watch`, incremental ingest, prune of deleted files/symbols, rename migration, `loom status`, git hooks |
| 3 | Retrieval quality | 0.3.0 | Pluggable embedders (hash default offline), embeddings for symbols+notes, hybrid reranking by confidence × recency, benchmark Recall@10 0.929 / MRR 0.782, memory dedup & contradiction flagging |
| 4 | Multi-language depth | 0.3.0 | Tree-sitter for Go/Rust/Java/JS/TS (optional extra, regex fallback), `CALLS`/`INHERITS`/`TESTS_FOR`/`DEPENDS_ON`, HTTP `Route` nodes, `--impact`, `loom report` |
| 5 | Agent-native capture | 0.3.0 | `loom capture` → pending memories → human review queue, MCP resources + `loom_context` prompt, MCP tools (five then; `ask` became the sixth in 0.4.1), VS Code extension scaffold (not yet published) |
| 6 | Hosted/team | 0.4.0 (2026-12-14) | Self-hosted mode (`LOOM_REQUIRE_AUTH=1`): auth, multi-project stores, membership, read-only share links, `loom push`/`pull`, PR impact comments, admin audit & quotas. No managed cloud |
| 7 (technical) | Verticals | 0.4.1 (2026-12-15) | `loom ask` onboarding answers grounded in the graph with mandatory path citations (no LLM, interactive prompt when no question is given), `loom audit` decision timelines, non-code ingest for `.txt`/`.eml`/`.pdf` (optional `[pdf]` extra) |

See the [changelog](/changelog/) for release-by-release detail.

## Phase 7 remainder — still planned

The technical Phase 7 items shipped in 0.4.1 (see the table above). What remains is evaluation-only, gated on having real hosted users first:

- **Paid team package evaluation** — possible paid cloud sync / PR analysis / audit tiers, with local mode remaining free. This is an evaluation item, not a shipped product, and it waits until hosted mode has real users.
- **Marketplace re-evaluation** — revisiting MCP registry / VS Code Marketplace / launch channels only after there are real hosted users to validate against. No Marketplace listing exists today.

## In progress / planned — Phase 8: ecosystem

Planned directions, **not available today** — do not treat any of these as installable products yet:

- **Update-check in `loom doctor`** — shipped in 0.4.4 behind the opt-in `LOOM_CHECK_UPDATES=1` env var (silent by default). Phase 8 builds on this foundation.
- **Publish VS Code extension + MCP registry listing** — the VS Code extension is still a scaffold in the repo, and there is no MCP registry listing yet.
- **Claude Code plugin** — planned, not available.
- **Gemini CLI extension** — planned, not available.
- **Native OpenCode plugin** — planned, not available. (Registering the MCP server still works today via `loom setup` / `loom install-mcp`.)
- **One-click install variant** — planned support for running the MCP server via a single command such as `uvx --from loom-context-graph loom mcp`. Treat this as planned syntax, not a supported install path today — use `pip install loom-context-graph`.

## Deliberately not planned

- A chat LLM inside the web UI — Loom is the context provider, not the agent.
- Its own code editor.
- General non-code memory (daily preferences, personal documents) — the focus stays on connected code context.

## Source

Development happens in the open in the [loom-memory repository](https://github.com/muhammadfisabilillah/loom-memory). The full internal roadmap is published at [`docs/roadmap.md`](https://github.com/muhammadfisabilillah/loom-memory/blob/main/docs/roadmap.md).
