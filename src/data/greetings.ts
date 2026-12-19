import { dayKey, seeded } from '../core/day';
import { shuffle } from '../core/lesson';

/** 英語と日本語 */
export type Greeting = [string, string];

/** 行事。'月-日' の範囲 */
const EVENTS: [string, string, Greeting][] = [
  ['01-01', '01-03', ['Happy New Year!', 'あけましておめでとう！']],
  ['02-14', '02-14', ["Happy Valentine's Day!", 'ハッピーバレンタイン！']],
  ['03-03', '03-03', ["It's the Doll Festival today!", '今日(きょう)はひなまつりだね！']],
  ['05-05', '05-05', ["Happy Children's Day!", 'こどもの日(ひ)、おめでとう！']],
  ['07-07', '07-07', ["Let's make a wish on a star!", '星(ほし)にねがいごとをしよう！']],
  ['10-31', '10-31', ['Happy Halloween!', 'ハッピーハロウィン！']],
  ['12-24', '12-25', ['Merry Christmas!', 'メリークリスマス！']],
  ['12-31', '12-31', ['See you next year!', 'また来年(らいねん)ね！']],
];

/** 朝 (4〜10 時)、昼 (11〜17 時)、夜 */
const TIMES: Record<'morning' | 'day' | 'night', Greeting[]> = {
  morning: [
    ['Good morning!', 'おはよう！'],
    ['Did you sleep well?', 'よくねむれた？'],
    ["Let's have a good day!", 'いい一日(いちにち)にしようね！'],
  ],
  day: [
    ['Good afternoon!', 'こんにちは！'],
    ['I want a snack!', 'おやつが食(た)べたいな！'],
    ['What did you do today?', '今日(きょう)は何(なに)をしたの？'],
  ],
  night: [
    ['Good evening!', 'こんばんは！'],
    ['Look at the moon!', '月(つき)を見(み)て！'],
    ["I'm a little sleepy.", 'ちょっとねむいな。'],
  ],
};

/** 日曜日から */
const WEEK: Greeting[] = [
  ["It's Sunday! Let's play!", '日曜日(にちようび)だ！ 遊(あそ)ぼう！'],
  ["It's Monday. Let's go!", '月曜日(げつようび)だよ。がんばろう！'],
  ["It's Tuesday. How are you?", '火曜日(かようび)だね。元気(げんき)？'],
  ["It's Wednesday today.", '今日(きょう)は水曜日(すいようび)だよ。'],
  ["It's Thursday. Almost the weekend!", '木曜日(もくようび)だ。もうすぐ週末(しゅうまつ)！'],
  ["Yay! It's Friday!", 'やった！ 金曜日(きんようび)だ！'],
  ["It's Saturday! I'm happy!", '土曜日(どようび)だ！ うれしいな！'],
];

const SEASONS: Record<'spring' | 'summer' | 'fall' | 'winter', Greeting[]> = {
  spring: [
    ['I like spring flowers.', '春(はる)の花(はな)がすきだよ。'],
    ['Spring is nice and warm.', '春(はる)はぽかぽかだね。'],
  ],
  summer: [
    ['My wool is hot in summer!', '夏(なつ)は毛(け)があつい！'],
    ['Drink some water, please.', '水(みず)を飲(の)んでね。'],
  ],
  fall: [
    ['Red leaves are beautiful.', '赤(あか)い葉(は)っぱがきれいだね。'],
    ['Fall food is delicious!', '秋(あき)の食(た)べ物(もの)はおいしい！'],
  ],
  winter: [
    ['My wool is warm in winter!', '冬(ふゆ)は毛(け)があたたかいよ！'],
    ['Do you like snow?', '雪(ゆき)はすき？'],
  ],
};

const ANYTIME: Greeting[] = [
  ['Hello!', 'こんにちは！'],
  ["Let's talk!", 'お話(はなし)しよう！'],
  ['Baa!', 'めえ！'],
  ['I like you!', 'きみがすきだよ！'],
  ['How are you today?', '今日(きょう)の気分(きぶん)はどう？'],
  ['Nice to see you!', '会(あ)えてうれしいな！'],
  ["You're my best friend!", 'きみは一番(いちばん)の友(とも)だちだよ！'],
  ['I can jump! Watch me!', 'ジャンプできるよ！ 見(み)てて！'],
  ['I ate a lot of grass.', '草(くさ)をいっぱい食(た)べたよ。'],
  ['Is my wool fluffy?', 'ぼくの毛(け)、ふわふわ？'],
  ["What's your favorite color?", 'すきな色(いろ)は何(なに)？'],
  ['I can count sheep. One!', '羊(ひつじ)を数(かぞ)えられるよ。一(いっ)ぴき！'],
  ['I had a funny dream.', 'おもしろいゆめを見(み)たよ。'],
  ['Take your time.', 'ゆっくりでいいよ。'],
];

export const ALL_GREETINGS: Greeting[] = [...EVENTS.map((e) => e[2]), ...Object.values(TIMES).flat(), ...WEEK, ...Object.values(SEASONS).flat(), ...ANYTIME];

/** その日時に合うひとこと。行事、時間、曜日、季節を先に出し、残りは日ごとにならびを変える */
export function greetingsFor(date: Date): Greeting[] {
  const day = dayKey(date);
  const random = seeded(`greeting/${day}`);
  const md = day.slice(5);
  const hour = date.getHours();
  const month = date.getMonth() + 1;
  const time = hour >= 4 && hour < 11 ? 'morning' : hour >= 11 && hour < 18 ? 'day' : 'night';
  const season = month >= 3 && month <= 5 ? 'spring' : month >= 6 && month <= 8 ? 'summer' : month >= 9 && month <= 11 ? 'fall' : 'winter';
  const now = TIMES[time];
  // 時間のあいさつを先に 1 つ。残りは、まぜて出す
  return [
    ...EVENTS.filter(([from, to]) => md >= from && md <= to).map((e) => e[2]),
    now[0],
    WEEK[date.getDay()],
    ...shuffle([...now.slice(1), ...SEASONS[season], ...ANYTIME], random),
  ];
}
