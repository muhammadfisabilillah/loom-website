---
title: FAQ
description: Offline behavior, languages, code editing, memory review, team hosting, and upgrading to 0.4.4.
---

## When is Loom useful?

- You use coding agents and re-explain the same project context every session.
- Your project knowledge lives in notes and decisions, not only in code.
- You want to see how files, symbols, notes, and memories relate, visually — and what breaks if you change a file (`loom context <file> --impact`).

## Do I need to be online?

No. Loom is **local-first and offline by default**: the store is a single file on your machine (`.loom/loom.rl`), the default embedder is a dependency-free hashed embedder, and nothing is sent anywhere. Two things are explicitly opt-in:

- Semantic-quality embedders: `LOOM_EMBEDDER=local` (model runs on your machine) or `LOOM_EMBEDDER=api` (calls an embedding endpoint you configure).
- Hosted team mode and `loom push` / `loom pull` sync, described below.

## Which languages are supported?

Source ingestion covers **Python, JavaScript, TypeScript, Go, Rust, and Java**. Python uses an AST parser; the others are parsed best with the optional tree-sitter extra:

```bash
pip install loom-context-graph[treesitter]
```

Without that extra, a regex fallback still produces symbols and imports for Go/Rust/Java/JS/TS. Markdown notes are ingested in every case, and non-code text ingests too: `.txt`/`.eml` directly, `.pdf` with the optional `[pdf]` extra.

## Does Loom replace my coding agent, or edit my code?

Neither. Loom does not run an agent loop and it **never edits code** — it only provides connected context (files, symbols, notes, memories, and their relationships) to you and to your agent through the CLI, the web UI, and MCP tools. Your agent writes the code.

## Are auto-captured memories trusted immediately?

No. `loom capture` extracts candidate memories from transcripts or commit messages and stores them as **pending**. Retrieval — including MCP tools — hides pending memories. A human accepts or rejects each one in the review queue (`loom review`, the web UI panel, or the API) before any agent can use it. Personally remembered facts (`loom remember`, MCP `remember`) are stored as trusted immediately, with duplicate detection and a confidence score.

## How does team collaboration work?

Two opt-in ways, on top of the local default:

- **Hosted mode (self-hosted):** run the same server with `LOOM_REQUIRE_AUTH=1` on infrastructure you control. Users sign in, each project gets its own store, and membership roles (owner/admin/member) decide who can read and write. Read-only share links expose the graph, an admin audit log and per-user/project quotas are built in, and an optional GitHub webhook posts PR impact comments when enabled (`LOOM_GITHUB_COMMENT=1`). There is no managed cloud or paid SaaS tier.
- **Explicit sync:** from a local checkout, `loom push --project <hosted-project-id>` uploads the store and `loom pull --project <hosted-project-id>` downloads it (keeping the previous copy as a `.bak`). GitHub and GitLab webhooks can post impact comments on PRs/MRs and ingest their titles, bodies, and review comments as **pending** memories for review (`capture:github-pr` / `capture:github-issue` / `capture:gitlab-mr` / `capture:gitlab-issue`).

## How do I update from an older version?

```bash
pip install -U loom-context-graph
```

Existing stores remain compatible: older `.rl` files open with the new version, and the vector index for a new embedder/dimension is created fresh on the next ingest or `loom reembed --force`. Run `loom doctor` afterwards to verify the installation. If you want doctor to also check PyPI for a newer release, opt in with `LOOM_CHECK_UPDATES=1 loom doctor` — it is silent unless enabled.

## Where is my data stored?

In the project-local store created by `loom setup` at `.loom/loom.rl`, using the embedded Relate graph store. Add `.loom/` to your project's `.gitignore` if you do not want to commit the graph. In hosted mode, each project likewise gets its own store file on your server.

## Is Loom free?

Yes — Loom is open source under the MIT license, and the local mode is free to use without limits. See the [repository](https://github.com/muhammadfisabilillah/loom-memory) for the license text and how to contribute.
