---
title: Loom 0.4.0 — hosted/team mode, still local-first
description: Loom 0.4.0 (2026-12-14) adds optional self-hosted team mode — auth, per-project stores, share links, push/pull sync, PR impact comments, audit and quotas — while local mode stays the unchanged default.
---

*2026-12-14 · Release notes companion to the [changelog](/changelog/)*

Loom 0.4.0 completes Phase 6 of the roadmap: the same server that powers the local graph UI can now be run, optionally, as a small team server.

## What 0.4.0 adds

- **Self-hosted hosted mode** with `LOOM_REQUIRE_AUTH=1`: password accounts (PBKDF2), bearer session tokens, a project switcher and login in the web UI.
- **Per-project stores with membership roles** (owner/admin/member). Each project is its own Relate store file on your server — no shared mega-graph, no vendor cloud.
- **Read-only share links** for graph/context access, plus whole-store export/import.
- **`loom push` / `loom pull` sync** between a local checkout and a hosted project. The local store stays the source of truth, and previous copies are kept as `.bak` files.
- **GitHub PR impact comments** through an HMAC-verified webhook — dry-run unless you explicitly enable posting with `LOOM_GITHUB_COMMENT=1`.
- **Admin audit log and quotas**: who changed what, when; limits on projects per user and memories per project.

## What it deliberately is not

There is **no managed cloud and no paid SaaS tier**. Hosted mode is software you run on infrastructure you control; without `LOOM_REQUIRE_AUTH=1`, the server behaves exactly like the local single-user app you already have.

Upgrade with:

```bash
pip install -U loom-context-graph
loom doctor
```

Details: [changelog](/changelog/) · [roadmap](/roadmap/) · [CLI reference: team sync](/reference/cli/#team-sync-hosted-mode-opt-in)
