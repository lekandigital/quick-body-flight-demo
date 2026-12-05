// Settings → Credits: every attribution in one place. The stage's small
// credit label opens it; the background on screen is listed first.

import { LIBRARY, backgroundById } from '../stage/backgrounds';
import { createSelector } from './selector';

interface Line { what: string; who: string; whoUrl?: string; terms: string; termsUrl?: string; link?: string }
interface Group { title: string; note?: string; lines: Line[] }

const CC_BY = 'https://creativecommons.org/licenses/by/4.0/';
const CC0 = 'https://creativecommons.org/publicdomain/zero/1.0/';
const CC_BY_3 = 'https://creativecommons.org/licenses/by/3.0/';
const CC_BY_SA_3 = 'https://creativecommons.org/licenses/by-sa/3.0/';
const CC_BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0/';
const OFL = 'https://openfontlicense.org';

const GROUPS = (): Group[] => [
  {
    title: '3D backgrounds',
    note: 'Sketchfab models, shown in Sketchfab’s viewer (sketchfab.com), each under its own licence.',
    lines: LIBRARY.map((b) => {
      const c = b.credits[0];
      const terms = c.license ?? 'CC BY 4.0';
      return { what: c.title, link: c.source, who: c.author, whoUrl: c.authorUrl, terms, termsUrl: c.licenseUrl ?? (terms === 'CC BY 4.0' ? CC_BY : undefined) };
    }),
  },
  {
    title: 'Characters',
    note: 'Re-rigged onto one shared skeleton for BodyArcade. Adaptations of share-alike models are offered under the same licence.',
    lines: [
      { what: 'Animated Character', link: 'https://opengameart.org/content/animated-character-0', who: 'Zsky', whoUrl: 'https://www.patreon.com/Zsky', terms: 'CC BY 4.0', termsUrl: CC_BY },
      { what: 'Rigged T-Pose Human Male w/ 50 Face Blendshapes', link: 'https://sketchfab.com/3d-models/rigged-t-pose-human-male-w-50-face-blendshapes-cc7e4596bcd145208a6992c757854c07', who: 'Mike Alger', terms: 'CC BY 4.0', termsUrl: CC_BY },
      { what: 'LowPoly Fitness Characters', link: 'https://opengameart.org/content/lowpoly-fitness-characters', who: 'iPoly3D', terms: 'CC0', termsUrl: CC0 },
      { what: 'By-herb-black', link: 'https://opengameart.org/content/by-herb-black', who: 'doudoulolita', terms: 'CC BY-SA 3.0 / GPL', termsUrl: CC_BY_SA_3 },
      { what: 'Theo the Teddy', link: 'https://opengameart.org/content/theo-the-teddy', who: 'Benjamin Pickhardt (hc), hackcraft.de', terms: 'CC BY-SA 3.0', termsUrl: CC_BY_SA_3 },
      { what: 'Low Spec Buck (Big Buck Bunny)', link: 'https://opengameart.org/content/low-spec-buck-frankie', who: 'pistachio; Big Buck Bunny © Blender Foundation', whoUrl: 'https://peach.blender.org', terms: 'CC BY 3.0', termsUrl: CC_BY_3 },
      { what: 'Monkeys (chimp)', link: 'https://opengameart.org/content/monkeys', who: 'doudoulolita', terms: 'CC BY-SA 3.0', termsUrl: CC_BY_SA_3 },
      { what: 'Monkey 3D model', link: 'https://opengameart.org/content/monkey-3d-model-rigged-fbx', who: 'tomk', terms: 'CC0', termsUrl: CC0 },
      { what: 'Lemur', link: 'https://opengameart.org/content/lemur', who: 'NewDLC', terms: 'CC0', termsUrl: CC0 },
      { what: 'Poule – 3D Chicken Character', link: 'https://opengameart.org/content/poule-3d-chicken-character', who: 'Gundy', terms: 'CC BY-SA 4.0', termsUrl: CC_BY_SA_4 },
      { what: 'Universal Animation Library 1 and 2 (skeleton, idles)', link: 'https://opengameart.org/content/universal-animation-library-2', who: 'Quaternius', whoUrl: 'https://quaternius.com', terms: 'CC0', termsUrl: CC0 },
      { what: 'Hand puppets', who: 'BodyArcade', terms: 'built in code' },
    ],
  },
  {
    title: 'Dance takes',
    note: 'Motion captured from these clips and retargeted onto Buck, the chicken, the lemur and Theo.',
    lines: [
      { what: 'Grands battements et pirouettes; Saut de chat', link: 'https://commons.wikimedia.org/wiki/File:Grands_battements_et_pirouettes.ogv', who: 'Fanny Schertzer', terms: 'CC BY-SA 3.0', termsUrl: CC_BY_SA_3 },
      { what: 'Demonstration of a 2-step', link: 'https://commons.wikimedia.org/wiki/File:Demonstration_of_a_2-step.webm', who: 'VincaniTV', terms: 'CC BY 3.0', termsUrl: CC_BY_3 },
      { what: 'The Best Moonwalk Ever', link: 'https://commons.wikimedia.org/wiki/File:The_Best_Moonwalk_Ever,_The_Best_Michael_Jackson_performance.webm', who: 'RichKaz', terms: 'CC BY 3.0', termsUrl: CC_BY_3 },
      { what: 'Popping dancer', link: 'https://commons.wikimedia.org/wiki/File:Popping_dancer.gif', who: 'Fabrice Tiercelin · Oliver (IMPRO)', terms: 'CC BY 3.0', termsUrl: CC_BY_3 },
    ],
  },
  {
    title: 'Games',
    lines: [
      { what: 'TinySkies / GlobeFly (Flight and Rowing)', link: 'https://github.com/dannylimanseta/tinyskies', who: 'Danny Limanseta', terms: 'used with permission' },
      { what: 'TinySkies music, sound effects and 3D assets', who: 'Suno, ElevenLabs, Tripo3D', terms: 'per the game’s credits' },
      { what: 'Domine, Darumadrop One (game fonts)', who: 'Google Fonts', terms: 'SIL OFL 1.1', termsUrl: OFL },
    ],
  },
  {
    title: 'Tracking and rendering',
    lines: [
      { what: 'MediaPipe Pose and Hand Landmarker', link: 'https://ai.google.dev/edge/mediapipe', who: 'Google', terms: 'Apache-2.0', termsUrl: 'https://www.apache.org/licenses/LICENSE-2.0' },
      { what: 'three.js', link: 'https://threejs.org', who: 'three.js authors', terms: 'MIT' },
      { what: 'three-vrm', link: 'https://github.com/pixiv/three-vrm', who: 'pixiv', terms: 'MIT' },
      { what: 'Liquid glass (web-glass-effect)', who: 'Creatorem', terms: 'MIT' },
      { what: 'Sketchfab Viewer API', link: 'https://sketchfab.com/developers/viewer', who: 'Sketchfab', terms: 'Sketchfab terms' },
      { what: 'fast-png', who: 'image-js', terms: 'MIT' },
    ],
  },
  {
    title: 'Fonts',
    lines: [{ what: 'Inter, Fraunces, JetBrains Mono', who: 'their authors, via Fontsource', terms: 'SIL OFL 1.1', termsUrl: OFL }],
  },
];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const a = (text: string, href?: string) =>
  href ? `<a href="${href}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>` : esc(text);
const line = (l: Line) =>
  `<li><span class="nm">${a(l.what, l.link)}</span><span class="card-note">${a(l.who, l.whoUrl)} · ${a(l.terms, l.termsUrl)}</span></li>`;

/** (Re)draw the credits page in the rail's style; `currentBg` is the
 *  background on screen, shown first as the selected card. */
export function renderCredits(el: HTMLElement, currentBg: string | null): void {
  const bg = currentBg ? backgroundById(currentBg) : undefined;
  const now = bg
    ? `<section class="rail-sec"><div class="rail-hdr"><span>On screen now</span></div><div class="cards credits-now"><div class="card on">` +
      `<div class="preview">${esc(bg.glyph)}</div><div class="nm">${a(bg.credits[0].title, bg.credits[0].source)}</div>` +
      `<div class="card-note">by ${a(bg.credits[0].author, bg.credits[0].authorUrl)} · ${a(bg.credits[0].license ?? 'CC BY 4.0', bg.credits[0].licenseUrl ?? ((bg.credits[0].license ?? 'CC BY 4.0') === 'CC BY 4.0' ? CC_BY : undefined))} · shown in Sketchfab’s viewer</div></div></div></section>`
    : '';
  el.innerHTML =
    now +
    GROUPS()
      .map(
        (g) =>
          `<section class="rail-sec"><div class="rail-hdr"><span>${esc(g.title)}</span><span class="rail-val">${String(g.lines.length).padStart(2, '0')}</span></div>` +
          `${g.note ? `<div class="card-note credit-group-note">${esc(g.note)}</div>` : ''}<ul class="credit-list">${g.lines.map(line).join('')}</ul></section>`,
      )
      .join('');
  const card = el.querySelector<HTMLElement>('.credits-now');
  if (card) createSelector(card, '.card');
}
