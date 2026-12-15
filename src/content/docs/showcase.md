---
title: Showcase
description: Real Loom workflows you can run today — session-start context, impact analysis, capture-and-review, freshness, team sync, and graph health.
---

No testimonials, no invented logos — just workflows that run on the shipped 0.4.0 CLI, MCP server, and web UI. Each one links to the docs that implement it.

## 1. A fresh agent session that starts warm

**Situation:** every new coding-agent session starts from zero, and you re-explain the project again.

`loom setup` registers Loom as an MCP server. The `loom_context` prompt expands a file's trusted context into the session, and the `loom://project/summary` resource briefs the agent on graph counts and recent memories — so the first answer already knows the layout.

```bash
pip install loom-context-graph
loom setup
loom doctor
```

Then restart your agent client. See [MCP integration](/guides/mcp/).

## 2. “What breaks if I change this file?”

**Situation:** you are about to change a foundational module and need the blast radius, not just references.

```bash
loom context src/db.py --impact
```

This lists every file that transitively depends on the target over reverse `IMPORTS` + `CALLS` edges, with the depth each was reached at. Pair it with connected context for the *why*:

```bash
loom context src/db.py --query "where is the web server"
```

See [CLI reference: loom context](/reference/cli/#loom-context).

## 3. Decisions from last week’s sessions, without the scrollback

**Situation:** an earlier agent session figured something out; you need that decision now.

Agents save memories through MCP `remember` (or you do, from the CLI):

```bash
loom remember "Auth uses refresh tokens" --about src/auth.py --confidence 0.8
loom history src/auth.py
loom search "how does authentication work" --all
```

Memories carry confidence, are deduplicated automatically, and contradictions are flagged. See [Concepts: memory lifecycle](/guides/concepts/#memory-lifecycle).

## 4. Capture from a session or commits — but only after human review

**Situation:** agents learned useful things during a session, but auto-saved noise gets trusted too easily.

```bash
loom capture session-transcript.txt
loom capture --commits 20
loom review            # pending queue — hidden from agents
loom review --accept all
```

Captures land as **pending** and stay invisible to retrieval until a human accepts them in the CLI, the UI review panel, or the API. See [CLI reference: capture & review](/reference/cli/#loom-capture).

## 5. A graph that stays fresh while you code

**Situation:** the graph quietly went stale, and the agent trusted wrong context.

```bash
loom watch             # incremental re-ingest as you edit
loom status            # last ingest + files changed since
loom install-hooks     # optional: re-ingest after commit/checkout
```

Deleted files and symbols are pruned, renames migrate their edges, and `loom status` tells you exactly what has not been ingested yet. See [Troubleshooting: stale graph](/reference/troubleshooting/#graph-looks-stale).

## 6. Graph health before a refactor

**Situation:** imports feel tangled and you suspect cycles and dead files.

```bash
loom report
```

`loom report` lists circular imports and orphan files. The same view is available in the web UI (`loom ui`). See [CLI reference: loom report](/reference/cli/#loom-report).

## 7. A team reviewing a PR with impact context

**Situation:** a small team wants shared project memory without giving up local-first.

Self-host the server with auth (`LOOM_REQUIRE_AUTH=1` — there is no managed cloud), give each project its own store and membership, share read-only links, and sync from local machines explicitly:

```bash
loom push --project <hosted-project-id>
loom pull --project <hosted-project-id>
```

With a GitHub webhook configured, changed files can receive Loom impact comments on pull requests (dry-run unless `LOOM_GITHUB_COMMENT=1`). See [CLI reference: team sync](/reference/cli/#team-sync-hosted-mode-opt-in) and the [roadmap](/roadmap/) for what hosted mode is — and is not.

## Retrieval quality, measured

Hybrid graph + vector ranking (confidence × recency, offline hashed embedder by default) is regression-tested in CI on the project's evaluation queries: **Recall@10 = 0.929, MRR = 0.782**, gate ≥ 0.8. Details in the [changelog](/changelog/) and [concepts](/guides/concepts/#memory-lifecycle).

## Run your own

```bash
pip install loom-context-graph
loom setup
loom ui
```

The graph UI above is the real one shipped with the package (`loom ui`). The animated demo on the [landing page](/) walks through the same commands.
