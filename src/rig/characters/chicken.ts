import type { CharacterDefinition } from './index';
import { standardProfile } from './standard';
export const chicken: CharacterDefinition = {
  slug: 'chicken', height: 0.8, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  bodyMapping: 'Bird: human arms flap the real feathered wings through added upper/lower/tip chains; head and neck follow player head, native head-bob walk retained. Added thigh/knee/ankle chains bend real legs while sneakers stay rigid. No fingers exist.',
  idleRestBones: ['leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'rightUpperLeg', 'rightLowerLeg', 'rightFoot'],
  idleClip: 'source/Idle', secondaryMotion: { bones: ['Tail'], stiffness: 32, damping: 9, response: 7, maxDegrees: 4 },
  movement: { ...standardProfile.movement, groundAppendages: [{ bones: ['Tail'], maxDegrees: 90 }], rootMotionScale: 0.152302, floorSafeFeet: true, limits: { ...standardProfile.movement.limits, leftFoot: 15, rightFoot: 15, leftUpperArm: 75, rightUpperArm: 75, leftHand: 15, rightHand: 15, head: 35, neck: 20, chest: 35 }, footPlant: { height: .02 * 0.8 / 1.7, speed: .05 * 0.8 / 1.7, release: .08 * 0.8 / 1.7 } },
  evidence: ['chicken/facts.json'],
};
