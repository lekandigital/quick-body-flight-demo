import type { CharacterDefinition } from './index';
import { woody } from './woody';
export const mikeWazowski: CharacterDefinition = {
  slug: 'mike-wazowski', height: 1, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  bodyMapping: "One-eyed spherical monster: standard torso joints fit inside the ball; the whole rigid ball, eye and mouth follow Head together. Standard named arm and leg chains attach anatomically to Head, preserving thin limbs and the spherical body. Bounded head/chest motion and palm-only hands; no facial animation or body squash claimed.",
  idleClip: 'ual1/Idle_Loop',
  movement: { ...woody.movement, motionRestBones: { jumpLand: ['spine_01', 'spine_02'], ninjaLand: ['spine_01', 'spine_02'] }, rootMotionScale: 0.446059, floorSafeFeet: true,
    groundAppendages: [
      { bones: ['upperarm_l', 'lowerarm_l', 'hand_l'], maxDegrees: 10 },
      { bones: ['upperarm_r', 'lowerarm_r', 'hand_r'], maxDegrees: 10 },
    ],
    limits: { ...woody.movement.limits, head: 20, neck: 12, chest: 20, leftHand: 35, rightHand: 35 },
    hinge: { ...woody.movement.hinge, leftLowerLeg: { axisWorld: [1, 0, 0], min: 0, max: 90 }, rightLowerLeg: { axisWorld: [1, 0, 0], min: 0, max: 90 } },
    footPlant: { height: 0.011765, speed: 0.029412, release: 0.047059 },
  },
  evidence: ['mike-wazowski/facts.json', 'tools/character-lab/mike-wazowski-landmarks.json'],
};
