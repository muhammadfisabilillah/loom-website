---
title: Why captured memories start pending
description: Auto-capture is only safe if agents cannot act on unreviewed extractions. How loom capture, the review queue, and retrieval hiding work together.
---

An agent session produces a lot of text. Buried in it are real decisions — *"we chose SQLite for the local store because…"* — next to half-formed guesses. Extracting both automatically is easy. Trusting both automatically is how a graph quietly fills with confident nonsense.

That is why `loom capture` stores everything it extracts as **pending**:

```bash
loom capture session-transcript.txt
loom capture --commits 20
```

## Pending means invisible

Retrieval — `loom context`, `loom search`, and the MCP tools — hides pending (and rejected or forgotten) memories unless explicitly requested. An agent literally cannot retrieve a capture you have not looked at.

## Review is one command, or one panel

```bash
loom review                  # list the pending queue
loom review --accept <id>    # accept one
loom review --accept all     # accept everything pending
```

The same queue lives in the web UI (`loom ui` review panel) and over the HTTP API — CLI, UI, and API all act on the same store, so accepting in one place is accepting everywhere.

## Why not just filter by confidence later?

Confidence helps ranking, but it is a score computed at extraction time — it cannot tell you whether the extraction itself was faithful to the conversation. A human glance at a queue of short, sourced candidates (`capture:transcript` / `capture:git`) is cheap; debugging an agent that acted on a wrong memory is not.

Memories you store directly — `loom remember`, or an agent through MCP — are trusted immediately, still with duplicate detection and confidence scores. Automation proposes; humans dispose; the graph remembers only what survived review.

See [showcase: capture & review](/showcase/) and [concepts](/guides/concepts/).
