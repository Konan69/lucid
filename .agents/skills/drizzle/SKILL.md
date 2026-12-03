---
name: drizzle
description: Load the official Drizzle skills that match the installed drizzle-kit. Use before reading or editing Drizzle schemas, queries, `drizzle.config.ts` or migrations, running a drizzle-kit command, or handling drizzle-kit output such as `missing_hints` or an error envelope.
---

# Drizzle

drizzle-kit ships its agent skills inside the installed package, versioned with the CLI. Load them from `apps/server`; never from memory or a copied file.

```bash
cd apps/server
npx -y @tanstack/intent@0.5.6 load drizzle-kit#<skill>
```

| Work                                                         | Load                                       |
| ------------------------------------------------------------ | ------------------------------------------ |
| Start of any Drizzle work: surface selection (MCP, then CLI) | `drizzle-kit#drizzle`                      |
| Config, generate vs push, dialect notes                      | `drizzle-kit#drizzle-migrations`           |
| Create a migration                                           | `drizzle-kit#drizzle-generate`             |
| `missing_hints`: renames and data-loss confirmations         | `drizzle-kit#drizzle-hints`                |
| Error codes, exit codes, the JSON envelope                   | `drizzle-kit#drizzle-responses-and-errors` |
| `--output text` vs `--output json`, non-TTY runs             | `drizzle-kit#drizzle-output-modes`         |
| Introspect a database into a schema                          | `drizzle-kit#drizzle-pull`                 |
| Push a schema to a database                                  | `drizzle-kit#drizzle-push`                 |

`AGENTS.md` still wins: generate and review SQL before `db:migrate`, never `push` to a shared, preview, dev or production database, and resolve `missing_hints` with explicit hints, never by guessing.
