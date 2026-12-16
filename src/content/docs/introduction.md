---
title: Introduction
description: What Loom 0.4.4 is, how one Relate store serves CLI, HTTP API, and MCP, and what it is not.
---

Loom is an open-source **context graph for coding agents**. It connects the parts of your project: files, code symbols, notes, topics, and saved memories. Instead of matching keywords, agents and humans can follow relationships to find context that belongs together.

## Architecture: one store, three front doors

Each project gets **a single Relate store file** (`.loom/loom.rl`) created by `loom setup`. That one file is the whole graph, and every interface reads the same store:

- **CLI** — `loom context`, `loom remember`, `loom search`, `loom capture`, and the rest of the commands in the [CLI reference](/reference/cli/).
- **HTTP API + web UI** — `loom ui` serves the graph explorer and the same queries over HTTP against the active store.
- **MCP server** — `loom mcp` exposes tools, resources, and a session-start prompt to compatible coding agents, all backed by the same file.

Because there is one store per project, a memory saved by an agent is immediately visible in the CLI and the UI — no sync step, no second copy to drift.

## What Loom does

- **Ingests your project** into a graph with `loom setup`: a project-local store built from your source files and markdown notes.
- **Connects context**: files link to the symbols they define and call, the notes that mention them, and the topics they belong to — across Python, JavaScript, TypeScript, Go, Rust, and Java.
- **Remembers across sessions**: save memories about decisions and findings, linked to what they are about.
- **Serves agents over MCP**: `loom setup` registers Loom as an MCP server with six tools (`context`, `remember`, `search`, `forget`, `history`, `ask`), so compatible coding agents can search, remember, and retrieve context through tools.
- **Answers and audits, grounded in the graph**: `loom ask` answers codebase questions from graph context with mandatory path citations (no LLM involved), and `loom audit` shows the decision timeline for a file or symbol.
- **Shows the graph visually**: a web UI lets you explore nodes, edges, and paths directly.

## Concepts worth knowing early

### Memory lifecycle

Memories are not just strings in a file. Each one carries a **confidence** score, exact and near duplicates are detected at write time, and a new memory that looks like a negated version of an existing one about the same target is flagged as a **contradiction**. Memories extracted automatically by `loom capture` start as **pending**: retrieval hides them until a human accepts them in the review queue.

### Freshness

A stale graph is worse than a shallow one, so Loom keeps the store current: `loom watch` ingests edits incrementally, deleted files and symbols are pruned, renames migrate their edges, git hooks can re-ingest on commit/checkout, and `loom status` reports exactly what has not been ingested yet.

### Graph health

The graph answers impact questions, not just lookups. `loom context <file> --impact` lists everything that transitively depends on a file over import and call edges, and `loom report` flags circular imports and orphan files.

## What Loom is not

- Loom builds import and call relationships between your files and symbols, without editing code for you. It does not run your program or trace runtime behavior.
- It is **not an autonomous agent**. Loom is a context layer your agent uses; your agent writes the code.
- It is **not a managed cloud service**. The default store is local to your machine. Teams can optionally self-host the same server with auth enabled (`LOOM_REQUIRE_AUTH=1`) and sync with `loom push` / `loom pull` — there is no paid SaaS tier.
- A **VS Code extension is still a scaffold** in the repository (coming soon); it is not published to the Marketplace.

## Who it helps

- **Developers using coding agents** who are tired of re-explaining their project every session.
- **Teams** who want project knowledge to persist beyond a single conversation.
- **Anyone exploring a codebase** who wants to see how parts connect, visually.

## Next steps

- [Quickstart](/quickstart/): install Loom 0.4.4, run setup, verify with `loom doctor`, connect an agent.
- [CLI reference](/reference/cli/): every command with examples.
- [Showcase](/showcase/): real workflows you can run today, plus the [changelog](/changelog/), [roadmap](/roadmap/), and [notes](/notes/loom-0-4-0-launch/) for where the project is heading.
