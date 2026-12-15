---
title: Roadmap
description: Loom Phases 1-6 are shipped in 0.4.0. Phase 7 (verticals & monetization) is up next — not available yet.
---

Loom is built in phases, each with a definition of done. **Phases 1–6 are shipped** in the current release (0.4.0). **Phase 7 is up next** — nothing on that list is available today.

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
| 5 | Agent-native capture | 0.3.0 | `loom capture` → pending memories → human review queue, MCP resources + `loom_context` prompt, five MCP tools, VS Code extension scaffold (not yet published) |
| 6 | Hosted/team | 0.4.0 (2026-12-14) | Self-hosted mode (`LOOM_REQUIRE_AUTH=1`): auth, multi-project stores, membership, read-only share links, `loom push`/`pull`, PR impact comments, admin audit & quotas. No managed cloud |

See the [changelog](/changelog/) for release-by-release detail.

## Up next — Phase 7: verticals & monetization

Planned directions, **not yet available**:

- **Onboarding mode** — "ask the codebase" for new developers, with answers required to cite graph paths as sources.
- **Decision audit** — a per-file/per-symbol memory timeline for compliance-style questions.
- **Non-code ingest** — PDFs, meeting transcripts, and tickets (today: markdown notes and source only).
- **Paid team package evaluation** — possible paid cloud sync / PR analysis / audit tiers, with local mode remaining free. This is an evaluation item, not a shipped product.
- **Marketplace re-evaluation** — revisiting MCP registry / VS Code Marketplace / launch channels only after the above is validated. No Marketplace listing exists today.

## Deliberately not planned

- A chat LLM inside the web UI — Loom is the context provider, not the agent.
- Its own code editor.
- General non-code memory (daily preferences, personal documents) — the focus stays on connected code context.

## Source

Development happens in the open in the [loom-memory repository](https://github.com/muhammadfisabilillah/loom-memory). The full internal roadmap is published at [`docs/roadmap.md`](https://github.com/muhammadfisabilillah/loom-memory/blob/main/docs/roadmap.md).
