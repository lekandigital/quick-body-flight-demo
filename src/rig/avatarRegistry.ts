// Avatar registry: maps avatar IDs to their definitions and provides helpers
// for cycling, loading, and validation. Keeps main.ts free of per-avatar
// conditionals — add a new avatar by appending one entry here.

import { loadVrmAvatar } from './vrm';
import { loadRiggedAvatar, type RiggedOptions } from './rigged';
import { createRobot } from './robot';
import type { Avatar } from './types';
import { asset } from '../base';
// Character lab (2026-11-19): real models re-rigged onto the shared UAL2
// standard skeleton, each with its measured movement profile. All twenty lab
// characters ship. The film/game characters (Woody … T-Rex) are published at
// the site owner's direction, with permission (2026-12-05); each model's
// licence note sits beside it in public/avatars/characters/<id>/.
import { animatedCharacter } from './characters/animated-character';
import { realisticMan } from './characters/realistic-man';
import { fitnessPerson } from './characters/fitness-person';
import { byHerbBlack } from './characters/by-herb-black';
import { theo } from './characters/theo';
import { bigBuckBunny } from './characters/big-buck-bunny';
import { chimp } from './characters/chimp';
import { monkey } from './characters/monkey';
import { lemur } from './characters/lemur';
import { chicken } from './characters/chicken';
import { woody } from './characters/woody';
import { shrek } from './characters/shrek';
import { elsa } from './characters/elsa';
import { yoda } from './characters/yoda';
import { leon } from './characters/leon';
import { jackSparrow } from './characters/jack-sparrow';
import { crashBandicoot } from './characters/crash-bandicoot';
import { mikeWazowski } from './characters/mike-wazowski';
import { kingKong } from './characters/king-kong';
import { tRex } from './characters/t-rex';

/** Supported avatar identifiers. 'robot' is the internal boot placeholder only. */
export type AvatarId =
  | 'animated-character' | 'realistic-man' | 'fitness-person' | 'by-herb-black' | 'theo'
  | 'big-buck-bunny' | 'chimp' | 'monkey' | 'lemur' | 'chicken'
  | 'woody' | 'shrek' | 'elsa' | 'yoda' | 'leon' | 'jack-sparrow' | 'crash-bandicoot'
  | 'mike-wazowski' | 'king-kong' | 't-rex' | 'robot';

/** The character shown first (and the fallback for stale saved/URL ids). */
export const DEFAULT_AVATAR: AvatarId = 'woody';

interface AvatarDef {
  id: AvatarId;
  label: string;
  type: 'procedural' | 'vrm' | 'rigged';
  /** options for original rigged GLB/FBX models */
  rigged?: RiggedOptions;
  /** VRM/GLB URL served from public/. */
  url?: string;
  /** Local-only asset (not in the repo/deploy): hidden from cycling when
   *  its file is absent. */
  optional?: boolean;
  /** Never listed, cycled or accepted from a URL/saved setting. */
  internal?: boolean;
}

const character = (id: AvatarId, label: string, def: RiggedOptions['character']): AvatarDef =>
  ({ id, label, type: 'rigged', url: asset(`/avatars/characters/${id}/${id}.lab.glb`), rigged: { character: def } });

const REGISTRY: readonly AvatarDef[] = [
  character('animated-character', 'animated character', animatedCharacter),
  character('realistic-man', 'realistic man', realisticMan),
  character('fitness-person', 'fitness person', fitnessPerson),
  character('by-herb-black', 'by-herb-black', byHerbBlack),
  character('theo', 'theo the teddy', theo),
  character('big-buck-bunny', 'big buck bunny', bigBuckBunny),
  character('chimp', 'chimp', chimp),
  character('monkey', 'monkey', monkey),
  character('lemur', 'lemur', lemur),
  character('chicken', 'chicken in sneakers', chicken),
  character('woody', 'woody', woody),
  character('shrek', 'shrek', shrek),
  character('elsa', 'elsa', elsa),
  character('yoda', 'yoda', yoda),
  character('leon', 'leon', leon),
  character('jack-sparrow', 'jack sparrow', jackSparrow),
  character('crash-bandicoot', 'crash bandicoot', crashBandicoot),
  character('mike-wazowski', 'mike wazowski', mikeWazowski),
  character('king-kong', 'king kong', kingKong),
  character('t-rex', 't-rex', tRex),
  { id: 'robot', label: 'robot', type: 'procedural', internal: true },
];

/** IDs whose optional asset probe failed; excluded from cycling. */
const unavailable = new Set<AvatarId>();

/** Probe optional avatar files once at boot (same-origin HEAD requests,
 *  part of asset loading — before the privacy receipt starts counting).
 *  A missing file silently leaves the cycle instead of erroring at switch
 *  time. */
export async function probeOptionalAvatars(): Promise<void> {
  await Promise.all(
    REGISTRY.filter((d) => d.optional && d.url).map(async (d) => {
      try {
        const res = await fetch(d.url!, { method: 'HEAD' });
        // dev servers answer missing assets with the SPA fallback page
        // (200 text/html) — that is an absent avatar, not a present one
        const html = (res.headers.get('content-type') ?? '').includes('text/html');
        if (!res.ok || html) unavailable.add(d.id);
      } catch {
        unavailable.add(d.id);
      }
    }),
  );
}

export function isAvatarAvailable(id: AvatarId): boolean {
  return !unavailable.has(id);
}

/** Look up a definition by ID. Throws on unknown ID (should be validated
 *  at the boundary). */
export function getAvatarDef(id: AvatarId): AvatarDef {
  const def = REGISTRY.find((d) => d.id === id);
  if (!def) throw new Error(`Unknown avatar id: ${id}`);
  return def;
}

/** Cycle order follows REGISTRY, skipping the internal placeholder and
 *  avatars whose optional file is absent on this machine. */
export function nextAvatarId(id: AvatarId): AvatarId {
  const idx = REGISTRY.findIndex((d) => d.id === id);
  for (let step = 1; step <= REGISTRY.length; step++) {
    const next = REGISTRY[(idx + step) % REGISTRY.length];
    if (!next.internal && isAvatarAvailable(next.id)) return next.id;
  }
  return DEFAULT_AVATAR;
}

/** Type-guard for URL param / localStorage values. */
export function isAvatarId(value: string): value is AvatarId {
  return REGISTRY.some((d) => d.id === value && !d.internal);
}

/** Load an avatar by ID. Robot is synchronous but wrapped in a promise for
 *  a uniform interface. VRM avatars go through loadVrmAvatar(). */
export async function loadAvatarById(id: AvatarId): Promise<Avatar> {
  const def = getAvatarDef(id);
  if (def.type === 'procedural') return createRobot();
  if (def.type === 'rigged') return loadRiggedAvatar(def.url!, def.rigged);
  return loadVrmAvatar(def.url!);
}
