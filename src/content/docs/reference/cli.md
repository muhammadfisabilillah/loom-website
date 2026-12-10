---
title: CLI reference
description: Verified Loom commands and examples.
---

The Loom CLI is the `loom` command, installed with Python.

## loom setup

Creates a project-local store, ingests the project, and registers MCP.

```bash
loom setup
```

Run it from the root of the project you want to index. This is the main entry point: after `loom setup`, the web UI and MCP tools work against the same local store.

## loom ui

Starts the web UI for graph exploration.

```bash
loom ui
```

## loom --help

Shows the available commands and general options.

```bash
loom --help
```

Use this to see the exact commands and flags supported by your installed version. Commands beyond `setup` and `ui` should be confirmed with `loom --help` before scripting against them.

## Needs verification

- The complete command list (for example a `serve`, `ingest`, or `search` subcommand) should be confirmed with `loom --help` on the installed version.
- Flags for customizing the store location or UI port need confirmation from `loom setup --help` and `loom ui --help`.
