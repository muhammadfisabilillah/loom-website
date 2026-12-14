---
title: Web UI
description: Explore the graph, search, inspect selections, review pending memories, and check freshness and graph health in the UI shipped with loom ui.
---

The Loom web UI is a local web app for exploring your project's context graph. It ships inside the Python package — run it with:

```bash
loom ui
```

Then open the URL it prints (default `http://127.0.0.1:8000`). Note that the graph mockup on the [landing page](/) is illustrative only; this is the real UI.

## Graph

The graph view shows your project as connected nodes:

- **Files** from your project.
- **Code symbols** defined in those files, connected by `IMPORTS`, `CALLS`, `INHERITS`, and more.
- **Notes** you or your team saved.
- **Topics** that group related context.
- **Memories** linked to what they are about.
- **Routes** for HTTP endpoints exposed by files/symbols.

Edges show relationships. Following them is the point: start at one file and see which notes, symbols, and memories relate to it.

## Search

Search looks across the graph, not only file contents. Semantic search spans memories, symbols, and notes, and results are ranked by hybrid graph + vector relevance (weighted by memory confidence and recency). Query for a concept like "setup" or "auth" and results include the related files, symbols, and notes.

## Selection summary

Select a node and the UI summarizes it: what it is, what connects to it, and which memories mention it. This is the quickest way to answer "what relates to this?" — including impact-style questions about what depends on a file.

## Saved memories and review queue

Memories are persistent facts about your project. From the UI you can browse them and see the graph context they are attached to. Agents save memories through MCP tools; you review them here.

The UI also hosts the **review queue panel**: memories extracted by `loom capture` wait here as pending, hidden from agents until you accept or reject them — the same queue as `loom review` on the CLI.

## Freshness and graph health

The UI shows freshness state for the active store (last ingest time / pending changes, mirroring `loom status`), and a report panel surfaces graph health issues (circular imports, orphan files, mirroring `loom report`).
