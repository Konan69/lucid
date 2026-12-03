---
name: helix
description: HelixDB. Drive the `helix` CLI (local Docker/Podman instances and WorkOS-authenticated Helix Cloud), write queries with the TypeScript SDK `@helix-db/helix-db` or raw JSON for POST /v2/query, review query shape against the planner, and design an agent memory system on Helix (graph plus vector plus BM25). Use for any HelixDB task.
---

# Helix

Read the part that matches the task. Paths are relative to this skill's folder.

| Task | Read |
| --- | --- |
| Scaffold, run, stop, inspect or operate an instance; `helix query`; Helix Cloud | `cli/GUIDE.md`, then `cli/REFERENCE.md` and `cli/EXAMPLES.md` |
| Write or revise a query with `@helix-db/helix-db` | `query/GUIDE.md`, then `query/REFERENCE.md` and `query/EXAMPLES.md` |
| Author or debug a raw JSON query for `POST /v2/query` | `json/GUIDE.md`, then `json/REFERENCE.md`, `json/EXAMPLES.md` and `json/ERROR-HANDLING.md` |
| Review or improve query performance | `optimize/GUIDE.md`, then `optimize/REFERENCE.md` and `optimize/EXAMPLES.md` |
| Design an agent memory system on Helix | `memory/GUIDE.md`, then `memory/REFERENCE.md`, `memory/EXAMPLES.md` or `memory/EXAMPLES.rust.md` |

When the target is Helix Cloud, use the Helix MCP first.
