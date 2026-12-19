import { isDay } from './day';

const KEY = 'baable:v1';
/** 毛の長さの最大。ここまで育つと毛刈りができる */
export const MAX_WOOL = 8;

/** 「きょうのモコ」の 1 日分。ids は出す問題 */
export interface Plan {
  day: string;
  course: string;
  ids: string[];
}

export interface Save {
  /** 場面ごとの、終わった回数 */
  done: Record<string, number>;
  /** 羊が身につけているもの。null なら何もつけない */
  wear: string | null;
  /** 読み上げの速さ */
  slow: boolean;
  /** 今の毛の長さ (0〜8) */
  wool: number;
  /** 持っている毛糸 */
  yarn: number;
  /** 部屋にあるもの */
  items: string[];
  /** 「きょうのモコ」を終えた日 */
  days: string[];
  /** 最近の「きょうのモコ」。同じ問題が続かないようにするために使う */
  plans: Plan[];
  /** まちがえた単語 (場面/単語) と、もう一度出す日 */
  review: Record<string, string>;
}

export const emptySave = (): Save => ({ done: {}, wear: null, slow: false, wool: 0, yarn: 0, items: [], days: [], plans: [], review: {} });

const isCount = (n: unknown): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 0;
const isText = (s: unknown): s is string => typeof s === 'string';
const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

/** 保存された文字列を読む。こわれた部分は捨てて、読めるところだけ使う */
export function parseSave(raw: string | null): Save {
  const save = emptySave();
  if (!raw) return save;
  try {
    const data = JSON.parse(raw) as Partial<Record<keyof Save, unknown>> | null;
    if (!data || typeof data !== 'object') return save;
    if (data.done && typeof data.done === 'object') {
      for (const [id, n] of Object.entries(data.done)) if (isCount(n) && n > 0) save.done[id] = n;
    }
    if (isText(data.wear)) save.wear = data.wear;
    save.slow = data.slow === true;
    // 毛の長さを持たない前の記録では、遊んだ回数が毛の長さだった
    const played = Object.values(save.done).reduce((a, b) => a + b, 0);
    save.wool = Math.min(MAX_WOOL, isCount(data.wool) ? data.wool : played);
    if (isCount(data.yarn)) save.yarn = data.yarn;
    save.items = [...new Set(list(data.items).filter(isText))];
    save.days = [...new Set(list(data.days).filter(isDay))];
    save.plans = (list(data.plans) as (Partial<Plan> | null)[]).filter(
      (p): p is Plan => isDay(p?.day) && isText(p?.course) && Array.isArray(p?.ids) && p.ids.every(isText),
    );
    if (data.review && typeof data.review === 'object') {
      for (const [word, day] of Object.entries(data.review)) if (isDay(day)) save.review[word] = day;
    }
  } catch {
    /* こわれていたら、はじめから */
  }
  return save;
}

let current: Save | null = null;

export function getSave(): Save {
  if (!current) {
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(KEY);
    } catch {
      /* 保存できない環境でも、開いている間は遊べる */
    }
    current = parseSave(raw);
  }
  return current;
}

export function updateSave(change: (save: Save) => void): void {
  const save = getSave();
  change(save);
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch {
    /* 保存できなくても続ける */
  }
}
