---
title: Changelog
description: Loom release history — latest 0.4.4 (doctor update-check, GitHub/GitLab webhook ingest), 0.4.1 (ask, audit, non-code ingest), back to the first PyPI release.
---

All notable changes to Loom, newest first. Versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Upgrade any time with:

```bash
pip install -U loom-context-graph
```

Existing stores stay compatible; `loom doctor` verifies the installation after an upgrade.

## 0.4.4 — 2026-12-16

### Added

- Opt-in update check in `loom doctor` via `LOOM_CHECK_UPDATES=1`: compares against PyPI with a short timeout and stays silent unless enabled.
- GitHub webhook now also ingests PR/issue content (title, body, review comments) as **pending** memories with provenance `capture:github-pr` / `capture:github-issue` (disable with `LOOM_GITHUB_INGEST=0`).
- GitLab parity: `/api/webhooks/gitlab` endpoint (header `X-Gitlab-Token` vs `LOOM_GITLAB_WEBHOOK_TOKEN`), MR impact comments (dry-run unless `LOOM_GITLAB_COMMENT=1`), pending ingest as `capture:gitlab-mr` / `capture:gitlab-issue`, a `gitlab_repo` project field, and an off switch via `LOOM_GITLAB_INGEST=0`.

### Fixed

- `loom ask` anchors are cleaner: whole tokens only, no substring matches.

Install: [PyPI — loom-context-graph 0.4.4](https://pypi.org/project/loom-context-graph/0.4.4/)

## 0.4.3 — 2026-12-15

### Added

- ANSI terminal styling for human-readable CLI output (`ask`, `context`, `search`, `audit`, `doctor`, `history`). Colors appear only on a TTY and respect `NO_COLOR` and `TERM=dumb`; new global flag `--no-color` disables them, and `LOOM_FORCE_COLOR=1` forces color for previews. `--json` output and piped output are unchanged.

Install: [PyPI — loom-context-graph 0.4.3](https://pypi.org/project/loom-context-graph/0.4.3/)

## 0.4.2 — 2026-12-15

### Fixed

- Plain `loom ask` (no question) now opens the interactive `question:` prompt instead of erroring; empty input exits with a one-line usage example.

Install: [PyPI — loom-context-graph 0.4.2](https://pypi.org/project/loom-context-graph/0.4.2/)

## 0.4.1 — 2026-12-15 · Phase 7 technical

### Added

- `loom ask` — onboarding-style questions answered from the graph with mandatory citations as graph paths, no LLM involved. Also shipped as the **sixth MCP tool**, `ask`.
- `loom audit` — decision timeline per file/symbol, filterable with `--kind decision|constraint|fact`.
- Non-code ingest for `.txt` and `.eml`, plus `.pdf` via the optional `[pdf]` extra (pypdf).
- `loom doctor` gains `name-collision`, `package`, and `loom-command` checks.

Install: [PyPI — loom-context-graph 0.4.1](https://pypi.org/project/loom-context-graph/0.4.1/)

## 0.4.0 — 2026-12-14 · Phase 6: hosted/team mode

- **Optional hosted mode** (`LOOM_REQUIRE_AUTH=1`): password accounts, bearer session tokens, per-project Relate stores with membership roles (owner/admin/member), and a project switcher + login in the web UI.
- **Read-only share links** for graph/context, whole-store export/import (zip), and `loom push` / `loom pull` sync. The local store stays the source of truth, and previous copies are kept as `.bak` files on both sides.
- **GitHub PR impact comments** via an HMAC-verified `pull_request` webhook — dry-run unless `LOOM_GITHUB_COMMENT=1` is set.
- **Admin audit log** (auth, project/member/share changes, writes, exports, webhooks) with `/api/admin/stats` and `/api/admin/audit`, plus quotas via `LOOM_MAX_PROJECTS_PER_USER` and `LOOM_MAX_MEMORIES_PER_PROJECT`.
- Local single-user mode is unchanged when auth is not required.

Install: [PyPI — loom-context-graph 0.4.0](https://pypi.org/project/loom-context-graph/0.4.0/)

## 0.3.0 — 2026-12-13 · Phases 2–5

### Phase 5: agent-native capture and review

- `loom capture` extracts decision/constraint/fact candidates from a transcript file (or stdin) or `--commits N` git history, storing them as **pending** memories.
- **Review queue**: `loom review` (plus `/api/review` and a UI panel) accepts or rejects pending memories; retrieval hides pending/rejected/forgotten memories unless explicitly requested.
- MCP grows to **five tools** (`forget` and `history` added), resources `loom://project/summary`, `loom://pending-review`, `loom://memory/{id}`, and the `loom_context` prompt for session-start auto-inject.
- VS Code extension **scaffold** in the repo (context panel, capture/review commands) — compiles, not yet published to the Marketplace.

### Phase 4: graph depth & multi-language

- **Tree-sitter parsing** for Go, Rust, Java, and JS/TS (extra `loom-context-graph[treesitter]`; regex fallbacks still produce symbols and imports). Python AST parsing now also extracts calls, inheritance, and HTTP routes.
- New relationships: `CALLS`, `INHERITS`, `TESTS_FOR`, `DEPENDS_ON`, and `Route` nodes for HTTP endpoints.
- `loom context <file> --impact` lists transitive dependents over reverse `IMPORTS` + `CALLS`.
- `loom report` surfaces circular imports and orphan files (also `GET /api/report` and a UI panel).

### Phase 3: retrieval quality

- **Pluggable embedders** (`LOOM_EMBEDDER=hash|local|api`); the offline hashed embedder remains the default. Embeddings now cover symbols and notes as well as memories (`loom search --all`).
- Hybrid reranking (Reciprocal Rank Fusion) with per-memory **confidence × recency** weights; every result carries a `score`.
- Memory lifecycle: confidence scores, exact/near-duplicate detection on `remember`, and contradiction flagging. `loom reembed --force` recomputes embeddings after a backend switch.
- Retrieval benchmark wired into CI: **Recall@10 = 0.929, MRR = 0.782** (gate ≥ 0.8).

### Phase 2: always fresh

- `loom watch` re-ingests changed files incrementally while you work.
- Ingestion is reconciling: deleted files/notes and stale symbols are pruned, and renames migrate their edges instead of orphaning memories.
- `loom status` reports graph counts, last ingest, and pending changes. `loom install-hooks` re-ingests after every git commit/checkout (hook failures never block git).

Install: [PyPI — loom-context-graph 0.3.0](https://pypi.org/project/loom-context-graph/0.3.0/)

## 0.2.0 — 2026-12-13 · Phase 1: first PyPI release

The first standalone release after the hackathon: a stranger can install Loom from PyPI and get value in under five minutes.

- `loom doctor` checks Python, dependencies, store/graph state, MCP registration, and the `loom` command — every problem prints its exact fix command.
- `loom --version`, GitHub Actions CI (unit tests, graph checks, MCP smoke test, wheel build on Python 3.11–3.12), and a trusted-publishing workflow for PyPI releases.
- Fixed: ingestion tolerates UTF-8 BOMs in Python/JS/TS sources and notes.
- The distribution name is **`loom-context-graph`** (screened on PyPI).

Install: [PyPI — loom-context-graph 0.2.0](https://pypi.org/project/loom-context-graph/0.2.0/)

## Source

The canonical, complete changelog lives in the [loom-memory repository](https://github.com/muhammadfisabilillah/loom-memory/blob/main/CHANGELOG.md). See also the [roadmap](/roadmap/) for what ships next.
