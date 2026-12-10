---
title: Concepts
description: The context graph, nodes, relationships, the project-local store, and memory.
---

## Context graph

Loom represents your project as a graph: things are **nodes**, and the relationships between them are **edges**. Instead of a flat list of files, you get a structure that answers "what relates to this?"

## Nodes

Node types in the graph:

| Node | What it represents |
| --- | --- |
| **File** | A source file in your project |
| **Symbol** | A code symbol defined in a file, such as a function or class (Python, JavaScript/TypeScript) |
| **Note** | A free-form note attached to the project |
| **Topic** | A theme that groups related context |
| **Memory** | A saved fact about the project, linked to what it is about |

## Relationships

Edges connect nodes by their real relationships: a symbol is defined in a file, a note mentions a file, a memory is about a module. Retrieval follows these edges, so asking about one thing surfaces the things connected to it.

## Project-local store

The graph lives in a store local to your project. `loom setup` creates it using the local Relate graph store. Nothing is uploaded to a cloud service; the store is yours to inspect and delete.

## Memory

Memories are persistent notes with a link to what they are about. A memory might record that "auth uses refresh tokens" and link to the auth module's nodes. When you or an agent later ask about auth, the memory is part of the connected context.

## What the graph does not model

Loom does not build full call graphs and does not track runtime behavior. It models the project's structure and the context you and your agents add on top of it.
