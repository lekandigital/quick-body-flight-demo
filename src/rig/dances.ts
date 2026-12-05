// Captured dance takes (Motion Relay, 2026-12-03), shipped for a later dance
// feature. Nothing in the app plays them yet.
//
// Each take is a dancer's move from a Wikimedia Commons clip, solved by Motion
// Relay onto the character's own skeleton: the same rig the avatar loads from
// public/avatars/characters/<id>/<id>.lab.glb. The files are animation-only
// GLBs (node hierarchy + one clip, no mesh) in .../<id>/dances/<move>.glb, so a
// take plays on the avatar that is already on stage. Its tracks bind by bone
// name and key translation, rotation and scale on every joint.
//
// Checked when the clips were cut (2026-12-05): each take's joints, parents,
// bind matrices and armature transform match the shipped model (worst bind
// difference 0.29 mm, King Kong).
//
// To play one later:
//   const clip = await loadDanceClip('theo', 'moon');
//   const mixer = new THREE.AnimationMixer(avatar.object);
//   mixer.clipAction(clip).play();      // then mixer.update(dt) every frame
// Pause the live retargeter while a take plays (both write the same bones).
// The clip sets each bone's full pose, replacing rigged.ts's appendage rest
// corrections (the lemur's tail), which is how Motion Relay rendered the takes.
// Credits: Settings → Credits → Dance takes.

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { asset } from '../base';
import type { AvatarId } from './avatarRegistry';

export const DANCE_MOVES = {
  kick: 'Grand battement',
  spin: 'Ballet turn',
  leap: 'Saut de chat',
  step: 'Breakdance two-step',
  moon: 'Moonwalk',
  pop: 'Popping',
} as const;
export type DanceMove = keyof typeof DANCE_MOVES;

const SIX: readonly DanceMove[] = ['kick', 'spin', 'leap', 'step', 'moon', 'pop'];
const FIVE: readonly DanceMove[] = ['kick', 'spin', 'step', 'moon', 'pop']; // no leap take

/** Takes per character. Characters not listed have none. */
export const DANCES: Readonly<Partial<Record<AvatarId, readonly DanceMove[]>>> = {
  'big-buck-bunny': SIX,
  chicken: SIX,
  lemur: SIX,
  theo: SIX,
  shrek: FIVE,
  woody: FIVE,
  yoda: FIVE,
  'king-kong': FIVE,
  'mike-wazowski': FIVE,
};

export function isDanceMove(value: string): value is DanceMove {
  return Object.prototype.hasOwnProperty.call(DANCE_MOVES, value);
}

export function danceMoves(id: AvatarId): readonly DanceMove[] {
  return DANCES[id] ?? [];
}

export function danceClipUrl(id: AvatarId, move: DanceMove): string {
  return asset(`/avatars/characters/${id}/dances/${move}.glb`);
}

/** Load one take as an AnimationClip for the character's avatar. */
export async function loadDanceClip(id: AvatarId, move: DanceMove): Promise<THREE.AnimationClip> {
  if (!danceMoves(id).includes(move)) throw new Error(`No "${move}" take for ${id}`);
  const gltf = await new GLTFLoader().loadAsync(danceClipUrl(id, move));
  const clip = gltf.animations[0];
  if (!clip) throw new Error(`Dance take ${id}/${move} has no clip`);
  clip.name = `${id}/${move}`;
  return clip;
}
