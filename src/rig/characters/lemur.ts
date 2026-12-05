import type { CharacterDefinition } from './index';
import { standardProfile } from './standard';
/** Upright primate: human arms and legs at native joint lengths, ringed tail follows bounded springs. */
export const lemur: CharacterDefinition = {
  slug: 'lemur', height: 1, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  bodyMapping: 'Upright primate: human arms and legs at native joint lengths, ringed tail follows bounded springs.',
  idleClip: 'source/idle',
  appendageRestRotations: [{ bone: 'tail.001', axisWorld: [1, 0, 0], degrees: 30 }],
  secondaryMotion: { bones: ['tail.001', 'tail.002', 'tail.003', 'tail.004', 'tail.005', 'tail.006'], stiffness: 32, damping: 9, response: 7, maxDegrees: 8 },
  movement: { ...standardProfile.movement, groundAppendages: [{ bones: ['tail.001', 'tail.002', 'tail.003', 'tail.004', 'tail.005', 'tail.006'], maxDegrees: 110 }] },
  evidence: ['lemur/facts.json'],
};
