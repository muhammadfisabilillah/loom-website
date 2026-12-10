---
title: Introduction
description: What Loom is, what it is not, and who it helps.
template: splash
---

import LinkCard from '@components/LinkCard.astro';

Loom is an open-source **context graph for coding agents**. It connects the parts of your project: files, code symbols, notes, topics, and saved memories. Instead of matching keywords, agents and humans can follow relationships to find context that belongs together.

## What Loom does

- **Ingests your project** into a graph with `loom setup`: a project-local store built from your source files.
- **Connects context**: files link to the symbols they define, the notes that mention them, and the topics they belong to.
- **Remembers across sessions**: save memories about decisions and findings, linked to what they are about.
- **Serves agents over MCP**: `loom setup` registers Loom as an MCP server, so compatible coding agents can search, remember, and retrieve context through tools.
- **Shows the graph visually**: a web UI lets you explore nodes, edges, and paths directly.

## What Loom is not

- It is **not a full call-graph analyzer**. It indexes relationships between files, symbols, notes, and memories, not complete runtime call graphs.
- It is **not an autonomous agent** and it does not edit code. Loom is a context layer your agent uses.
- It is **not a cloud service**. The store is local to your project.
- It does **not support every programming language**. Source ingestion currently covers Python and JavaScript/TypeScript projects.

## Who it helps

- **Developers using coding agents** who are tired of re-explaining their project every session.
- **Teams** who want project knowledge to persist beyond a single conversation.
- **Anyone exploring a codebase** who wants to see how parts connect, visually.

<div class="cta-links">
  <LinkCard title="Quickstart" href="/quickstart/" description="Install Loom, run setup, connect an agent." />
  <LinkCard title="CLI reference" href="/reference/cli/" description="Every command with examples." />
</div>

## Needs verification

- The GitHub URL used across this site (`https://github.com/loom`) is a placeholder pending the canonical repository URL. Confirm before publishing.
- `pip install loom` matches the documented install path, but the exact package name on PyPI should be confirmed against the release.
