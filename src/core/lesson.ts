import type { ListenItem, Scene, Word } from '../data/types';

export type Random = () => number;

export function shuffle<T>(items: readonly T[], random: Random = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const plain = (s: string) => ` ${s.toLowerCase().replace(/[^a-z']+/g, ' ')} `;

/** 文の中に、その単語が出てくるか (複数形の s も見る) */
export function mentions(sentence: string, word: string): boolean {
  const text = plain(sentence);
  const w = plain(word).trim();
  return w !== '' && [w, `${w}s`, `${w}es`].some((form) => text.includes(` ${form} `));
}

function choices(scene: Scene, answer: Word, pool: Word[], count: number, random: Random): Word[] {
  const others = shuffle(pool.filter((w) => w !== answer && w.art !== answer.art), random).slice(0, count - 1);
  if (others.length === 0) throw new Error(`${scene.id}: 選択肢が足りません (${answer.en})`);
  return shuffle([answer, ...others], random);
}

export function findWord(scene: Scene, en: string): Word {
  const word = scene.words.find((w) => w.en === en);
  if (!word) throw new Error(`${scene.id}: 単語がありません (${en})`);
  return word;
}

/** 「きく」の選択肢。正解を 1 つだけ含む */
export function listenChoices(scene: Scene, item: ListenItem, random: Random = Math.random): Word[] {
  const pool = item.others
    ? item.others.map((en) => findWord(scene, en))
    : scene.words.filter((w) => !mentions(item.say, w.en));
  return choices(scene, findWord(scene, item.answer), pool, scene.course === 'low' ? 3 : 4, random);
}

/** 「よむ」の問題。耳で聞いた単語を先に使う */
export function readQuestions(scene: Scene, count = 3, random: Random = Math.random): { answer: Word; options: Word[] }[] {
  const heard = [...new Set(scene.listen.map((l) => l.answer))].map((en) => findWord(scene, en));
  return shuffle(heard, random)
    .slice(0, count)
    .map((answer) => ({ answer, options: choices(scene, answer, scene.words, 3, random) }));
}

/** 文を、ならべる語と文末の記号に分ける */
export function splitSentence(en: string): { tokens: string[]; end: string } {
  const match = en.match(/^(.*?)([.?!]*)$/)!;
  return { tokens: match[1].split(' '), end: match[2] };
}

/** ならべる語をまぜる。はじめから正しい順にはしない */
export function mixTokens(tokens: string[], random: Random = Math.random): string[] {
  const mixed = shuffle(tokens, random);
  if (mixed.join(' ') === tokens.join(' ')) mixed.push(mixed.shift()!);
  return mixed;
}

/** 先頭から何語目まで正しいか */
export function correctPrefix(tokens: string[], placed: string[]): number {
  let n = 0;
  while (n < placed.length && placed[n] === tokens[n]) n++;
  return n;
}
