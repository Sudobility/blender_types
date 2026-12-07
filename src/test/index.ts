import type { OpMessage, ServerMessage } from '../index.js';

/** Fixtures for downstream tests (`@sudobility/blender_types/test`). */

export const sampleOpMessage: OpMessage = {
  type: 'op',
  opId: 'op-1',
  seq: 1,
  baseRevision: 0,
  ops: [
    {
      k: 'node.transform',
      eid: 'node-1',
      transform: { t: [1, 0, 0], r: [0, 0, 0, 1], s: [1, 1, 1] },
    },
  ],
};

export const sampleAck: ServerMessage = {
  type: 'ack',
  opId: 'op-1',
  revision: 1,
};
