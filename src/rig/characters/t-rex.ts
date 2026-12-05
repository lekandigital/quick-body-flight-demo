import type { CharacterDefinition } from './index';
import { woody } from './woody';
/** Bipedal dinosaur: horizontal spine and counterweight tail retained; head follows human head, tiny arms within small limits, legs follow human legs. */
export const tRex: CharacterDefinition = {
  slug: 't-rex', height: 4, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  bodyMapping: 'Bipedal dinosaur: horizontal spine and counterweight tail retained; head follows human head, tiny arms within small limits, legs follow human legs.',
  limitations: ['Not well developed: human full-tumble Roll is adapted to a bounded dinosaur prone recovery; root and pelvis clip rotations are capped at 20 degrees to retain body/tail contact.'],
  idleRestBones: ['leftUpperLeg', 'leftLowerLeg', 'leftFoot', 'rightUpperLeg', 'rightLowerLeg', 'rightFoot'],
  secondaryMotion: { bones: ['bip_tail', 'bip_tail_1', 'bip_tail_2', 'bip_tail_3', 'bip_tail_4', 'bip_tail_5', 'bip_tail_6', 'bip_tail_7', 'bip_tail_8'], stiffness: 32, damping: 9, response: 7, maxDegrees: 4 },
  movement: { ...woody.movement, rootClipMaxDegrees: 20, clipLimits: { hips: 20 },
    motionRestBones: { crouch: ['spine_01', 'spine_02'], crouchWalk: ['spine_01', 'spine_02'], jumpLand: ['spine_01', 'spine_02'], ninjaLand: ['spine_01', 'spine_02'] },
    groundAppendages: [{ bones: ['bip_tail', 'bip_tail_1', 'bip_tail_2', 'bip_tail_3', 'bip_tail_4', 'bip_tail_5', 'bip_tail_6', 'bip_tail_7', 'bip_tail_8'], maxDegrees: 90 }], footPlant: { height: 0.02 * 4 / 1.7, speed: 0.05 * 4 / 1.7, release: 0.08 * 4 / 1.7 }, limits: { ...woody.movement.limits, hips: 20, leftFoot: 15, rightFoot: 15, chest: 20, neck: 20, head: 35, leftUpperArm: 25, rightUpperArm: 25, leftHand: 25, rightHand: 25 }, hinge: { ...woody.movement.hinge, leftLowerArm: { axisWorld: [0, -1, 0], min: 0, max: 40 }, rightLowerArm: { axisWorld: [0, 1, 0], min: 0, max: 40 } } },
  evidence: ['t-rex/facts.json'],
};
