import type { CharacterDefinition } from './index';
import { woody } from './woody';
export const yoda: CharacterDefinition = {
  slug: 'yoda', height: 0.66, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  bodyMapping: 'Human torso/arms map to the original three-fingered small body; short legs retain native lengths and bounded stride. Robe retained.',
  idleRestBones: ['leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'rightUpperLeg', 'rightLowerLeg', 'rightFoot'],
  movement: { ...woody.movement, floorSafeFeet: true, limits: { ...woody.movement.limits, chest: 45, leftUpperLeg: 90, rightUpperLeg: 90 }, footPlant: { height: .02 * .66 / 1.7, speed: .05 * .66 / 1.7, release: .08 * .66 / 1.7 } },
  evidence: ['yoda/facts.json'],
};
