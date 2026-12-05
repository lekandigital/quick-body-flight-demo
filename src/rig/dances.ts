// Captured dance takes (Motion Relay, 2026-12-03). Each take is a dancer's
// move from a Wikimedia Commons clip, retargeted onto a character-lab rig by
// an articulated bone solve: wings follow the arms on the chicken, ears and
// tails get bounded secondary motion, a two-link ankle solve and a skin floor
// guard keep feet on the ground. Baked as GLB (the character's mesh + one
// action) on the same skeleton the avatar uses.
//
// Hidden feature: ?dance=<move>&avatar=<character> plays a take on the stage
// in place of the tracked avatar. Not linked anywhere in the UI.
// Credits: Settings → Credits → Dance takes.

import * as THREE from 'three';
import { asset } from '../base';
import { getAvatarDef, type AvatarId } from './avatarRegistry';
import { loadRiggedAvatar } from './rigged';
import type { Avatar } from './types';

export const DANCE_MOVES = {
  kick: 'Grand battement',
  spin: 'Ballet turn',
  leap: 'Saut de chat',
  step: 'Breakdance two-step',
  moon: 'Moonwalk',
  pop: 'Popping',
} as const;
export type DanceMove = keyof typeof DANCE_MOVES;

/** Characters with baked takes (the public Motion Relay cast). */
const DANCERS: ReadonlySet<AvatarId> = new Set<AvatarId>(['big-buck-bunny', 'chicken', 'lemur', 'theo']);

export function isDanceMove(value: string): value is DanceMove {
  return Object.prototype.hasOwnProperty.call(DANCE_MOVES, value);
}

export function hasDances(id: AvatarId): boolean {
  return DANCERS.has(id);
}

export function danceUrl(id: AvatarId, move: DanceMove): string {
  return asset(`/avatars/characters/${id}/dances/${move}.glb`);
}

export interface DancePlayer {
  avatar: Avatar;
  move: DanceMove;
  tick(dt: number): void;
  dispose(): void;
}

/** Load a take with the character's own definition (same grounding, scale
 *  and materials as the avatar) and loop its baked action. */
export async function loadDance(id: AvatarId, move: DanceMove): Promise<DancePlayer> {
  if (!hasDances(id)) throw new Error(`No dance takes for ${id}`);
  const avatar = await loadRiggedAvatar(danceUrl(id, move), getAvatarDef(id).rigged);
  const clip = avatar.clips?.[0];
  if (!clip) {
    avatar.dispose();
    throw new Error(`Dance take ${id}/${move} has no action`);
  }
  const mixer = new THREE.AnimationMixer(avatar.object);
  mixer.clipAction(clip).play();
  return {
    avatar,
    move,
    tick: (dt) => mixer.update(dt),
    dispose: () => {
      mixer.stopAllAction();
      avatar.dispose();
    },
  };
}
