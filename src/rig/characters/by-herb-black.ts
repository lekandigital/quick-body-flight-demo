import type { CharacterDefinition } from './index';
import { standardProfile } from './standard';
export const byHerbBlack: CharacterDefinition = {
  slug: 'by-herb-black', height: 1.2, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  bodyMapping: "Child proportions: human upper body follows the real arms, helmet and face stay rigid. Short measured legs scale root displacement with measured crouch clearance; palm tracking preserves authored fingers without claiming individual finger controls.",
  idleClip: 'ual1/Idle_Loop',
  movement: { ...standardProfile.movement, rootMotionScale: 0.383503, motionUpperBodyWeight: { crouchWalk: .9 }, floorSafeFeet: true,
    limits: { ...standardProfile.movement.limits, head: 55, neck: 25, chest: 45, leftHand: 50, rightHand: 50 },
    hinge: { ...standardProfile.movement.hinge, leftLowerLeg: { axisWorld: [1, 0, 0], min: 0, max: 105 }, rightLowerLeg: { axisWorld: [1, 0, 0], min: 0, max: 105 } },
    footPlant: { height: 0.014118, speed: 0.035294, release: 0.056471 },
  },
  evidence: ['by-herb-black/facts.json', 'tools/character-lab/by-herb-black-landmarks.json'],
};
