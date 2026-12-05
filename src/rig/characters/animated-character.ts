import type { CharacterDefinition } from './index';
import { standardProfile } from './standard';
export const animatedCharacter: CharacterDefinition = {
  slug: 'animated-character', height: 1.73, facing: 0, hiddenParts: [], materials: {}, handMode: 'fingers',
  idleClip: 'source/Iddle',
  movement: { ...standardProfile.movement, floorSafeFeet: true, limits: { ...standardProfile.movement.limits, leftHand: 55, rightHand: 55 } },
  evidence: ['animated-character/facts.json'],
};
