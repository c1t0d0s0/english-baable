import type { ListenItem, Mood, Reply, Turn, Word } from './types';

// 教材を短く書くための関数

/** 1 行に「英語|日本語|絵」を書く */
export function words(text: string): Word[] {
  return text
    .trim()
    .split('\n')
    .map((line) => {
      const [en, ja, art] = line.split('|').map((s) => s.trim());
      return { en, ja, art };
    });
}

export const hear = (say: string, ja: string, answer: string, more: Pick<ListenItem, 'q' | 'others'> = {}): ListenItem => ({
  say,
  ja,
  answer,
  ...more,
});

/** 話が通じる返事 */
export const ok = (en: string, ja: string, art: string, reactEn: string, reactJa: string): Reply => ({
  en,
  ja,
  art,
  react: { en: reactEn, ja: reactJa },
});

/** 話がかみ合わない返事 */
export const off = (en: string, ja: string, art: string): Reply => ({ en, ja, art });

export const turn = (mood: Mood, say: string, ja: string, ...replies: Reply[]): Turn => ({ mood, say, ja, replies });
