import { clearedCount, ownedWears, SCENES_PER_WEAR, WEARS } from '../core/rewards';
import { getSave, updateSave } from '../core/storage';
import { h, ruby } from './dom';
import { makeSheep } from './sheep';

export function renderCloset(app: HTMLElement): void {
  const draw = (focus?: string) => {
    const save = getSave();
    const owned = new Set(ownedWears(save).map((w) => w.id));
    const left = SCENES_PER_WEAR - (clearedCount(save) % SCENES_PER_WEAR);
    const choose = (id: string | null) => {
      updateSave((s) => void (s.wear = id));
      draw(id ?? 'none');
    };
    const item = (id: string | null, name: string, open: boolean) =>
      h(
        'li',
        {},
        h(
          'button',
          { class: 'wear chalk', type: 'button', 'data-id': id ?? 'none', 'aria-pressed': String(save.wear === id), disabled: !open, onclick: () => choose(id) },
          open ? makeSheep('idle', { wool: 2, wear: id }).el : h('span', { class: 'locked', 'aria-hidden': 'true' }, '？'),
          h('span', {}, open ? ruby(name) : 'まだ ないよ'),
        ),
      );
    app.replaceChildren(
      h(
        'main',
        { class: 'page closet' },
        h('nav', { class: 'top' }, h('a', { class: 'btn', href: '#/' }, 'ホーム')),
        h('h1', { tabindex: '-1' }, 'モコのきがえ'),
        h('div', { class: 'closet-sheep' }, makeSheep(focus ? 'happy' : 'idle').el),
        h('p', { class: 'lead' }, owned.size === WEARS.length ? ruby('全部(ぜんぶ)そろったよ！') : ruby(`新(あたら)しい場面(ばめん)をあと${left}つ終(お)えると、次(つぎ)のかざりがもらえるよ。`)),
        h('ul', { class: 'wears' }, item(null, 'なにもつけない', true), ...WEARS.map((w) => item(w.id, w.name, owned.has(w.id)))),
      ),
    );
    if (focus) app.querySelector<HTMLElement>(`[data-id="${focus}"]`)?.focus();
  };
  draw();
}
