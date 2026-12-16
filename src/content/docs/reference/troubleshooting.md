---
title: Troubleshooting
description: Stale graphs, missing symbols in Go/Rust/Java, pending captures, MCP registration, embedders, PATH, and UI issues.
---

## Graph looks stale

The graph only reflects the last ingest. Check what changed since, then refresh:

1. Run `loom status` to see files that are new, modified, or deleted since the last ingest.
2. Re-ingest once with `loom ingest .`, or keep the graph fresh continuously with `loom watch`.
3. Optional: `loom install-hooks` re-ingests automatically after every git commit and checkout.

Deleted files and symbols are pruned on ingest, and renames migrate their edges, so a re-ingest should not leave ghost nodes behind.

## Go/Rust/Java (or JS/TS) symbols and imports are missing

Those languages are parsed best with tree-sitter grammars, which are an optional extra. Without them, a regex fallback still finds symbols and imports, but with less fidelity.

1. Install the extra: `pip install loom-context-graph[treesitter]`
2. Re-ingest the project: `loom ingest .`
3. Confirm the graph now has the expected symbols: `loom context <file>`

## Captured memories do not appear for the agent

Auto-captured memories start as **pending** and are deliberately hidden from retrieval — CLI and MCP agents cannot see them yet.

1. List the pending queue: `loom review`
2. Accept the memories you trust: `loom review --accept <memory-id>` (or `loom review --accept all`)
3. Or open the review queue panel in the web UI (`loom ui`) and accept/reject there.

## MCP client does not show Loom tools

1. Run `loom install-mcp` to (re)register the `loom` server entry in your agent client(s).
2. Restart or reload the client so it re-reads its MCP configuration.
3. Verify the whole setup with `loom doctor` — it reports MCP registration problems with their fix.
4. Check your client's logs for MCP connection errors.

## Changing the embedding backend

Vector search quality depends on the active embedder. The default `hash` embedder is offline and dependency-free; `local` uses sentence-transformers, `api` uses an OpenAI-compatible endpoint.

1. Set the backend: `LOOM_EMBEDDER=local` (after `pip install loom-context-graph[local]`) or `LOOM_EMBEDDER=api` (with `LOOM_EMBED_API_KEY` set).
2. Recompute all embeddings: `loom reembed --force`
3. Existing stores stay valid — the vector index is rebuilt at the new embedder's dimension.

## `loom --version` fails / "the following arguments are required: command"

A different PyPI package also named `loom` can shadow Loom's `loom` command — or an old editable install can be in front of it on your PATH. That foreign binary has a different CLI, so `loom --version` errors with `the following arguments are required: command` instead of printing the version.

1. Remove the foreign package and reinstall Loom properly:

   ```bash
   pip uninstall loom
   pip install --force-reinstall loom-context-graph
   ```

2. Verify which binary your shell resolves (Windows PowerShell/cmd: `where loom`; macOS/Linux: `which loom`). It should point into the environment where `loom-context-graph` is installed, not another package.
3. Confirm: `loom --version` should print `loom 0.4.4`, then run `loom doctor` — its `name-collision` check now detects exactly this shadowing.

## `loom: command not found`

The CLI is not on your PATH.

1. Confirm the install ran: `pip show loom-context-graph`
2. Check that Python's script directory is on your PATH. On Windows this is typically `%APPDATA%\Python\Scripts` or the `Scripts` folder of your Python install.
3. Reinstall with `pip install loom-context-graph` and reopen your terminal.
4. If `loom` runs but prints wrong output or errors like `the following arguments are required: command`, see the name-collision entry above.

## Setup fails or the store looks empty

1. Run `loom setup` from the **root** of your project, not a subdirectory.
2. Confirm the project contains source files in a supported language: Python, JavaScript, TypeScript, Go, Rust, or Java (plus markdown notes).
3. Run `loom doctor` — it prints the exact fix for store and registration problems.
4. As a last resort, delete the `.loom/` store directory created by setup and run `loom setup` again to re-ingest from scratch.

## Wrong project's data appears

The store is selected per project directory. Make sure you run commands from the correct project root (Loom walks up to the nearest `.loom/loom.rl`), and that you did not point `--store` or `LOOM_STORE` at another project's store.

## Web UI does not open

1. Confirm the UI is running: `loom ui`.
2. Use the exact URL printed by the command (default `http://127.0.0.1:8000`).
3. Check that the port is not already in use by another process; pick another with `loom ui --port 9000`.

## Still stuck?

Search the [GitHub repository](https://github.com/muhammadfisabilillah/loom-memory) for open issues, or open a new one with your OS, Python version, and the command output. Package issues can also be checked on [PyPI](https://pypi.org/project/loom-context-graph/).
