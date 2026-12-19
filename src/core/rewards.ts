import { MAX_WOOL, type Save } from './storage';

export { MAX_WOOL };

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

export const clearedCount = (save: Save) => Object.keys(save.done).length;

/** 毛の長さ (0〜8)。同じ場面をもう一度遊んでも育ち、毛刈りをすると 0 にもどる */
export const woolLevel = (save: Save) => save.wool;
export const canShear = (save: Save) => save.wool >= MAX_WOOL;

const grow = (save: Save) => void (save.wool = Math.min(MAX_WOOL, save.wool + 1));

export const ownedWears = (save: Save) => WEARS.slice(0, Math.floor(clearedCount(save) / SCENES_PER_WEAR));

/** 場面を終えた記録をつけ、新しくもらえたものを返す */
export function finishScene(save: Save, id: string): Wear | null {
  const before = ownedWears(save).length;
  save.done[id] = (save.done[id] ?? 0) + 1;
  grow(save);
  const after = ownedWears(save);
  return after.length > before ? after[after.length - 1] : null;
}

/** 「きょうのモコ」を終えた記録をつける。ごほうびは 1 日 1 回で、2 回目からは false を返す */
export function finishDaily(save: Save, day: string): boolean {
  if (save.days.includes(day)) return false;
  save.days.push(day);
  grow(save);
  return true;
}

/** 毛刈り。のびきった毛が、毛糸 1 つになる */
export function shear(save: Save): boolean {
  if (!canShear(save)) return false;
  save.wool = 0;
  save.yarn++;
  return true;
}

export interface Item {
  id: string;
  en: string;
  ja: string;
  art: string;
  /** 部屋の中の場所 (左から・下からの %) と大きさ (部屋の幅に対する %) */
  x: number;
  y: number;
  size: number;
}

/** 毛糸 1 つと交換できる、部屋のもの */
export const ITEMS: Item[] = [
  { id: 'teddy', en: 'teddy bear', ja: 'くまのぬいぐるみ', art: '🧸', x: 66, y: 6, size: 11 },
  { id: 'plant', en: 'plant', ja: 'うえき', art: '🪴', x: 88, y: 20, size: 13 },
  { id: 'picture', en: 'picture', ja: '絵(え)', art: '🖼️', x: 33, y: 70, size: 11 },
  { id: 'sofa', en: 'sofa', ja: 'ソファー', art: '🛋️', x: 15, y: 20, size: 21 },
  { id: 'clock', en: 'clock', ja: 'とけい', art: '🕰️', x: 52, y: 76, size: 9 },
  { id: 'books', en: 'books', ja: '本(ほん)', art: '📚', x: 32, y: 5, size: 9 },
  { id: 'window', en: 'window', ja: 'まど', art: '🪟', x: 14, y: 62, size: 17 },
  { id: 'guitar', en: 'guitar', ja: 'ギター', art: '🎸', x: 75, y: 25, size: 13 },
  { id: 'balloon', en: 'balloon', ja: 'ふうせん', art: '🎈', x: 70, y: 66, size: 10 },
  { id: 'radio', en: 'radio', ja: 'ラジオ', art: '📻', x: 88, y: 3, size: 10 },
  { id: 'globe', en: 'globe', ja: 'ちきゅうぎ', art: '🌏', x: 12, y: 4, size: 9 },
  { id: 'star', en: 'star', ja: 'ほしのかざり', art: '🌟', x: 88, y: 64, size: 10 },
];

export function buyItem(save: Save, id: string): boolean {
  if (save.yarn < 1 || save.items.includes(id) || !ITEMS.some((i) => i.id === id)) return false;
  save.yarn--;
  save.items.push(id);
  return true;
}
