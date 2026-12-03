# Vendored skills

All hashes in `skills-lock.json` exclude each skill's `UPSTREAM.md`. External skills are merged with owner/Vivid adaptations; owner-only skills keep their existing files byte-identical.

| Skill | Upstream | Merged commit | Owner edits kept | What changed |
| --- | --- | --- | --- | --- |
| better-auth-best-practices | better-auth/skills | `20c9e88a` | Vivid schema/env/no-push policy | Version-aware docs; `auth` CLI; Better Auth 1.7.5/beta.79 |
| diagnose | VCOS owner | `7f38dca4` | all files byte-identical | Provenance only |
| drizzle | VCOS `.agents/skills/drizzle` | `a8e4ba65` | `cd` is `apps/server` | Loader replaces the vendored drizzle-kit bundle |
| effect | kitlangton/skills | `22c35cb7` | Vivid references, owner wording, and local capability inventory | Scheduling and pagination corrections; local `rules/primitives.md`, generated declaration catalog, fit records, and probes for installed 4.0.2 |
| effect-service-design | dmmulroy/skills | `86033808` | owner `SKILL.md` | Added upstream audit reference, OpenAI metadata, and complete provenance |
| helix | HelixDB/skills | `199e5d03` | legacy notes kept in each folder | One barrel; each former SKILL.md is now GUIDE.md |
| infra | Vivid local | `8580c04b` | all local content | Provenance only |
| organization-best-practices | better-auth/skills | `20c9e88a` | pnpm/Vivid migration policy | `auth` CLI rename |
| product-description | VCOS owner | `11b030f9` | all files byte-identical | Provenance only |
| prototype | VCOS owner | `7f38dca4` | all files byte-identical | Provenance only |
| react-useeffect | softaworks/agent-toolkit | `3027f20f` | none | Provenance; content already current |
| runtime-integration-testing | Vivid local/VCOS doctrine | `local-2026-09-19` | real-runtime doctrine | Per-test PostgreSQL, HTTP, Auth, Pi/celld, Integrations and Alchemy guidance |
| turborepo | vercel/turborepo | `bcc853c2` | pnpm-only policy | Complete 2.11.2 refresh |
| vitest-evals | getsentry/vitest-evals | `8cff207d` | two pnpm install edits | Complete current refresh |
| app-designer | supplied by the owner as `app-designer.zip` | `local-2026-10-13` | pnpm in place of the other package manager | New: direction by three rendered explorations, slop scan, critic rubric |
| image-gen | owner's own skill | `local-2026-10-13` | reads the model output one level deeper, as the provider now returns it | New: image assets through Cloudflare unified AI |
| verify-vivid | Vivid owner | `local-2026-10-21` | ownership and cleanup from `5b9deee3` | Real-model Pi/celld journeys, assistant-scoped DOM counts, disposable SQL, cleanup and mandatory feature verification |
| state-machines | Vivid local | `local-2026-10-24` | all local content | Convert client lifecycles to Effect Machine 0.46.0 with gate lint rules and attempt checks for queued outcomes |
