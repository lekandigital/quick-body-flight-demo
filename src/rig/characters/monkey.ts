import type { CharacterDefinition } from './index';
import { standardProfile } from './standard';
/** Primate: long arms follow human reach, legs follow human steps, palms and seven tail joints retained. */
export const monkey: CharacterDefinition = {
  slug: 'monkey', height: 1, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  bodyMapping: 'Primate: long arms follow human reach, legs follow human steps, palms and seven tail joints retained.',
  idleRestBones: ['leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'rightUpperLeg', 'rightLowerLeg', 'rightFoot'],
  secondaryMotion: { bones: ['b_Tail01', 'b_Tail02', 'b_Tail03', 'b_Tail04', 'b_Tail05', 'b_Tail06', 'b_Tail07'], stiffness: 32, damping: 9, response: 7, maxDegrees: 8 },
  movement: { ...standardProfile.movement, groundAppendages: [{ bones: ['b_Tail01', 'b_Tail02', 'b_Tail03', 'b_Tail04', 'b_Tail05', 'b_Tail06', 'b_Tail07'], maxDegrees: 110 }] },
  evidence: ['monkey/facts.json'],
};
