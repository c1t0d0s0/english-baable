import { woolLevel } from '../core/rewards';
import { getSave } from '../core/storage';
import type { Mood } from '../data/types';
import { svg } from './dom';

const LINE = '#1c2a4a';
const WOOL = '#f6f2e6';
const WOOL_SHADE = '#cfcbb9';
const SKIN = '#eec9a4';
const SKIN_DARK = '#c99a72';

/** 体につけるもの (頭より後ろ) */
const BODY_WEAR: Record<string, string> = {
  scarf:
    `<path fill="#e2483d" d="M66 116Q100 138 134 116L136 129Q100 152 64 129Z"/>` +
    `<path fill="#c93a31" d="M118 131L134 126L140 160L124 163Z"/><path stroke="#ffe08a" stroke-width="3" d="M123 152L138 149"/>`,
};

/** 頭につけるもの */
const HEAD_WEAR: Record<string, string> = {
  ribbon: `<g fill="#f39ab5"><path d="M128 58L108 46Q104 58 108 70Z"/><path d="M128 58L148 46Q152 58 148 70Z"/></g><circle cx="128" cy="58" r="6" fill="#d9668b"/>`,
  straw:
    `<path fill="#f0cf7a" d="M72 50Q74 18 100 18Q126 18 128 50Z"/><path fill="#e2483d" d="M72 42H128V51H72Z"/>` +
    `<ellipse cx="100" cy="52" rx="52" ry="9" fill="#f0cf7a"/><path fill="none" stroke="#c79c3f" stroke-width="1.6" d="M56 53Q100 63 144 53"/>`,
  glasses:
    `<g fill="#ffffff" fill-opacity="0.25" stroke="#3f7fd6" stroke-width="3.5"><circle cx="87" cy="86" r="11"/><circle cx="113" cy="86" r="11"/></g>` +
    `<path stroke="#3f7fd6" stroke-width="3.5" d="M98 85H102M76 84L68 80M124 84L132 80"/>`,
  flower:
    Array.from({ length: 6 }, (_, i) => {
      const a = (i * Math.PI) / 3;
      return `<circle cx="${(72 + 9 * Math.cos(a)).toFixed(1)}" cy="${(58 + 9 * Math.sin(a)).toFixed(1)}" r="6.5" fill="#ffb3a7"/>`;
    }).join('') + `<circle cx="72" cy="58" r="5.5" fill="#ffd23f"/>`,
  hachimaki:
    `<path fill="#ffffff" stroke="#b9c7d6" stroke-width="1.5" d="M72 66Q100 56 128 66L129 75Q100 65 71 75Z"/><circle cx="100" cy="65.5" r="4" fill="#e2483d"/>` +
    `<path fill="#ffffff" stroke="#b9c7d6" stroke-width="1.5" d="M128 68L148 56L151 64L131 73ZM129 71L150 76L146 84L128 75Z"/>`,
  beret: `<path fill="#8a5bb8" d="M66 56Q62 28 102 27Q144 28 137 50Q120 61 66 56Z"/><path stroke="#8a5bb8" stroke-width="4" stroke-linecap="round" d="M102 28L106 19"/>`,
  party:
    `<path fill="#3f7fd6" d="M100 4L124 54Q100 62 76 54Z"/><path stroke="#ffe08a" stroke-width="5" d="M91 24L112 29M83 41L119 45"/><circle cx="100" cy="6" r="7" fill="#f39ab5"/>`,
  crown:
    `<path fill="#ffd23f" stroke="#c79c3f" stroke-width="2" stroke-linejoin="round" d="M74 56L70 24L86 38L100 18L114 38L130 24L126 56Q100 63 74 56Z"/>` +
    `<circle cx="100" cy="47" r="4.5" fill="#e2483d"/><circle cx="84" cy="47" r="3.2" fill="#3f7fd6"/><circle cx="116" cy="47" r="3.2" fill="#3f7fd6"/>`,
};

/** だ円のまわりに、もこもこをならべる */
function fluff(cx: number, cy: number, rx: number, ry: number, n: number, r: number): string {
  let out = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
  for (let i = 0; i < n; i++) {
    const a = (i * Math.PI * 2) / n + 0.2;
    out += `<circle cx="${(cx + rx * Math.cos(a)).toFixed(1)}" cy="${(cy + ry * Math.sin(a)).toFixed(1)}" r="${r}"/>`;
  }
  return out;
}

/** 顔の横の毛。耳のつけ根をおおい、顔の後ろにかくれる */
const CHEEK_WOOL = [
  [75, 62, 11],
  [69, 75, 11.5],
  [68, 89, 11.5],
  [73, 102, 11],
  [82, 112, 10],
]
  .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${200 - x}" cy="${y}" r="${r}"/>`)
  .join('');

const curl = (x: number, y: number) => `<path d="M${x - 7} ${y + 2}Q${x - 6} ${y - 7} ${x + 1} ${y - 5}Q${x + 7} ${y - 2} ${x + 1} ${y + 2}"/>`;

export function sheepMarkup(wool: number, wear: string | null): string {
  const rx = 38 + wool * 2.6;
  const ry = 32 + wool * 1.5;
  const bump = 12 + wool * 0.6;
  const cy = 142 - wool * 0.8;
  const armX = 100 + rx + 2;
  return `<svg viewBox="0 0 200 200" class="sheep-svg" aria-hidden="true">
    <ellipse class="sheep-shadow" cx="100" cy="193" rx="${rx + 12}" ry="5"/>
    <g class="sheep-all">
      <g stroke="${SKIN_DARK}" stroke-width="13" stroke-linecap="round"><path d="M82 170V185M118 170V185"/></g>
      <g class="sheep-arm"><path stroke="${SKIN_DARK}" stroke-width="12" stroke-linecap="round" d="M${armX - 10} 136L${armX + 10} 154"/></g>
      <path stroke="${SKIN_DARK}" stroke-width="12" stroke-linecap="round" d="M${200 - armX + 10} 136L${200 - armX - 10} 154"/>
      <g fill="${WOOL}">${fluff(100, cy, rx, ry, 12, bump)}</g>
      <g fill="none" stroke="${WOOL_SHADE}" stroke-width="3" stroke-linecap="round">${curl(72, 152)}${curl(100, 163)}${curl(129, 151)}</g>
      ${BODY_WEAR[wear ?? ''] ?? ''}
      <g class="sheep-head">
        <g fill="${SKIN}" stroke="${SKIN_DARK}" stroke-width="2"><ellipse cx="52" cy="86" rx="18" ry="8.5" transform="rotate(18 52 86)"/><ellipse cx="148" cy="86" rx="18" ry="8.5" transform="rotate(-18 148 86)"/></g>
        <g fill="${WOOL}">${CHEEK_WOOL}</g>
        <path fill="${SKIN}" d="M70 78C70 58 84 52 100 52C116 52 130 58 130 78C130 102 118 119 100 119C82 119 70 102 70 78Z"/>
        <g fill="${WOOL}">${fluff(100, 56, 24, 7, 9, 9.5)}</g>
        <g fill="#f3a08f" opacity="0.7"><ellipse cx="79" cy="98" rx="6" ry="3.8"/><ellipse cx="121" cy="98" rx="6" ry="3.8"/></g>
        <g class="eyes-open"><ellipse cx="87" cy="86" rx="5.2" ry="6.4" fill="${LINE}"/><ellipse cx="113" cy="86" rx="5.2" ry="6.4" fill="${LINE}"/><circle cx="89" cy="83.5" r="2" fill="#fff"/><circle cx="115" cy="83.5" r="2" fill="#fff"/></g>
        <g class="eyes-happy" fill="none" stroke="${LINE}" stroke-width="3.2" stroke-linecap="round"><path d="M81 88Q87 79 93 88M107 88Q113 79 119 88"/></g>
        <path fill="none" stroke="${LINE}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M95 98L100 102L105 98M100 102V105"/>
        <path class="mouth-shut" fill="none" stroke="${LINE}" stroke-width="2.4" stroke-linecap="round" d="M92 106Q96 110 100 105Q104 110 108 106"/>
        <path class="mouth-open" fill="#8a3b3b" stroke="${LINE}" stroke-width="2" d="M92 105Q100 108 108 105Q106 116 100 116Q94 116 92 105Z"/>
        ${HEAD_WEAR[wear ?? ''] ?? ''}
      </g>
    </g></svg>`;
}

export interface Sheep {
  el: HTMLElement;
  setMood(mood: Mood): void;
  setTalking(on: boolean): void;
}

/** 羊のモコ。指定がなければ、今の毛の長さと飾りでかく */
export function makeSheep(mood: Mood = 'idle', look: { wool?: number; wear?: string | null } = {}): Sheep {
  const save = getSave();
  const el = document.createElement('div');
  el.className = 'sheep';
  el.dataset.mood = mood;
  el.append(svg(sheepMarkup(look.wool ?? woolLevel(save), look.wear === undefined ? save.wear : look.wear)));
  return {
    el,
    setMood(next) {
      // 同じ身ぶりが続くときも、もう一度動かす
      el.dataset.mood = 'idle';
      void el.offsetWidth;
      el.dataset.mood = next;
    },
    setTalking(on) {
      el.classList.toggle('talking', on);
    },
  };
}
