# @sudobility/blender_types

API payload/response types, the WebSocket transport envelope, and `.blend` import/export job
types for the Blender web viewer/editor. Bridges the generic glTF op schema
(`@sudobility/gltf_types`) to this project's API.

## Exports

- `.` — WS envelope (`ClientMessageSchema`/`ServerMessageSchema`, `OpMessage`, `RejectCode`),
  REST DTOs (`Scene`, `Version`, `ImportBlendResponse`, `DocumentResponse`, …), job types
  (`ImportJob`, `ExportJob`, `ConversionReport`), error shapes, and re-exports of the glTF
  op vocabulary from `@sudobility/gltf_types`.
- `./test` — fixtures.

Requires a `.npmrc` with `@sudobility:registry=https://npm.pkg.github.com` and a
`read:packages` token.
