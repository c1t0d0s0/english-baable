import { makePlan } from '../core/daily';
import { addDays, dayKey, isDay } from '../core/day';
import { MAX_WOOL, WEARS } from '../core/rewards';
import { getSave } from '../core/storage';
import { greetingsFor } from '../data/greetings';
import { COURSES } from '../data/scenes';
import type { Mood } from '../data/types';
import { h, noRuby } from './dom';
import { makeSheep } from './sheep';

const MOODS: [Mood, string][] = [
  ['idle', 'ふつう'],
  ['wave', '手をふる'],
  ['nod', 'うなずく'],
  ['tilt', '首をかしげる'],
  ['happy', 'よろこぶ'],
];

/** 選んだ日の「きょうのモコ」の内容と、モコのひとことを見る */
function dailyPreview(): HTMLElement {
  let day = dayKey();
  const input = h('input', { class: 'btn', type: 'date', 'aria-label': '日付', value: day });
  const list = h('ul');
  const draw = () => {
    input.value = day;
    const chats = greetingsFor(new Date(`${day}T09:00`)).slice(0, 3).map((c) => c[0]);
    list.replaceChildren(
      ...COURSES.map((c) =>
        h('li', {}, h('a', { href: `#/daily/${c.id}/${day}` }, `${noRuby(c.grades)}を遊ぶ`), ` ${makePlan(getSave(), c.id, day).ids.join('、')}`)),
      h('li', {}, `朝のひとこと: ${chats.join(' / ')}`),
    );
  };
  const move = (n: number) => () => {
    day = addDays(day, n);
    draw();
  };
  input.addEventListener('change', () => {
    if (isDay(input.value)) day = input.value;
    draw();
  });
  draw();
  return h(
    'section',
    {},
    h('h2', {}, 'きょうのモコ'),
    h('p', { class: 'hint' }, '今の記録をもとに、選んだ日の内容を出します。先の日の内容は、それまでの遊び方で変わります。'),
    h('div', { class: 'row', style: 'margin: 1rem 0' }, h('button', { class: 'btn', type: 'button', onclick: move(-1) }, '前の日'), input, h('button', { class: 'btn', type: 'button', onclick: move(1) }, '次の日')),
    list,
  );
}

/** 確認用。日がわりの内容と、毛の長さごとのモコを一覧で見る。保存データは書きかえない */
export function renderDebug(app: HTMLElement): void {
  let mood: Mood = 'idle';
  let wear: string | null = null;
  const list = h('ul', { class: 'wears' });

  const draw = () =>
    list.replaceChildren(
      ...Array.from({ length: MAX_WOOL + 1 }, (_, wool) => {
        const sheep = makeSheep(mood, { wool, wear }).el;
        sheep.style.width = '100%';
        return h('li', {}, sheep, h('p', { style: 'text-align: center' }, `毛の長さ ${wool}${wool === MAX_WOOL ? ' (最大)' : ''}`));
      }),
    );

  /** 1 つだけ選べるボタンのならび */
  function choices<T>(label: string, items: [T, string][], now: T, pick: (value: T) => void): HTMLElement {
    const buttons = items.map(([value, name]) => {
      const button = h('button', { class: 'btn small', type: 'button', 'aria-pressed': String(value === now) }, name);
      button.addEventListener('click', () => {
        for (const b of buttons) b.setAttribute('aria-pressed', String(b === button));
        pick(value);
        draw();
      });
      return button;
    });
    return h('div', { class: 'row', role: 'group', 'aria-label': label, style: 'margin-bottom: 1.25rem' }, ...buttons);
  }

  draw();
  app.replaceChildren(
    h(
      'main',
      { class: 'page closet' },
      h('nav', { class: 'top' }, h('a', { class: 'btn', href: '#/' }, 'ホーム')),
      h('h1', { tabindex: '-1' }, 'デバッグ'),
      dailyPreview(),
      h('h2', { style: 'margin: 2rem 0 1rem' }, 'モコの毛'),
      choices('表情', MOODS, mood, (value) => (mood = value)),
      choices<string | null>('かざり', [[null, 'かざりなし'], ...WEARS.map((w): [string, string] => [w.id, w.name])], wear, (value) => (wear = value)),
      list,
    ),
  );
}
