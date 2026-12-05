import type { CharacterDefinition } from './index';
import { standardProfile } from './standard';
export const theo: CharacterDefinition = {
  slug: 'theo', height: 1, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  bodyMapping: "Short-limbed teddy mapping: measured limbs reduce reach and stride, sneakers remain rigid and ears follow the large rigid head; original two-joint rear appendage retained. Human arms drive short elbow chains; palm-only gloves. No procedural replacement.",
  secondaryMotion: { bones: ['Joint 13', 'Joint 14'], stiffness: 24, damping: 9, response: 5, maxDegrees: 3 },
  idleClip: 'ual1/Idle_Loop',
  movement: { ...standardProfile.movement, rootMotionScale: 0.476031, floorSafeFeet: true,
    limits: { ...standardProfile.movement.limits, head: 55, neck: 25, chest: 45, leftHand: 50, rightHand: 50 },
    hinge: { ...standardProfile.movement.hinge, leftLowerLeg: { axisWorld: [1, 0, 0], min: 0, max: 85 }, rightLowerLeg: { axisWorld: [1, 0, 0], min: 0, max: 85 } },
    footPlant: { height: 0.02, speed: 0.05, release: 0.065 },
  },
  evidence: ['theo/facts.json', 'tools/character-lab/theo-source-plan.json'],
};
