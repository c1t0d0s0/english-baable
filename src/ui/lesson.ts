import { readQuestions } from '../core/lesson';
import { canShear, finishScene, woolLevel } from '../core/rewards';
import { getSave, updateSave } from '../core/storage';
import type { Scene } from '../data/types';
import { chime } from './chime';
import { h, ruby } from './dom';
import { renderPlayer } from './player';
import { makeSheep } from './sheep';
import { speak, stopSpeaking } from './speech';

const SECTIONS = ['きく', 'やりとり', 'よむ・かく', 'よりみち'] as const;

/** 1 つの場面を、きく・やりとり・よむ・かく・よりみちの順に遊ぶ */
export function renderLesson(app: HTMLElement, scene: Scene): () => void {
  return renderPlayer(app, {
    course: scene.course,
    title: scene.title,
    back: `#/course/${scene.course}`,
    sections: SECTIONS,
    steps: (kit) => [
      { section: 0, show: () => kit.showWords(scene) },
      ...scene.listen.map((item) => ({ section: 0, show: () => kit.showListen(scene, item) })),
      ...scene.talk.map((t) => ({ section: 1, show: () => kit.showTalk(t) })),
      ...readQuestions(scene).map((q) => ({ section: 2, show: () => kit.showRead(scene, q) })),
      ...scene.trace.map((w) => ({ section: 2, show: () => kit.showTrace(scene, w) })),
      ...scene.build.map((b) => ({ section: 2, show: () => kit.showBuild(b) })),
      { section: 3, show: () => kit.showCulture(scene) },
    ],
    end: () => showEnd(app, scene),
  });
}

function showEnd(app: HTMLElement, scene: Scene): void {
  const before = woolLevel(getSave());
  let gift: ReturnType<typeof finishScene> = null;
  updateSave((save) => {
    gift = finishScene(save, scene.id);
    if (gift) save.wear = gift.id;
  });
  const wear = gift as ReturnType<typeof finishScene>;
  const low = scene.course === 'low';
  const grown = woolLevel(getSave()) > before;
  const big = makeSheep('happy');
  stopSpeaking();
  chime([523, 659, 784, 1047]);
  void speak('Great! Thank you for talking with me!', { onStart: () => big.setTalking(true) }).then(() => big.setTalking(false));
  const heading = h('h1', { tabindex: '-1' }, h('span', { lang: 'en' }, 'Great!'));
  app.replaceChildren(
    h(
      'main',
      { class: `page end ${scene.course}` },
      heading,
      h('div', { class: 'end-sheep' }, big.el),
      h('p', { class: 'end-goal' }, ruby(scene.goal)),
      h('p', { class: 'lead' },
        wear
          ? ruby(`${wear.name}をもらったよ！`)
          : grown
            ? ruby(low ? 'モコの けが ふわふわに そだったよ！' : 'モコの毛(け)がふわふわに育(そだ)ったよ！')
            : ruby(low ? 'モコと たくさん はなせたね！' : 'モコとたくさん話(はな)せたね！')),
      h(
        'div',
        { class: 'row' },
        h('a', { class: 'btn primary', href: `#/course/${scene.course}` }, h('span', {}, low ? 'ほかの ばめんへ' : ruby('ほかの場面(ばめん)へ'))),
        h('button', { class: 'btn', type: 'button', onclick: () => window.dispatchEvent(new HashChangeEvent('hashchange')) }, h('span', {}, low ? 'もういちど' : ruby('もう一度(いちど)'))),
        wear && h('a', { class: 'btn', href: '#/closet' }, 'きがえを みる'),
        canShear(getSave()) && shearLink(low),
      ),
    ),
  );
  window.scrollTo(0, 0);
  heading.focus({ preventScroll: true });
}

/** 毛がのびきったときに出す、毛刈りへの入り口 */
export const shearLink = (low: boolean) =>
  h('a', { class: 'btn', href: '#/room' }, h('span', { class: 'emoji', 'aria-hidden': 'true' }, '✂️'), h('span', {}, low ? 'けがりを する' : ruby('毛刈(けが)りをする')));
