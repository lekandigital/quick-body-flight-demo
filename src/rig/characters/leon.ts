import type { CharacterDefinition } from './index';
import { woody } from './woody';
export const leon: CharacterDefinition = {
  slug: 'leon', height: 1.8, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  bodyMapping: 'Human body maps to audited body deform chains; facial and twist helper weights follow their verified anatomical deform parent; original full rig retained separately.',
  idleRestBones: ['leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'rightUpperLeg', 'rightLowerLeg', 'rightFoot'],
  // Real rope-jump CPU replay: hybrid chest cap 65→50 gives p99 2.575→2.435.
  // Original clip limits, full tracking and swimming keep their existing values.
  movement: { ...woody.movement, floorSafeFeet: true, trackedUpperBodyLimits: { chest: 50 } },
  evidence: ['leon/facts.json'],
};
