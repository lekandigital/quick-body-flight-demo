import type { CharacterDefinition } from './index';
import { woody } from './woody';
export const jackSparrow: CharacterDefinition = {
  slug: 'jack-sparrow', height: 1.75, facing: 0, hiddenParts: [], materials: {"n_ca201_0d03.png.013": {"metalness": 0.75, "roughness": 0.5}, "n_ca201_0d03.png.017": {"metalness": 0.75, "roughness": 0.5}, "Submesh_7.008": {"metalness": 0.75, "roughness": 0.5}}, handMode: 'palm',
  bodyMapping: 'Human body follows the retained skinned copy, with original coat, sash, dreadlocks and props.',
  garmentFollowers: [{ bone: 'coat_l', driver: 'thigh_l', amount: .18 }, { bone: 'coat_r', driver: 'thigh_r', amount: .18 }],
  secondaryMotion: { bones: ['hair_spring_00', 'hair_spring_01', 'hair_spring_02', 'hair_spring_03', 'hair_spring_04', 'coat_l', 'coat_r'], stiffness: 36, damping: 10, response: 6, maxDegrees: 3 },
  limitations: ['Not well developed: deep crouches, high knees and seated poses can intersect the coat and sash; bounded springs do not provide cloth collision.'],
  movement: { ...woody.movement, floorSafeFeet: true },
  evidence: ['jack-sparrow/facts.json'],
};
