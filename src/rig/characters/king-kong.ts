import type { CharacterDefinition } from './index';
import { woody } from './woody';
export const kingKong: CharacterDefinition = {
  slug: 'king-kong', height: 3, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  bodyMapping: 'Ape: human arms follow native long reach and human steps follow short legs; native forward hunch and knuckle idle/gait retained. No human torso straightening.',
  idleClip: 'source/idle',
  idleRestBones: ['leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'rightUpperLeg', 'rightLowerLeg', 'rightFoot'],
  movement: { ...woody.movement, floorSafeFeet: true, limits: { ...woody.movement.limits, leftFoot: 15, rightFoot: 15 }, footPlant: { height: .02 * 3 / 1.7, speed: .05 * 3 / 1.7, release: .08 * 3 / 1.7 }, smoothing: { body: 9, hands: 7, feet: 8 } },
  evidence: ['king-kong/facts.json'],
};
