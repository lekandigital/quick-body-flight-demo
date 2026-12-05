import type { CharacterDefinition } from './index';
import { standardProfile } from './standard';
export const realisticMan: CharacterDefinition = {
  slug: 'realistic-man', height: 1.8, facing: 0, hiddenParts: [], materials: {}, handMode: 'fingers',
  idleRestBones: ['leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'rightUpperLeg', 'rightLowerLeg', 'rightFoot'],
  idleExpressions: [
    { targets: ['Blink_Left', 'Blink_Right'], period: 5, phase: 1, duration: .24, strength: 1 },
    { targets: ['Smile_Left', 'Smile_Right'], period: 11, phase: 3, duration: 3, strength: .22 },
    { targets: ['MouthOpen'], period: 13, phase: 7, duration: 1.2, strength: .12 },
  ],
  movement: { ...standardProfile.movement, floorSafeFeet: true, limits: { ...standardProfile.movement.limits, leftUpperArm: 155, rightUpperArm: 155, leftHand: 55, rightHand: 55 } },
  evidence: ['realistic-man/facts.json'],
};
