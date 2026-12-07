import { describe, it, expect } from 'vitest';
import {
  ClientMessageSchema,
  ServerMessageSchema,
  parseClientMessage,
  ConversionReportSchema,
} from './index.js';
import { sampleOpMessage, sampleAck } from './test/index.js';

describe('blender_types', () => {
  it('parses a client op message (wrapping a glTF edit-op)', () => {
    expect(parseClientMessage(sampleOpMessage)).toEqual(sampleOpMessage);
  });

  it('rejects an op message carrying an invalid edit-op', () => {
    const bad = { ...sampleOpMessage, ops: [{ k: 'node.nope' }] };
    expect(ClientMessageSchema.safeParse(bad).success).toBe(false);
  });

  it('parses a server ack message', () => {
    expect(ServerMessageSchema.safeParse(sampleAck).success).toBe(true);
  });

  it('validates a conversion report', () => {
    expect(
      ConversionReportSchema.safeParse({
        direction: 'blend-to-gltf',
        blenderVersion: '4.x',
        drops: [{ kind: 'modifier', detail: 'Subdivision applied' }],
        warnings: [],
      }).success
    ).toBe(true);
  });
});
