import { buyItem, canShear, ITEMS, MAX_WOOL, shear, type Item } from '../core/rewards';
import { getSave, updateSave } from '../core/storage';
import { chime } from './chime';
import { h, ruby } from './dom';
import { makeSheep } from './sheep';
import { speak, stopSpeaking } from './speech';

/** モコの部屋。毛刈りをして、毛糸を部屋のものと交換する */
export function renderRoom(app: HTMLElement): () => void {
  const status = h('p', { class: 'lead', role: 'status' });
  const stage = h('div', { class: 'room' });
  const tools = h('div', { class: 'row room-tools' });
  const shelf = h('ul', { class: 'wears' });

  const draw = (happy = false) => {
    const save = getSave();
    const sheep = makeSheep(happy ? 'happy' : 'idle');
    const tell = (item: Item) => void speak(item.en, { onStart: () => sheep.setTalking(true) }).then(() => sheep.setTalking(false));
    stage.replaceChildren(
      ...ITEMS.filter((i) => save.items.includes(i.id)).map((i) => {
        const button = h('button', { class: 'room-item', type: 'button', lang: 'en', 'aria-label': i.en, onclick: () => tell(i) }, i.art);
        button.style.left = `${i.x}%`;
        button.style.bottom = `${i.y}%`;
        button.style.fontSize = `${i.size}cqw`;
        return button;
      }),
      sheep.el,
    );
    tools.replaceChildren(
      h('span', { class: 'yarn' }, h('span', { class: 'emoji', 'aria-hidden': 'true' }, '🧶'), ruby(` 毛糸(けいと) ${save.yarn}こ`)),
      canShear(save)
        ? h('button', { class: 'btn primary', type: 'button', onclick: cut }, h('span', { class: 'emoji', 'aria-hidden': 'true' }, '✂️'), h('span', {}, ruby('毛刈(けが)りをする')))
        : h('span', { class: 'hint' }, ruby(`あと${MAX_WOOL - save.wool}回(かい)遊(あそ)ぶと、毛刈(けが)りができるよ`)),
    );
    shelf.replaceChildren(
      ...ITEMS.map((i) => {
        const owned = save.items.includes(i.id);
        return h(
          'li',
          {},
          h(
            'button',
            { class: 'wear chalk', type: 'button', 'data-id': i.id, disabled: !owned && save.yarn < 1, onclick: () => (owned ? tell(i) : buy(i)) },
            h('span', { class: 'shelf-art', 'aria-hidden': 'true' }, i.art),
            h('span', { class: 'word-en', lang: 'en' }, i.en),
            h('span', {}, ruby(i.ja)),
            h('span', { class: 'count' }, owned ? 'へやに あるよ' : '🧶 1こ'),
          ),
        );
      }),
    );
  };

  function cut(): void {
    updateSave(shear);
    chime([523, 659, 784, 1047]);
    void speak('Thank you! I feel light!');
    status.replaceChildren(ruby('すっきり！ 毛糸(けいと)を1つもらったよ。すきなものと交換(こうかん)しよう！'));
    draw(true);
    shelf.querySelector<HTMLElement>('button:not(:disabled)')?.focus({ preventScroll: true });
  }

  function buy(item: Item): void {
    updateSave((save) => void buyItem(save, item.id));
    chime();
    void speak(`Wow! A ${item.en}!`.replace('A books', 'Books'));
    status.replaceChildren(ruby(`${item.ja}を部屋(へや)においたよ！`));
    draw(true);
    shelf.querySelector<HTMLElement>(`[data-id="${item.id}"]`)?.focus({ preventScroll: true });
  }

  status.replaceChildren(ruby('毛(け)がのびきったら毛刈(けが)りをして、毛糸(けいと)を部屋(へや)のものと交換(こうかん)しよう。'));
  draw();
  app.replaceChildren(
    h(
      'main',
      { class: 'page closet' },
      h('nav', { class: 'top' }, h('a', { class: 'btn', href: '#/' }, 'ホーム')),
      h('h1', { tabindex: '-1' }, 'モコのへや'),
      stage,
      status,
      tools,
      shelf,
    ),
  );
  return stopSpeaking;
}
