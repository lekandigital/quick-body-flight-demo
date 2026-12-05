// Avatar cards in the right rail: preview glyph, name, capability chip.
// Click selects (writes config); cards reflect config changes from any
// source (button cycle, palette, URL). Capability metadata stays simple —
// a label per avatar, no audit machinery (P6 fills these out).

import { config, setConfig, onConfigChange } from '../config';
import { createSelector } from './selector';
import { type AvatarId, isAvatarAvailable } from '../rig/avatarRegistry';

interface CardDef {
  id: AvatarId;
  label: string;
  glyph: string;
  chip: string;
  chipClass: 'ok' | 'exp' | 'warn';
  /** one-line limitation, instrument language */
  note: string;
}

// Character lab rigs (2026-11-19): every card is a real model on the shared
// standard skeleton. Chips say what the hands can do, honestly.
const CARDS: CardDef[] = [
  { id: 'animated-character', label: 'animated character', glyph: '◆', chip: 'Fingers · full body', chipClass: 'ok',
    note: 'authored colours · source idle · five expressions' },
  { id: 'realistic-man', label: 'realistic man', glyph: '◆', chip: '50 face shapes', chipClass: 'ok',
    note: 'articulated fingers · original texture · idle expressions' },
  { id: 'fitness-person', label: 'fitness person', glyph: '◆', chip: 'Fingers · full body', chipClass: 'ok',
    note: 'articulated fingers · original flat colours' },
  { id: 'by-herb-black', label: 'by-herb-black', glyph: '◆', chip: 'Palm hands', chipClass: 'ok',
    note: '1.2 m helmet kid · original colours · measured rig' },
  { id: 'theo', label: 'theo the teddy', glyph: '◆', chip: 'Palm hands', chipClass: 'ok',
    note: '1 m blue teddy · short limbs · rigid sneakers' },
  { id: 'big-buck-bunny', label: 'big buck bunny', glyph: '◆', chip: 'Creature', chipClass: 'ok',
    note: 'short legs · wide torso · spring ears' },
  { id: 'chimp', label: 'chimp', glyph: '◆', chip: 'Creature', chipClass: 'ok',
    note: 'long arms · palm hands · retained tail' },
  { id: 'monkey', label: 'monkey', glyph: '◆', chip: 'Creature', chipClass: 'ok',
    note: 'long arms · palm hands · spring tail' },
  { id: 'lemur', label: 'lemur', glyph: '◆', chip: 'Creature', chipClass: 'ok',
    note: 'upright primate · ringed spring tail · native idle' },
  { id: 'chicken', label: 'chicken in sneakers', glyph: '◆', chip: 'Creature', chipClass: 'ok',
    note: 'feather wings follow the arms · native idle' },
];

let listenerInstalled = false;

export function createAvatarCards(): void {
  const host = document.getElementById('avatar-cards');
  const count = document.getElementById('avatar-count');
  const stageAvatar = document.getElementById('stage-avatar');
  if (!host) return;

  const defs = CARDS.filter((c) => isAvatarAvailable(c.id));
  if (count) count.textContent = String(defs.length).padStart(2, '0');

  const els = new Map<AvatarId, HTMLButtonElement>();
  for (const def of defs) {
    const card = document.createElement('button');
    card.className = 'card';
    card.dataset.avatar = def.id;
    card.dataset.glass = 'none'; // the list's sliding selector is the glass (ui/selector.ts)

    const preview = document.createElement('div');
    preview.className = 'preview';
    preview.textContent = def.glyph;

    const nm = document.createElement('div');
    nm.className = 'nm';
    nm.textContent = def.label;

    const chip = document.createElement('span');
    chip.className = `chip ${def.chipClass}`;
    chip.textContent = def.chip;

    const note = document.createElement('div');
    note.className = 'card-note';
    note.textContent = def.note;

    card.append(preview, nm, chip, note);
    card.onclick = () => setConfig('avatar', def.id);
    host.append(card);
    els.set(def.id, card);
  }
  createSelector(host, '.card');

  function sync(): void {
    for (const [id, el] of els) el.classList.toggle('on', id === config.avatar);
    if (stageAvatar) stageAvatar.textContent = config.avatar.toUpperCase();
  }
  if (!listenerInstalled) {
    listenerInstalled = true;
    onConfigChange((key) => {
      if (key === 'avatar') {
        // cards may have been rebuilt since; resolve nodes fresh
        document.querySelectorAll<HTMLElement>('#avatar-cards .card[data-avatar]').forEach((el) => {
          el.classList.toggle('on', el.dataset.avatar === config.avatar);
        });
        const sa = document.getElementById('stage-avatar');
        if (sa && sa.isConnected) sa.textContent = config.avatar.toUpperCase();
      }
    });
  }
  sync();
}
