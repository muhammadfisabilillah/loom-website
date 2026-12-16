---
title: MCP integration
description: The six Loom MCP tools (including ask), resources, and the loom_context prompt for coding agents.
---

Loom exposes its graph to coding agents through the [Model Context Protocol](https://modelcontextprotocol.io) (MCP), backed by the same single Relate store file the CLI and web UI use.

## Setup

`loom setup` registers Loom as an MCP server as part of project setup. No separate server installation is needed:

```bash
loom setup
```

To (re)register by hand, or after moving a project:

```bash
loom install-mcp
```

After setup, open your MCP client's configuration and confirm the Loom entry exists. Restart or reload the client so it picks up the server. If tools do not appear, see [Troubleshooting: MCP client does not show Loom tools](/reference/troubleshooting/#mcp-client-does-not-show-loom-tools).

## Tools

The MCP server exposes six tools:

- **`context`** — return graph context connected to a file, symbol, note, or memory. With `impact=true`, instead list the files that transitively depend on the target. Pass a `query` to also rank memories by vector similarity (hybrid retrieval).
- **`remember`** — save a memory about a decision or finding, linked to the files/symbols/topics it is about. Accepts a `confidence` (0..1); exact and near-duplicates return the existing memory instead of storing a copy unless `force` is set.
- **`search`** — vector search by meaning. By default over trusted memories; with `documents=true` it also searches symbols and notes in one merged ranking.
- **`forget`** — forget a memory, append-only: the node stays in history, but retrieval stops returning it.
- **`history`** — all memories about a file/symbol/topic, every review status, newest first.
- **`ask`** — answer a question from the graph (onboarding-style), with mandatory citations as graph paths; no LLM is involved, the answer is assembled from retrieved graph context. The CLI equivalent is `loom ask`, which also opens an interactive prompt when given no question.

Pending (auto-captured, unreviewed) memories are hidden from `context` and `search` unless explicitly requested.

## Resources and prompt

- **`loom://project/summary`** — graph counts plus the most recent trusted memories; a session-start briefing.
- **`loom://pending-review`** — auto-captured memories still awaiting human review.
- **`loom://memory/{id}`** — one memory by id, including its review status.
- **`loom_context` prompt** — expands a file's trusted context (graph neighbours plus approved memories; very low-confidence memories are never injected) into a message, so a fresh agent session starts warm without anyone calling tools manually.

## Compatible clients

Any coding agent that supports MCP tools can use Loom. `loom setup` / `loom install-mcp` writes the server entry into every supported client it finds (OpenCode, Claude Desktop, Cursor). The exact configuration syntax depends on the client; see your client's MCP documentation.

## Example workflow

1. A developer runs `loom setup` in the repository.
2. In the next session, the agent searches the graph for the module it is changing.
3. The agent finds a note from an earlier session explaining a design decision.
4. The agent uses that context instead of re-deriving it, and saves a new memory about the change it made.
