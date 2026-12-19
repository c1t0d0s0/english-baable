import { findTask, makePlan, planFor, type Task } from '../core/daily';
import { dayKey, seeded } from '../core/day';
import { canShear, finishDaily } from '../core/rewards';
import { getSave, updateSave } from '../core/storage';
import type { CourseId } from '../data/types';
import { makeCalendar } from './calendar';
import { chime } from './chime';
import { h, ruby } from './dom';
import { findGame, oddGame, pairsGame } from './games';
import { shearLink } from './lesson';
import { renderPlayer, type Kit } from './player';
import { makeSheep } from './sheep';
import { speak, stopSpeaking } from './speech';

const SECTIONS = ['きく', 'やりとり', 'かく', 'ゲーム'] as const;

/** 「きょうのモコ」。日がわりの 4 問を遊ぶ。previewDay があるときは、その日の内容を見せるだけで記録しない */
export function renderDaily(app: HTMLElement, course: CourseId, previewDay?: string): () => void {
  const day = previewDay ?? dayKey();
  const preview = previewDay !== undefined;
  let ids: string[] = [];
  if (preview) ids = makePlan(getSave(), course, day).ids;
  else updateSave((save) => void (ids = planFor(save, course, day).ids));
  const random = seeded(`game/${day}/${course}`);

  const screens = (kit: Kit, task: Task): (() => void)[] => {
    switch (task.type) {
      case 'listen':
        return [() => kit.showListen(task.scene, task.item)];
      case 'talk':
        return [() => kit.showTalk(task.turn)];
      case 'trace':
        return [() => kit.showTrace(task.scene, task.word)];
      case 'build':
        return [() => kit.showBuild(task.item)];
      case 'pairs':
        return pairsGame(kit, task.scene, random);
      case 'find':
        return findGame(kit, course, random);
      case 'odd':
        return oddGame(kit, course, random);
    }
  };

  return renderPlayer(app, {
    course,
    title: 'きょうのモコ',
    back: preview ? '#/debug' : '#/',
    sections: SECTIONS,
    preview,
    steps: (kit) => ids.flatMap((id, section) => screens(kit, findTask(id)!).map((show) => ({ section, show }))),
    end: () => showEnd(app, course, day, preview),
  });
}

function showEnd(app: HTMLElement, course: CourseId, day: string, preview: boolean): void {
  const low = course === 'low';
  let first = false;
  if (!preview) updateSave((save) => void (first = finishDaily(save, day)));
  const sheep = makeSheep('happy');
  stopSpeaking();
  chime([523, 659, 784, 1047]);
  void speak('Great! See you tomorrow!', { onStart: () => sheep.setTalking(true) }).then(() => sheep.setTalking(false));
  const heading = h('h1', { tabindex: '-1' }, h('span', { lang: 'en' }, 'See you tomorrow!'));
  const [y, m] = day.split('-').map(Number);
  app.replaceChildren(
    h(
      'main',
      { class: `page end daily-end ${course}` },
      heading,
      h('div', { class: 'end-sheep' }, sheep.el),
      h('p', { class: 'end-goal' }, 'また あした あそぼうね！'),
      h('p', { class: 'lead' },
        preview
          ? '確認用の表示です。記録はつけていません。'
          : first
            ? low ? 'スタンプを もらったよ！ モコも うれしそう！' : ruby('スタンプをもらったよ！ モコもうれしそう！')
            : low ? 'きょうの スタンプは もう もらったよ。' : ruby('今日(きょう)のスタンプは、もうもらったよ。')),
      makeCalendar(y, m - 1),
      h(
        'div',
        { class: 'row' },
        h('a', { class: 'btn primary', href: preview ? '#/debug' : '#/' }, preview ? 'デバッグへ' : 'ホームへ'),
        !preview && canShear(getSave()) && shearLink(low),
      ),
    ),
  );
  window.scrollTo(0, 0);
  heading.focus({ preventScroll: true });
}
