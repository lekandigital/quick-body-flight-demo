import type { CharacterDefinition } from './index';
import { woody } from './woody';
/** Character-2 only; measured proportions, original flat material colours. */
export const fitnessPerson: CharacterDefinition = {
  slug: 'fitness-person', height: 1.8, facing: 0, hiddenParts: [], materials: {}, handMode: 'fingers',
  movement: woody.movement,
  evidence: ['28-fitness-person/facts.json', 'https://opengameart.org/content/lowpoly-fitness-characters'],
};
