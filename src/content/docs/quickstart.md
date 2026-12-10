---
title: Quickstart
description: Install Loom, set up a project, open the UI, and connect an MCP client.
---

Get Loom running in your project in a few minutes.

## Prerequisites

- **Python** installed and available on your PATH.
- A project to work on. Source ingestion supports **Python** and **JavaScript/TypeScript** files.

## 1. Install the CLI

Install the `loom` command:

```bash
pip install loom
```

Verify it is available:

```bash
loom --help
```

If `loom` is not found, see [Troubleshooting: PATH issues](/loom-website/reference/troubleshooting/#loom-command-not-found-path-issues).

## 2. Set up your project

From the root of your project:

```bash
loom setup
```

This does three things:

1. Creates a **project-local store** using the local Relate graph store.
2. **Ingests your project**, indexing files, code symbols, notes, and topics into the context graph.
3. **Registers MCP** so compatible coding agents can connect.

## 3. Open the web UI

Launch the Loom web UI to explore the graph:

```bash
loom ui
```

Then open the URL it prints (by default a local address) in your browser. See [Web UI](/loom-website/guides/web-ui/) for a tour.

## 4. Connect an MCP client

Because `loom setup` registered the MCP server, a compatible coding agent can use Loom tools directly. The exact setup depends on your client:

1. Open your client's MCP server configuration.
2. Find the Loom entry created by `loom setup`, or add it pointing at the local Loom server.
3. Restart or reload the client, then check that Loom tools appear.

See [MCP integration](/loom-website/guides/mcp/) for details on what agents can do through Loom.

## 5. Try it

Ask your agent something relational, for example:

- "What notes relate to the authentication module?"
- "Search the project graph for setup and show connected context."
- "Remember that we chose SQLite for the local store."

Or explore the same graph by hand in the web UI.

## Next steps

- [CLI reference](/loom-website/reference/cli/) for every command.
- [Concepts](/loom-website/guides/concepts/) for how the graph, nodes, and store work.
- [Troubleshooting](/loom-website/reference/troubleshooting/) when something does not work.

## Needs verification

- The exact port or URL the web UI binds to should be confirmed from the running CLI output.
- The MCP registration path (which config file is written per client) should be confirmed against the installed version.
