const KEY = 'baable:v1';

export interface Save {
  /** 場面ごとの、終わった回数 */
  done: Record<string, number>;
  /** 羊が身につけているもの。null なら何もつけない */
  wear: string | null;
  /** 読み上げの速さ */
  slow: boolean;
}

export const emptySave = (): Save => ({ done: {}, wear: null, slow: false });

/** 保存された文字列を読む。こわれた部分は捨てて、読めるところだけ使う */
export function parseSave(raw: string | null): Save {
  const save = emptySave();
  if (!raw) return save;
  try {
    const data = JSON.parse(raw) as Partial<Record<keyof Save, unknown>> | null;
    if (!data || typeof data !== 'object') return save;
    if (data.done && typeof data.done === 'object') {
      for (const [id, n] of Object.entries(data.done)) {
        if (typeof n === 'number' && Number.isInteger(n) && n > 0) save.done[id] = n;
      }
    }
    if (typeof data.wear === 'string') save.wear = data.wear;
    save.slow = data.slow === true;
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
