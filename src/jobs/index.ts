import { z } from 'zod';

/**
 * `.blend` import/export conversion jobs run by blender_transformer, plus the
 * fidelity report surfaced to users (what a conversion dropped/approximated).
 */

export const JobStateSchema = z.enum(['queued', 'running', 'done', 'error']);
export type JobState = z.infer<typeof JobStateSchema>;

export const ConversionDropSchema = z.object({
  kind: z.string(), // e.g. 'shader-node', 'modifier', 'driver', 'physics'
  target: z.string().optional(), // element name/eid affected
  detail: z.string(),
});
export type ConversionDrop = z.infer<typeof ConversionDropSchema>;

export const ConversionReportSchema = z.object({
  direction: z.enum(['blend-to-gltf', 'gltf-to-blend']),
  blenderVersion: z.string(),
  drops: z.array(ConversionDropSchema),
  warnings: z.array(z.string()),
});
export type ConversionReport = z.infer<typeof ConversionReportSchema>;

export const ImportJobSchema = z.object({
  id: z.string(),
  sceneId: z.string(),
  blendRef: z.string(),
  state: JobStateSchema,
  report: ConversionReportSchema.optional(),
  error: z.string().optional(),
});
export type ImportJob = z.infer<typeof ImportJobSchema>;

export const ExportJobSchema = z.object({
  id: z.string(),
  sceneId: z.string(),
  revision: z.number().int(),
  state: JobStateSchema,
  blendRef: z.string().optional(),
  report: ConversionReportSchema.optional(),
  error: z.string().optional(),
});
export type ExportJob = z.infer<typeof ExportJobSchema>;
