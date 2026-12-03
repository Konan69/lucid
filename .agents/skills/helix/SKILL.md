---
name: helix
description: HelixDB v3: drive the `helix` CLI (init, local Docker/Podman instances, WorkOS cloud, `helix query`), write queries with the TypeScript SDK `@helix-db/helix-db` v3, author raw JSON `POST /v2/query` requests, review query performance, and design an agent memory system on Helix. Use for any HelixDB task.
---

# Helix

HelixDB v3 has no `.hx` files and no `helix compile`; queries are built with the TypeScript SDK or a raw JSON operation tree and sent with `helix query` or `Client.query`. Read the part that matches the task (paths are relative to this skill's folder):

| Task | Read |
| --- | --- |
| Scaffold, run, stop, inspect or deploy an instance; `helix query`; Helix Cloud | `cli/GUIDE.md`, then `cli/REFERENCE.md` and `cli/EXAMPLES.md` |
| Write or revise a query with `@helix-db/helix-db` v3 | `query-typescript/GUIDE.md`, then `query-typescript/REFERENCE.md` and `query-typescript/EXAMPLES.md` |
| Author or debug a raw JSON `POST /v2/query` request | `query-json-dynamic/GUIDE.md`, then `query-json-dynamic/REFERENCE.md`, `query-json-dynamic/EXAMPLES.md`, and `query-json-dynamic/ERROR-HANDLING.md` |
| Review or improve query performance | `query-optimize/GUIDE.md`, then `query-optimize/REFERENCE.md` and `query-optimize/EXAMPLES.md` |
| Design an agent memory system on Helix | `memory/GUIDE.md`, then `memory/REFERENCE.md`, `memory/EXAMPLES.md` (TypeScript) or `memory/EXAMPLES.rust.md` |

When the target is Helix Cloud, use the Helix MCP first.
