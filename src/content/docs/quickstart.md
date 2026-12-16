---
title: Quickstart
description: Install Loom 0.4.4, set up a project, verify with doctor, open the UI, and connect an MCP client.
---

Get Loom running in your project in a few minutes.

## Prerequisites

- **Python 3.11+** installed and available on your PATH.
- A project to work on. Source ingestion supports **Python, JavaScript, TypeScript, Go, Rust, and Java**.

For Go, Rust, Java, JavaScript, and TypeScript, ingestion works best with the optional tree-sitter extra:

```bash
pip install loom-context-graph[treesitter]
```

Without that extra, a regex fallback still produces symbols and imports for those languages. Python always uses its built-in AST parser.

## 1. Install the CLI

Install the `loom` command (package `loom-context-graph`, version 0.4.4):

```bash
pip install loom-context-graph
```

Verify it is available:

```bash
loom --help
loom --version
```

If `loom` is not found, see [Troubleshooting: PATH issues](/reference/troubleshooting/#loom-command-not-found).

## 2. Set up your project

From the root of your project:

```bash
loom setup
```

This does three things:

1. Creates a **project-local store** at `.loom/loom.rl`, using the local Relate graph store.
2. **Ingests your project**, indexing files, code symbols (including imports and calls), notes, and topics into the context graph.
3. **Registers MCP** so compatible coding agents can connect.

Prefer to run the steps yourself? `loom init` creates only the store, then `loom ingest .` fills it — see the [CLI reference](/reference/cli/).

## 3. Verify the installation

```bash
loom --version
loom doctor
```

`--version` should report `loom 0.4.4`. If it errors instead, see [Troubleshooting: `loom --version` fails](/reference/troubleshooting/#loom---version-fails--the-following-arguments-are-required-command) — a foreign `loom` package may be shadowing the command.

`loom doctor` checks your Python version, dependencies, store/graph state, MCP registration, and that the `loom` command itself is healthy. Every problem it finds comes with the exact fix command.

Also useful at any time:

```bash
loom status   # graph counts, last ingest, and files changed since
```

## 4. Try it

Ask what context matters for a file:

```bash
loom context src/main.py
```

Or ask a question and get a graph-grounded answer with cited paths (no LLM — the answer is built from the graph; keep the whole question in one quoted argument):

```bash
loom ask "What is connected to src/main.py?"
```

Or explore the same graph by hand in the web UI:

```bash
loom ui
```

Then open the URL it prints (by default `http://127.0.0.1:8000`) in your browser. See [Web UI](/guides/web-ui/) for a tour. This graph UI is the real UI shipped with the Python package — the screenshot on the [landing page](/) is taken from it.

Ask your agent something relational, for example:

- "What notes relate to the authentication module?"
- "Search the project graph for setup and show connected context."
- "Remember that we chose SQLite for the local store."

## 5. Keep the graph fresh (optional)

While you keep editing code, let the watcher re-ingest changes incrementally:

```bash
loom watch
```

Stop it with Ctrl-C. Prefer git-triggered refresh instead? `loom install-hooks` re-ingests after every commit and checkout. See [Troubleshooting](/reference/troubleshooting/) if the graph ever looks stale.

## 6. Connect an MCP client

Because `loom setup` registered the MCP server, a compatible coding agent can use Loom tools directly. The exact setup depends on your client:

1. Open your client's MCP server configuration.
2. Find the Loom entry created by `loom setup`, or run `loom install-mcp` to add it.
3. Restart or reload the client, then check that Loom tools appear.

See [MCP integration](/guides/mcp/) for details on what agents can do through Loom.

## Next steps

- [CLI reference](/reference/cli/) for every command.
- [Concepts](/guides/concepts/) for how the graph, nodes, memory lifecycle, and freshness work.
- [Troubleshooting](/reference/troubleshooting/) when something does not work.
