import { MAX_WOOL, WEARS } from '../core/rewards';
import type { Mood } from '../data/types';
import { h } from './dom';
import { makeSheep } from './sheep';

const MOODS: [Mood, string][] = [
  ['idle', 'ふつう'],
  ['wave', '手をふる'],
  ['nod', 'うなずく'],
  ['tilt', '首をかしげる'],
  ['happy', 'よろこぶ'],
];

/** 確認用。毛の長さごとのモコを一覧で見る。保存データは書きかえない */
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
      h('h1', { tabindex: '-1' }, 'デバッグ: モコの毛'),
      choices('表情', MOODS, mood, (value) => (mood = value)),
      choices<string | null>('かざり', [[null, 'かざりなし'], ...WEARS.map((w): [string, string] => [w.id, w.name])], wear, (value) => (wear = value)),
      list,
    ),
  );
}
