import { dayKey, dayNumber } from '../core/day';
import { getSave } from '../core/storage';
import { h, ruby } from './dom';

const STAMPS = ['🌸', '⭐', '🍀', '🍎', '🎈', '🐾', '🌈', '🍓', '🎵', '🌻', '🍩', '💎', '🐥'];
const WEEK = ['日', '月', '火', '水', '木', '金', '土'];

/** 1 か月分のカレンダー。「きょうのモコ」を終えた日にスタンプがつく */
export function makeCalendar(year: number, month: number): HTMLElement {
  const days = new Set(getSave().days);
  const today = dayKey();
  const blank = new Date(year, month, 1).getDay();
  const count = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({ length: count }, (_, i) => {
    const key = dayKey(new Date(year, month, i + 1));
    const done = days.has(key);
    return h(
      'li',
      { class: key === today ? 'today' : '', 'aria-label': `${i + 1}日${done ? ' スタンプ' : ''}`, 'aria-current': key === today ? 'date' : false },
      h('span', { 'aria-hidden': 'true' }, String(i + 1)),
      done && h('span', { class: 'stamp', 'aria-hidden': 'true' }, STAMPS[dayNumber(key) % STAMPS.length]),
    );
  });
  if (cells[0]) cells[0].style.gridColumnStart = String(blank + 1);
  return h(
    'div',
    { class: 'calendar' },
    h('div', { class: 'calendar-week', 'aria-hidden': 'true' }, ...WEEK.map((w) => h('span', {}, w))),
    h('ol', { class: 'calendar-days' }, ...cells),
  );
}

export function renderCalendar(app: HTMLElement): void {
  const now = new Date();
  let shown = new Date(now.getFullYear(), now.getMonth(), 1);
  const title = h('h2', { class: 'calendar-title', 'aria-live': 'polite' });
  const box = h('div');
  const next = h('button', { class: 'btn', type: 'button', 'aria-label': 'つぎの月', onclick: () => move(1) }, '▶');
  const draw = () => {
    title.textContent = `${shown.getFullYear()}ねん ${shown.getMonth() + 1}がつ`;
    box.replaceChildren(makeCalendar(shown.getFullYear(), shown.getMonth()));
    next.disabled = shown.getFullYear() === now.getFullYear() && shown.getMonth() === now.getMonth();
  };
  function move(n: number): void {
    shown = new Date(shown.getFullYear(), shown.getMonth() + n, 1);
    draw();
  }
  draw();
  app.replaceChildren(
    h(
      'main',
      { class: 'page closet' },
      h('nav', { class: 'top' }, h('a', { class: 'btn', href: '#/' }, 'ホーム')),
      h('h1', { tabindex: '-1' }, 'スタンプカレンダー'),
      h('p', { class: 'lead' }, ruby(`モコと遊(あそ)んだ日(ひ)は、ぜんぶで${getSave().days.length}日(にち)！`)),
      h('div', { class: 'calendar-head' }, h('button', { class: 'btn', type: 'button', 'aria-label': 'まえの月', onclick: () => move(-1) }, '◀'), title, next),
      box,
    ),
  );
}
