import type { Save } from './storage';

export interface Wear {
  id: string;
  name: string;
}

/** 新しい場面を 2 つ終えるごとに 1 つもらえる。ならびは、もらえる順 */
export const WEARS: Wear[] = [
  { id: 'ribbon', name: 'リボン' },
  { id: 'straw', name: 'むぎわらぼうし' },
  { id: 'scarf', name: 'マフラー' },
  { id: 'glasses', name: 'めがね' },
  { id: 'flower', name: 'はなかざり' },
  { id: 'hachimaki', name: 'はちまき' },
  { id: 'beret', name: 'ベレーぼう' },
  { id: 'party', name: 'パーティーぼうし' },
  { id: 'crown', name: 'おうかん' },
];
export const SCENES_PER_WEAR = 2;
export const MAX_WOOL = 8;

export const clearedCount = (save: Save) => Object.keys(save.done).length;

/** 毛の長さ (0〜8)。同じ場面をもう一度遊んでも育つ */
export const woolLevel = (save: Save) =>
  Math.min(MAX_WOOL, Object.values(save.done).reduce((a, b) => a + b, 0));

export const ownedWears = (save: Save) => WEARS.slice(0, Math.floor(clearedCount(save) / SCENES_PER_WEAR));

/** 場面を終えた記録をつけ、新しくもらえたものを返す */
export function finishScene(save: Save, id: string): Wear | null {
  const before = ownedWears(save).length;
  save.done[id] = (save.done[id] ?? 0) + 1;
  const after = ownedWears(save);
  return after.length > before ? after[after.length - 1] : null;
}
