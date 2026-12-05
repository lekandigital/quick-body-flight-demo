import type { CharacterDefinition } from './index';
import { standardProfile } from './standard';
export const bigBuckBunny: CharacterDefinition = {
  slug: 'big-buck-bunny', height: 1.6, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  limitations: ['Frankie companion native wing rig: Not well developed. Separate static companion and original rig retained. Bunny avatar passes its own rig suite.'],
  bodyMapping: 'Rabbit: native broad body and short legs retained; human arms drive forelimbs, human knees drive short legs; six authored ear segments use bounded secondary motion. Frankie is a separate static companion; the failed native rig is retained separately.',
  idleRestBones: ['leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'rightUpperLeg', 'rightLowerLeg', 'rightFoot'],
  secondaryMotion: { bones: ['ear_1.L', 'ear_2.L', 'ear_3.L', 'ear_1.R', 'ear_2.R', 'ear_3.R'], stiffness: 32, damping: 9, response: 7, maxDegrees: 6 },
  movement: { ...standardProfile.movement, groundAppendages: [{ bones: ['ear_1.L', 'ear_2.L', 'ear_3.L'], maxDegrees: 90 }, { bones: ['ear_1.R', 'ear_2.R', 'ear_3.R'], maxDegrees: 90 }], floorSafeFeet: true, limits: { ...standardProfile.movement.limits, leftFoot: 15, rightFoot: 15 }, footPlant: { height: .02 * 1.6 / 1.7, speed: .05 * 1.6 / 1.7, release: .08 * 1.6 / 1.7 } },
  evidence: ['big-buck-bunny/facts.json'],
};
