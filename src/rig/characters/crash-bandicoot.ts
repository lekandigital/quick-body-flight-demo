import type { CharacterDefinition } from './index';
import { woody } from './woody';
export const crashBandicoot: CharacterDefinition = {
  slug: 'crash-bandicoot', height: 1.2, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  bodyMapping: "PS1 bandicoot mapping: original facets and large head retained, real limb chains follow the player with rigid sneakers and bounded palms. Uniform height only; no subdividing or smoothing geometry.",
  idleClip: 'ual1/Idle_Loop',
  movement: { ...woody.movement, rootMotionScale: 0.381472, floorSafeFeet: true,
    limits: { ...woody.movement.limits, head: 55, neck: 25, chest: 45, leftHand: 50, rightHand: 50 },
    footPlant: { height: 0.014118, speed: 0.035294, release: 0.056471 },
  },
  evidence: ['crash-bandicoot/facts.json', 'tools/character-lab/crash-bandicoot-landmarks.json'],
};
