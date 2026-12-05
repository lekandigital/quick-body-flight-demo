import type { CharacterDefinition } from './index';
import { woody } from './woody';
export const animatedCharacter: CharacterDefinition = {
  slug: 'animated-character', height: 1.73, facing: 0, hiddenParts: [], materials: {}, handMode: 'fingers',
  idleClip: 'source/Iddle',
  movement: { ...woody.movement, floorSafeFeet: true, limits: { ...woody.movement.limits, leftHand: 55, rightHand: 55 } },
  evidence: ['animated-character/facts.json'],
};
