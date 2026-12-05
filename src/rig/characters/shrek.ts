import type { CharacterDefinition } from './index';
import { woody } from './woody';
/** Pack 02 target and measured source proportions. Palm-only per June audit.
 * Same validated limits/contact as Woody, 1.5x response time for the heavy build.
 */
export const shrek: CharacterDefinition = {
  slug: 'shrek', height: 1.9, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  movement: {
    limits: { ...woody.movement.limits }, hinge: { ...woody.movement.hinge },
    smoothing: { body: 8, hands: 5.6, feet: 6.67 }, footPlant: { ...woody.movement.footPlant },
  },
  evidence: ['02-shrek/facts.json', 'https://www.dreamworks.com/movies/shrek',
    'https://www.dreamworks.com/storage/movies/shrek/shrek-hero-image.jpg'],
};
