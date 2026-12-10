---
title: MCP integration
description: How coding agents connect to Loom through MCP, and what they can do.
---

Loom exposes its graph to coding agents through the [Model Context Protocol](https://modelcontextprotocol.io) (MCP).

## Setup

`loom setup` registers Loom as an MCP server as part of project setup. No separate server installation is needed:

```bash
loom setup
```

After setup, open your MCP client's configuration and confirm the Loom entry exists. Restart or reload the client so it picks up the server.

## What agents can do

Through Loom's MCP tools, a compatible agent can:

- **Search the project graph** for files, symbols, and notes related to a concept.
- **Retrieve connected context**: follow relationships from a starting point instead of relying on keyword matches alone.
- **Remember**: save memories about decisions and findings, linked to the files or symbols they are about.

## Compatible clients

Any coding agent that supports MCP tools can use Loom. This includes popular agents that support the Model Context Protocol. The exact configuration syntax depends on the client; see your client's MCP documentation and point it at the Loom server registered by `loom setup`.

## Example workflow

1. A developer runs `loom setup` in the repository.
2. In the next session, the agent searches the graph for the module it is changing.
3. The agent finds a note from an earlier session explaining a design decision.
4. The agent uses that context instead of re-deriving it, and saves a new memory about the change it made.

## Needs verification

- Which MCP clients are tested against Loom should be confirmed from the repository's integration docs.
- The exact tool names exposed over MCP should be confirmed from the server's tool listing.
