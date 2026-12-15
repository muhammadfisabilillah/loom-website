---
title: Measuring retrieval instead of claiming it
description: How Loom's hybrid graph+vector ranking is benchmarked in CI — Recall@10 = 0.929, MRR = 0.782, gate >= 0.8 — and why the numbers are published with the method.
---

“Semantic search” is easy to claim and hard to verify. Loom’s position since Phase 3 is boring on purpose: **measure it, gate it in CI, publish the numbers with the method.**

## The setup

- **Evaluation set**: a fixed suite of queries (`eval/queries.json`, 14 cases) over a known project graph, each with expected relevant nodes.
- **Metrics**: Recall@10 (how many of the expected results appear in the top 10) and MRR (how high the first expected result ranks).
- **Gate**: CI fails if Recall@10 drops below 0.8, so a ranking change that makes retrieval worse does not ship by accident.

## Current results

Introduced with **Recall@10 = 0.929** and **MRR = 0.782** — the numbers shown on the [landing page](/) and in the [changelog](/changelog/). They describe the benchmark suite, not your project; a different codebase will score differently. Publishing the gate alongside the score is the point: the claim is falsifiable.

## What is being ranked

Hybrid retrieval fuses two views of relevance:

1. **Graph distance** from the seed node (`loom context`), every hit carrying its relationship path.
2. **Vector similarity** over memories, symbols, and notes (default embedder: offline hashed; `local` or `api` optional).

Results are fused with Reciprocal Rank Fusion and weighted per memory by **confidence × recency**. A paraphrase that shares no words with the query can still surface — but only if the graph or the embeddings actually connect it, and the benchmark suite includes exactly those cases.

## Try it on your own project

```bash
loom search "where is the web server" --all
loom context src/main.py --query "where is the web server"
loom reembed --force   # after switching LOOM_EMBEDDER=local|api
```

If your queries behave differently, that gap is the most useful feedback there is — [open an issue](https://github.com/muhammadfisabilillah/loom-memory/issues) with the query and the expected node.
