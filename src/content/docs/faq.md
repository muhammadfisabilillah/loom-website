---
title: FAQ
description: When Loom is useful, its limitations, and language support.
---

## When is Loom useful?

- You use coding agents and re-explain the same project context every session.
- Your project knowledge lives in notes and decisions, not only in code.
- You want to see how files, symbols, notes, and memories relate, visually.

## When is it not the right fit?

- You need full call-graph or runtime analysis. Loom models project structure and context, not execution.
- You need automatic code editing. Loom provides context; your agent writes the code.
- You need a cloud-synced team service. Loom's store is local to the project.

## Which languages are supported?

Source ingestion supports **Python** and **JavaScript/TypeScript** projects. Files in other languages can exist in the project but do not get full symbol indexing.

## Does Loom replace my coding agent?

No. Loom is a context layer that agents use through MCP. It does not run the agent loop, prompts, or model.

## Where is my data stored?

In a project-local store created by `loom setup`, using the local Relate graph store. Nothing is sent to a cloud service.

## Is Loom free?

Loom is open source. See the repository for the license and how to contribute.

## Needs verification

- The exact license should be confirmed from the repository before stating it on the marketing site.
- Repository URL and contribution instructions need confirmation.
