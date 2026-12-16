---
title: Concepts
description: The context graph, node and relationship types, the project-local store, memory lifecycle, freshness, and graph health.
---

## Context graph

Loom represents your project as a graph: things are **nodes**, and the relationships between them are **edges**. Instead of a flat list of files, you get a structure that answers "what relates to this?" — and every answer comes with the relationship path that produced it.

## Nodes

Node types in the graph:

| Node | What it represents |
| --- | --- |
| **File** | A source file in your project |
| **Symbol** | A code symbol defined in a file, such as a function or class (Python, JavaScript, TypeScript, Go, Rust, Java) |
| **Note** | A free-form note attached to the project (markdown, `.txt`, `.eml`, or `.pdf` with the optional `[pdf]` extra) |
| **Topic** | A theme that groups related context |
| **Memory** | A saved fact about the project, linked to what it is about |
| **Route** | An HTTP endpoint exposed by a file/symbol |

## Relationships

Edges connect nodes by their real relationships:

- `IMPORTS` — a file imports another file
- `CALLS` — a symbol calls another symbol (resolved statically, same-file → imported → unique global)
- `INHERITS` — a class inherits from another
- `TESTS_FOR` — a test file exercises the file it is named after
- `DEPENDS_ON` — a project depends on a package (from `pyproject.toml` / `package.json`)
- `MENTIONS` — a note mentions a file, symbol, or topic
- `ABOUT` — a memory is about a file, symbol, or topic
- `LINKS_TO` — a topic (or wikilinked note) links to notes, memories, and code
- HTTP routes — a file/symbol exposes its endpoints as `Route` nodes

Retrieval follows these edges, so asking about one thing surfaces the things connected to it — a memory about `db.py` is relevant to `ingest.py` when `ingest.py` imports `db.py`, even if the texts share no words.

## Project-local store

The graph lives in a single Relate store file, `.loom/loom.rl`, local to your project. `loom setup` creates it; the CLI, the HTTP API / web UI (`loom ui`), and the MCP server (`loom mcp`) all read and write that same file. Nothing is uploaded anywhere in local mode; the store is yours to inspect, copy, or delete.

## Memory lifecycle

Memories are persistent, linked facts with a lifecycle:

- **Confidence** — every memory carries a 0..1 confidence score; hybrid ranking weights results by confidence × recency.
- **Deduplication** — `remember` detects exact and near-identical duplicates and returns the existing memory instead of storing a copy (`--force` bypasses).
- **Contradictions** — a new memory that looks like a negated version of an existing one about the same target is flagged (`contradicts_with`) rather than silently competing with it.
- **Pending review** — memories extracted by `loom capture` start as pending and stay invisible to retrieval until a human accepts them via `loom review`, the UI, or the API.
- **Forget, append-only** — `loom forget` removes a memory from retrieval but keeps the node in history (`loom history`) for auditability.

Semantic retrieval embeds memories, symbols, and notes with a pluggable embedder (offline hashed by default; `local` or `api` optional) and fuses graph and vector rankings. On the project's retrieval benchmark this measures Recall@10 = 0.929 and MRR = 0.782.

## Freshness

The graph is kept current as code changes: `loom watch` re-ingests edits incrementally, deleted files/symbols/notes are pruned instead of lingering as ghost nodes, renames migrate their edges, `loom install-hooks` re-ingests after git commit/checkout, and `loom status` reports pending changes plus the last ingest time.

## Graph health

Three built-in questions:

- **Impact** — `loom context <file> --impact` lists every file that transitively depends on a file over reverse `IMPORTS` + `CALLS` edges, with depth.
- **Report** — `loom report` lists circular imports and orphan files.
- **Audit** — `loom audit <file-or-symbol>` shows the decision timeline for that target (filter with `--kind decision|constraint|fact`), so "what was decided about this, and when?" is one command.

## What the graph does not model

Loom resolves imports and calls statically from source — it does not run your program or trace runtime behavior, and it never edits code. It models the project's structure and the context you and your agents add on top of it.
