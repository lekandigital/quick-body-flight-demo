import type { CharacterDefinition } from './index';
import { woody } from './woody';
/** Source SHJnt rig normalized offline; all cape/braid/face extras retained. */
export const elsa: CharacterDefinition = {
  slug: 'elsa', height: 1.7, facing: 0, hiddenParts: [], materials: {}, handMode: 'palm',
  garmentFollowers: [
    { bone: 'skirt_01_l', driver: 'thigh_l', amount: .6 }, { bone: 'skirt_01_r', driver: 'thigh_r', amount: .6 },
    { bone: 'skirt_02_l', driver: 'calf_l', amount: .2 }, { bone: 'skirt_02_r', driver: 'calf_r', amount: .2 },
  ],
  limitations: ['Not well developed: high knees, deep crouches and seated poses can pass through the gown.'],
  idleClip: 'source/level_idle_01',
  secondaryMotion: { bones: ["skirt_01_l", "skirt_02_l", "skirt_01_r", "skirt_02_r", "l_Cape_01_01SHJnt_015", "l_Cape_01_02SHJnt_016", "l_Cape_01_03SHJnt_017", "l_Cape_01_04SHJnt_018", "r_Cape_01_01SHJnt_019", "r_Cape_01_02SHJnt_020", "r_Cape_01_03SHJnt_021", "r_Cape_01_04SHJnt_022", "Braid_01_01SHJnt_045", "Braid_01_02SHJnt_046", "Braid_01_03SHJnt_047"], stiffness: 32, damping: 9, response: 7, maxDegrees: 8 },
  movement: woody.movement,
  evidence: ['03-elsa/facts.json', 'https://frozen.disney.com/'],
};
