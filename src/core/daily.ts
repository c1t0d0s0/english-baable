import { GROUPS, type Group } from '../data/groups';
import { COURSES, findScene } from '../data/scenes';
import type { CourseId, ListenItem, Scene, Turn, Word } from '../data/types';
import { addDays, dayNumber, seeded } from './day';
import { findWord, shuffle, type Random } from './lesson';
import type { Plan, Save } from './storage';

/** この日数の間は、同じ問題を出さない */
export const REST_DAYS = 7;
/** まちがえた単語を、もう一度出すまでの日数 */
export const REVIEW_DAYS = 3;
export const GAMES = ['pairs', 'find', 'odd'] as const;

export type Task =
  | { type: 'listen'; scene: Scene; item: ListenItem }
  | { type: 'talk'; scene: Scene; turn: Turn }
  | { type: 'trace'; scene: Scene; word: string }
  | { type: 'build'; scene: Scene; item: Scene['build'][number] }
  | { type: 'pairs'; scene: Scene }
  | { type: 'find' }
  | { type: 'odd' };

/** 問題の名前 ('listen/low-hello/0' など) から、中身を取り出す。教材が変わって見つからなければ null */
export function findTask(id: string): Task | null {
  if (id === 'find' || id === 'odd') return { type: id };
  const [type, sceneId, key] = id.split('/');
  const scene = findScene(sceneId);
  if (!scene) return null;
  const n = Number(key);
  if (type === 'pairs') return { type, scene };
  if (type === 'listen' && scene.listen[n]) return { type, scene, item: scene.listen[n] };
  if (type === 'talk' && scene.talk[n]) return { type, scene, turn: scene.talk[n] };
  if (type === 'trace' && scene.trace[n]) return { type, scene, word: scene.trace[n] };
  if (type === 'build' && scene.build[n]) return { type, scene, item: scene.build[n] };
  if (type === 'review') {
    const word = scene.words.find((w) => w.en === key);
    if (word) return { type: 'listen', scene, item: { say: word.en, ja: word.ja, answer: word.en } };
  }
  return null;
}

const scenesOf = (course: CourseId) => COURSES.find((c) => c.id === course)!.scenes;

/** その日の 4 問を決める。きく・やりとり・かく・ゲームを 1 つずつ */
export function makePlan(save: Save, course: CourseId, day: string): Plan {
  const random = seeded(`${day}/${course}`);
  const today = dayNumber(day);
  const recent = new Set(
    save.plans.filter((p) => p.course === course && p.day !== day && Math.abs(today - dayNumber(p.day)) <= REST_DAYS).flatMap((p) => p.ids),
  );
  const scenes = scenesOf(course);
  const used = new Set<string>();

  const pick = (ids: string[]): string => {
    const fresh = ids.filter((id) => !recent.has(id));
    const rest = fresh.length ? fresh : ids;
    // 1 日の中では、なるべくちがう場面から出す
    const other = rest.filter((id) => !used.has(id.split('/')[1]));
    // 終えた場面の問題は 3 倍出やすくする
    const pool = (other.length ? other : rest).flatMap((id) => (save.done[id.split('/')[1]] ? [id, id, id] : [id]));
    const id = pool[Math.floor(random() * pool.length)];
    used.add(id.split('/')[1]);
    return id;
  };
  const all = (type: 'listen' | 'talk' | 'trace' | 'build') => scenes.flatMap((s) => s[type].map((_, n) => `${type}/${s.id}/${n}`));

  const due = Object.entries(save.review)
    .filter(([key, when]) => when <= day && findTask(`review/${key}`) && scenes.some((s) => key.startsWith(`${s.id}/`)))
    .sort((a, b) => (a[1] + a[0] < b[1] + b[0] ? -1 : 1))[0];
  if (due) used.add(due[0].split('/')[0]);

  const listen = due ? `review/${due[0]}` : pick(all('listen'));
  const talk = pick(all('talk'));
  const write = pick([...all('trace'), ...all('build')]);
  const kind = GAMES[today % GAMES.length];
  const game = kind === 'pairs' ? pick(scenes.map((s) => `pairs/${s.id}`)) : kind;
  return { day, course, ids: [listen, talk, write, game] };
}

/** その日の問題。一度決めたら、その日のうちは変えない */
export function planFor(save: Save, course: CourseId, day: string): Plan {
  const old = save.plans.find((p) => p.day === day && p.course === course);
  if (old && old.ids.length === 4 && old.ids.every(findTask)) return old;
  const plan = makePlan(save, course, day);
  const oldest = addDays(day, -REST_DAYS);
  save.plans = [...save.plans.filter((p) => p !== old && p.day >= oldest && p.day <= day), plan];
  return plan;
}

/** 単語の答えを記録する。まちがえた単語は数日後にもう一度出し、そのとき一度で合えば終わり */
export function recordAnswer(save: Save, sceneId: string, word: string, firstTry: boolean, day: string): void {
  const key = `${sceneId}/${word}`;
  if (!firstTry) save.review[key] = addDays(day, REVIEW_DAYS);
  else if (save.review[key] <= day) delete save.review[key];
}

// ---- ゲームの中身 ----

const groupWord = (course: CourseId, en: string): Word => {
  const scene = scenesOf(course).find((s) => s.words.some((w) => w.en === en));
  if (!scene) throw new Error(`${course}: 単語がありません (${en})`);
  return findWord(scene, en);
};

/** 「なかまはずれ」。3 つは同じなかまで、1 つだけちがう */
export function oddQuestions(course: CourseId, random: Random, count = 3): { group: Group; answer: Word; options: Word[] }[] {
  const groups = GROUPS.filter((g) => g.course === course);
  return shuffle(groups, random).slice(0, count).map((group) => {
    const other = shuffle(groups.filter((g) => g !== group), random)[0];
    const answer = groupWord(course, shuffle(other.words, random)[0]);
    const same = shuffle(group.words, random).slice(0, 3).map((en) => groupWord(course, en));
    return { group, answer, options: shuffle([answer, ...same], random) };
  });
}

/** 「モコをさがせ」。6 つの絵のどれかに、モコがかくれている */
export function findQuestions(course: CourseId, random: Random, count = 3): { answer: Word; options: Word[] }[] {
  const words = shuffle(GROUPS.filter((g) => g.course === course && g.hide).flatMap((g) => g.words), random).map((en) => groupWord(course, en));
  return words.slice(0, count).map((answer) => ({
    answer,
    options: shuffle([answer, ...shuffle(words.filter((w) => w !== answer), random).slice(0, 5)], random),
  }));
}

export interface Card {
  word: Word;
  kind: 'sound' | 'picture';
}

/** 「絵あわせ」のカード。声と絵を 1 まいずつ */
export function pairCards(scene: Scene, random: Random): Card[] {
  const words = shuffle(scene.words, random).slice(0, scene.course === 'low' ? 3 : 4);
  return shuffle(words.flatMap((word): Card[] => [{ word, kind: 'sound' }, { word, kind: 'picture' }]), random);
}
