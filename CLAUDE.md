# CLAUDE.md — @sudobility/blender_types

API payloads/responses, the WS transport envelope, and `.blend` import/export job types for
the Blender web viewer/editor. Bridges `@sudobility/gltf_types` (generic glTF ops) to the API.
Part of the design in the `blender_plans` repo.

## Stack
- TypeScript (strict), ESM.
- Runtime peers include `@sudobility/gltf_types`, `zod`.
- Build `vite build && tsc -p tsconfig.build.json`; vitest; eslint/prettier.
- Published `@sudobility/blender_types` to GitHub Packages via `Sudobility/workflows` CI.

## Layout
- `src/ws/` — ClientMessage/ServerMessage envelope wrapping `EditOpSchema`.
- `src/rest/` — scene/document/version/import/export DTOs.
- `src/jobs/` — ImportJob/ExportJob + ConversionReport (fidelity warnings).
- `src/errors/` — normalized ApiError.

## Rules
- This package holds the client↔api contract. The generic glTF op schema stays in
  `gltf_types`; do not fork it here — re-export it.
- Zod schemas are the source of truth; export types via `z.infer`.

## Git policy
Do not commit/push unless explicitly asked in the turn.
