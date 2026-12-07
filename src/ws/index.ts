import { z } from 'zod';
import { EditOpSchema } from '@sudobility/gltf_types';

/**
 * WebSocket transport envelope. Wraps the generic glTF {@link EditOpSchema} from
 * gltf_types with session/sequencing metadata. See blender_plans
 * 03-gltf-edit-op-schema.md §2.
 */

// ── client → server ─────────────────────────────────────────────────────────
export const OpMessageSchema = z.object({
  type: z.literal('op'),
  opId: z.string(),
  seq: z.number().int(),
  baseRevision: z.number().int(),
  ops: z.array(EditOpSchema),
});
export type OpMessage = z.infer<typeof OpMessageSchema>;

export const HelloMessageSchema = z.object({
  type: z.literal('hello'),
  sessionToken: z.string(),
  sceneId: z.string(),
  protocol: z.number().int(),
});
export const UndoMessageSchema = z.object({
  type: z.literal('undo'),
  opId: z.string(),
});
export const RedoMessageSchema = z.object({
  type: z.literal('redo'),
  opId: z.string(),
});
export const CheckpointMessageSchema = z.object({
  type: z.literal('checkpoint'),
  opId: z.string(),
  label: z.string().optional(),
});
export const RequestSnapshotMessageSchema = z.object({
  type: z.literal('requestSnapshot'),
  fromRevision: z.number().int().optional(),
});
export const PingMessageSchema = z.object({ type: z.literal('ping') });

export const ClientMessageSchema = z.discriminatedUnion('type', [
  OpMessageSchema,
  HelloMessageSchema,
  UndoMessageSchema,
  RedoMessageSchema,
  CheckpointMessageSchema,
  RequestSnapshotMessageSchema,
  PingMessageSchema,
]);
export type ClientMessage = z.infer<typeof ClientMessageSchema>;

// ── server → client ─────────────────────────────────────────────────────────
export const RejectCodeSchema = z.enum([
  'STALE_REVISION',
  'UNKNOWN_EID',
  'INVALID_OP',
  'CONFLICT',
  'LOCKED',
]);
export type RejectCode = z.infer<typeof RejectCodeSchema>;

export const WelcomeMessageSchema = z.object({
  type: z.literal('welcome'),
  revision: z.number().int(),
  snapshotRef: z.string(),
  protocol: z.number().int(),
});
export const AckMessageSchema = z.object({
  type: z.literal('ack'),
  opId: z.string(),
  revision: z.number().int(),
});
export const RejectMessageSchema = z.object({
  type: z.literal('reject'),
  opId: z.string(),
  code: RejectCodeSchema,
  message: z.string(),
  resync: z.boolean().optional(),
});
export const SnapshotMessageSchema = z.object({
  type: z.literal('snapshot'),
  revision: z.number().int(),
  snapshotRef: z.string(),
});
export const EventMessageSchema = z.object({
  type: z.literal('event'),
  revision: z.number().int(),
  ops: z.array(EditOpSchema),
});
export const PongMessageSchema = z.object({ type: z.literal('pong') });

export const ServerMessageSchema = z.discriminatedUnion('type', [
  WelcomeMessageSchema,
  AckMessageSchema,
  RejectMessageSchema,
  SnapshotMessageSchema,
  EventMessageSchema,
  PongMessageSchema,
]);
export type ServerMessage = z.infer<typeof ServerMessageSchema>;

export const parseClientMessage = (v: unknown): ClientMessage =>
  ClientMessageSchema.parse(v);
export const parseServerMessage = (v: unknown): ServerMessage =>
  ServerMessageSchema.parse(v);
