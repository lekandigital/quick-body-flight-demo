import type { CharacterDefinition } from './index';
/** Pack target height; standard rig, six original Sheriff textures, no hidden meshes.
 * Limits are conservative engineering values tested by the parity suite, not anatomical claims.
 */
export const woody: CharacterDefinition = {
  slug: 'woody', height: 1.7, facing: 0, hiddenParts: [], materials: {},
  movement: {
    limits: { leftUpperArm: 175, rightUpperArm: 175, leftUpperLeg: 120, rightUpperLeg: 120,
      leftFoot: 50, rightFoot: 50, leftHand: 80, rightHand: 80, head: 65, neck: 35, chest: 65 },
    hinge: {
      leftLowerLeg: { axisWorld: [1, 0, 0], min: 0, max: 145 }, rightLowerLeg: { axisWorld: [1, 0, 0], min: 0, max: 145 },
      leftLowerArm: { axisWorld: [0, -1, 0], min: 0, max: 150 }, rightLowerArm: { axisWorld: [0, 1, 0], min: 0, max: 150 },
    },
    smoothing: { body: 12, hands: 8.4, feet: 10 },
    footPlant: { height: 0.02, speed: 0.05, release: 0.08 },
  },
  evidence: ['01-woody/facts.json', 'https://characters.disney.com/toy-story/woody',
    'https://www.disney.co.jp/fc/toystory/character/woody', 'https://www.pixar.com/toy-story'],
};
