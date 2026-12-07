import { z } from 'zod';

/**
 * REST DTOs for the blender_api gateway (scenes, documents, versions,
 * import/export). Request/response bodies carry Zod schemas for
 * @hono/zod-validator on the server and typed react-query hooks on the client.
 */

export const SceneSummarySchema = z.object({
  id: z.string(),
  name: z.string(),
  headRevision: z.number().int(),
  updatedAt: z.string(),
});
export type SceneSummary = z.infer<typeof SceneSummarySchema>;

export const SceneSchema = SceneSummarySchema.extend({
  ownerId: z.string(),
  latestSnapshotRef: z.string(),
  createdAt: z.string(),
});
export type Scene = z.infer<typeof SceneSchema>;

export const CreateSceneRequestSchema = z.object({ name: z.string().min(1) });
export type CreateSceneRequest = z.infer<typeof CreateSceneRequestSchema>;

export const ImportBlendResponseSchema = z.object({
  sceneId: z.string(),
  jobId: z.string(),
});
export type ImportBlendResponse = z.infer<typeof ImportBlendResponseSchema>;

/** Document fetch: a base snapshot plus ops applied since (client coalesces). */
export const DocumentResponseSchema = z.object({
  revision: z.number().int(),
  snapshotRef: z.string(),
  // opsSinceRef is present when the client should apply a tail on top of the snapshot.
  opsSinceRef: z.string().optional(),
});
export type DocumentResponse = z.infer<typeof DocumentResponseSchema>;

export const ExportRequestSchema = z.object({
  revision: z.number().int().optional(), // defaults to head
});
export type ExportRequest = z.infer<typeof ExportRequestSchema>;

export const ExportResponseSchema = z.object({ jobId: z.string() });
export type ExportResponse = z.infer<typeof ExportResponseSchema>;

export const VersionSchema = z.object({
  id: z.string(),
  sceneId: z.string(),
  revision: z.number().int(),
  label: z.string().nullable(),
  blendExportRef: z.string().nullable(),
  createdAt: z.string(),
});
export type Version = z.infer<typeof VersionSchema>;

export const CreateVersionRequestSchema = z.object({
  revision: z.number().int(),
  label: z.string().optional(),
});
export type CreateVersionRequest = z.infer<typeof CreateVersionRequestSchema>;
