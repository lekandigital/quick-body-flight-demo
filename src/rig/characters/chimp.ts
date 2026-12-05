import type { CharacterDefinition } from './index';
import { standardProfile } from './standard';
export const chimp: CharacterDefinition = {
  slug: 'chimp', height: 1.2, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  bodyMapping: 'Primate: actual supplied capuchin-style mesh retained under requested chimp ID, including nine tail joints, long arms, short thumbs and native proportions. Human reach drives arms, human steps drive legs; native walk retained separately. Palm-only tracking; original finger joints retained.',
  idleRestBones: ['leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'rightUpperLeg', 'rightLowerLeg', 'rightFoot'],
  secondaryMotion: { bones: ['queue1', 'queue2', 'queue3', 'queue4', 'queue5', 'queue6', 'queue7', 'queue8', 'queue9'], stiffness: 32, damping: 9, response: 7, maxDegrees: 5 },
  movement: { ...standardProfile.movement, groundAppendages: [{ bones: ['queue1', 'queue2', 'queue3', 'queue4', 'queue5', 'queue6', 'queue7', 'queue8', 'queue9'], maxDegrees: 110 }], floorSafeFeet: true, limits: { ...standardProfile.movement.limits, leftFoot: 15, rightFoot: 15 }, footPlant: { height: .02 * 1.2 / 1.7, speed: .05 * 1.2 / 1.7, release: .08 * 1.2 / 1.7 } },
  evidence: ['chimp/facts.json'],
};
