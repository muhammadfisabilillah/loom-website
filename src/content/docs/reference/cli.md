---
title: CLI reference
description: Every Loom 0.4.4 command with its main flags. Package loom-context-graph, command loom.
---

The Loom CLI is the `loom` command, installed with `pip install loom-context-graph` (Python 3.11+).

Global options, placed before the subcommand:

```bash
loom --store PATH <command>   # use a specific Relate store file
loom --version                # print the installed Loom version (e.g. loom 0.4.4)
loom --no-color <command>     # disable ANSI colors in human-readable output
loom <command> --help         # exact flags for your installed version
```

By default, `loom` finds the store via `--store`, then the `LOOM_STORE` environment variable, then the nearest `.loom/loom.rl` walking up from the current directory.

Human-readable output (`ask`, `context`, `search`, `audit`, `doctor`, `history`) uses ANSI styling only when attached to a terminal. Colors honor `NO_COLOR` and `TERM=dumb`; set `LOOM_FORCE_COLOR=1` to force colors for previews. `--json` output and piped output are never colored.

## Project setup

### loom init

Create an empty `.loom/loom.rl` store in a project folder (default: current folder), without ingesting:

```bash
loom init
loom init path/to/project
```

### loom setup

The one-command entry point: create the store, ingest code and notes, register MCP with supported agent clients, and print the UI URL.

```bash
loom setup
loom setup path/to/project --project my-app
```

### loom doctor

Verify Python version, dependencies, store/graph state, MCP registration, and the `loom` command. Every problem prints its fix. Add `--json` for machine-readable output; the exit code is non-zero if any check fails.

Doctor also includes checks named `name-collision` (a foreign PyPI package called `loom` shadowing this CLI), `package`, and `loom-command`. Optionally enable an update check against PyPI (short timeout, silent when not configured):

```bash
loom doctor
loom doctor --json
LOOM_CHECK_UPDATES=1 loom doctor
```

On Windows PowerShell, set it in-session first: `$env:LOOM_CHECK_UPDATES="1"; loom doctor`.

### loom ingest

Ingest (or re-ingest) code and notes from a folder. Non-code text ingests too: `.txt` and `.eml` are supported directly, and `.pdf` with the optional extra (`pip install loom-context-graph[pdf]`, pulling in pypdf). Incremental and reconciling: deleted files/notes and stale symbols are pruned, renames migrate their edges.

```bash
loom ingest .
loom ingest . --project my-app
```

## Querying the graph

### loom context

Show context connected to a file or symbol, ranked by relationship path.

```bash
loom context src/main.py
loom context src/main.py --depth 3 --limit 40
loom context src/main.py --json
```

Main flags:

- `--query "..."` — also fuse in vector-ranked memories (hybrid retrieval).
- `--impact` — instead list every file that transitively depends on this one over reverse `IMPORTS` + `CALLS` edges, with the depth each was reached at.
- `--json` — machine-readable JSON.

```bash
loom context src/db.py --impact
loom context loom/db.py --query "where is the web server"
```

### loom search

Vector (semantic) search over memories. Add `--all` to span symbols and notes as well; `--json` for machine-readable output.

```bash
loom search "where is the web server"
loom search "authentication" --all
loom search "authentication" --limit 10 --json
```

### loom ask

Answer a question from the graph — onboarding-style "ask the codebase" without an LLM. The answer is built from graph context and every answer carries mandatory citations as graph paths (the route through nodes that supports it). The question is an optional single argument: keep a multi-word question as one quoted argument. With no argument, `loom ask` opens an interactive `question:` prompt instead of erroring; empty input exits and prints a one-line usage example.

```bash
loom ask "What is connected to src/main.py?"
loom ask "Why does ingest.py import db.py?" --limit 10
loom ask            # interactive prompt ("question:"), Ctrl-C/empty to exit
loom ask "How does auth work?" --depth 2 --json
```

Main flags: `--limit`, `--depth`, `--json`.

### loom audit

Show the decision timeline for a file or symbol: memories about that target, in order, so you can audit what was decided about it and when. Filter by memory kind with `--kind decision|constraint|fact`.

```bash
loom audit src/auth.py
loom audit loom/db.py --kind decision
```

### loom report

Graph health: circular imports and orphan files.

```bash
loom report
loom report --json
```

## Memories

### loom remember

Store a memory, optionally linked to files, symbols, or topics with `--about` (repeatable). Exact and near-duplicate memories return the existing id instead of storing a copy, unless `--force` is given. `--confidence` sets a 0..1 score.

```bash
loom remember "The store lives at .loom/loom.rl" --about loom/db.py
loom remember "Auth uses refresh tokens" --about src/auth.py --confidence 0.8
loom remember "Auth uses refresh tokens" --about src/auth.py --confidence 0.8 --force
```

### loom capture

Extract candidate memories from an agent session transcript file, from stdin (`-`), or from recent git commit messages (`--commits N`). Captures are stored as **pending** — agents cannot retrieve them until a human accepts them (see `loom review`).

```bash
loom capture session-transcript.txt
cat session-transcript.txt | loom capture -
loom capture --commits 20
```

### loom review

List pending auto-captured memories, or accept/reject them by id. `all` targets every pending memory.

```bash
loom review
loom review --accept <memory-id>
loom review --accept all
loom review --reject <memory-id>
loom review --json
```

Pending memories are hidden from retrieval (CLI context/search and MCP) until accepted. The same queue is available in the web UI review panel and over the HTTP API.

### loom forget

Forget a memory, append-only: the node stays in history, but retrieval stops returning it.

```bash
loom forget <memory-id>
loom forget <memory-id> --reason "superseded by ADR-12"
```

### loom history

Show memory history for a file, symbol, or topic — all review statuses, newest first.

```bash
loom history loom/db.py
loom history --limit 50 --json
```

### loom reembed

(Re)compute embeddings for memories, symbols, and notes with the active embedder. Run with `--force` after switching embedder backends.

```bash
loom reembed
loom reembed --force
```

Embedding backends are selected with the `LOOM_EMBEDDER` environment variable: `hash` (default, offline), `local` (needs `pip install loom-context-graph[local]`), or `api` (needs `LOOM_EMBED_API_KEY`).

## Keeping the graph fresh

### loom watch

Watch the project and re-ingest changed files incrementally (polling, debounced). Stop with Ctrl-C.

```bash
loom watch
loom watch . --project my-app
```

### loom status

Graph counts, last ingest time, and files changed since (new/modified/deleted) that have not been ingested yet.

```bash
loom status
loom status . --json
```

### loom install-hooks

Install git `post-commit` and `post-checkout` hooks that re-ingest the project. Hook failures never block the git operation.

```bash
loom install-hooks
```

## UI and MCP

### loom ui

Serve the graph web UI against the active store (default `http://127.0.0.1:8000`). This is the real product UI shipped inside the Python package.

```bash
loom ui
loom ui --port 9000 --no-open
```

### loom mcp

Run the MCP server over stdio for coding agents. Exposes six tools (`context`, `remember`, `search`, `forget`, `history`, `ask`), the resources `loom://project/summary` and `loom://pending-review`, and the `loom_context` prompt for session-start context injection.

```bash
loom mcp
```

### loom install-mcp

Register (or update) the `loom` MCP server entry in every supported agent client it finds, pinning `LOOM_STORE` to this project's store. Restart your agent client afterwards.

```bash
loom install-mcp
loom install-mcp --store PATH
loom install-mcp --dry-run
```

## Team sync (hosted mode, opt-in)

Hosted mode is **self-hosted**: run the same server with `LOOM_REQUIRE_AUTH=1` for your team, then sync local stores explicitly. `--project <hosted-project-id>` is required; `--url` and `--token` are optional (the token can also come from the `LOOM_TOKEN` environment variable).

```bash
loom push --project <hosted-project-id>
loom push --url https://loom.example.com --token $LOOM_TOKEN --project <hosted-project-id>
loom pull --project <hosted-project-id>
loom pull --url https://loom.example.com --token $LOOM_TOKEN --project <hosted-project-id>
```

`loom pull` keeps the previous local store as a `.bak` file before replacing it.
