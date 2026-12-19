import { dayKey } from '../core/day';
import { canShear, clearedCount, ownedWears } from '../core/rewards';
import { getSave } from '../core/storage';
import { greetingsFor } from '../data/greetings';
import { COURSES, type Course } from '../data/scenes';
import type { Scene } from '../data/types';
import { art, h, ruby } from './dom';
import { makeSheep } from './sheep';
import { canSpeak, speak, stopSpeaking, voicesReady } from './speech';

/** 英語の声がない端末での案内。声が見つかれば何も出さない */
export function voiceNotice(): HTMLElement {
  const box = h('p', { class: 'notice', role: 'status', hidden: true });
  void voicesReady.then(() => {
    if (canSpeak()) return;
    box.append(ruby('この端末(たんまつ)には英語(えいご)の声(こえ)が見(み)つかりません。文字(もじ)を見(み)ながら遊(あそ)べます。声(こえ)を出(だ)すには、端末(たんまつ)の設定(せってい)で英語(えいご)の読(よ)み上(あ)げ音声(おんせい)を追加(ついか)してください。'));
    box.hidden = false;
  });
  return box;
}

const isDone = (s: Scene) => Boolean(getSave().done[s.id]);

/** 日がわりの遊びの入り口。前に遊んだ学年を目立たせる */
function dailyCard(): HTMLElement {
  const save = getSave();
  const done = save.days.includes(dayKey());
  const last = save.plans.at(-1)?.course;
  return h(
    'section',
    { class: 'daily chalk', 'aria-labelledby': 'daily-title' },
    h('h2', { id: 'daily-title' }, 'きょうのモコ', done && h('span', { class: 'done-mark' }, 'できた')),
    h('p', {}, ruby(done ? '今日(きょう)のスタンプをもらったよ。また明日(あした)ね！' : '今日(きょう)だけの、4つの遊(あそ)び')),
    h('div', { class: 'daily-courses' }, ...COURSES.map((c) => h('a', { class: `btn ${c.id}${!done && c.id === last ? ' picked' : ''}`, href: `#/daily/${c.id}` }, h('span', {}, ruby(c.grades))))),
  );
}

export function renderHome(app: HTMLElement): () => void {
  // 行事や時間、曜日、季節に合わせた、モコのひとこと
  const chats = greetingsFor(new Date());
  const sheep = makeSheep('wave');
  const en = h('p', { class: 'bubble-en', lang: 'en' }, chats[0][0]);
  const ja = h('p', { class: 'bubble-ja' }, ruby(chats[0][1]));
  let n = 0;
  const chat = () => {
    n = (n + 1) % chats.length;
    en.textContent = chats[n][0];
    ja.replaceChildren(ruby(chats[n][1]));
    sheep.setMood(n % 2 ? 'happy' : 'wave');
    void speak(chats[n][0], { onStart: () => sheep.setTalking(true) }).then(() => sheep.setTalking(false));
  };

  const course = (c: Course) =>
    h(
      'li',
      {},
      h(
        'a',
        { class: `course chalk ${c.id}`, href: `#/course/${c.id}` },
        h('span', { class: 'course-grade' }, ruby(c.grades)),
        h('span', { class: 'course-text' }, h('strong', {}, ruby(c.name)), h('span', {}, ruby(c.about))),
        h('span', { class: 'course-scenes', 'aria-label': `${c.scenes.length} のうち ${c.scenes.filter(isDone).length} できた`, role: 'img' },
          ...c.scenes.map((s) => {
            const el = art(s.art);
            el.classList.toggle('todo', !isDone(s));
            return el;
          })),
      ),
    );

  const save = getSave();
  app.replaceChildren(
    h(
      'main',
      { class: 'page home' },
      h(
        'header',
        { class: 'hero' },
        h('div', { class: 'hero-title' }, h('h1', { lang: 'en' }, 'Baable'), h('p', {}, ruby('ひつじのモコと、英語(えいご)で話(はな)そう'))),
        h(
          'div',
          { class: 'stage' },
          h('button', { class: 'sheep-button', type: 'button', 'aria-label': 'モコに話しかける', onclick: chat }, sheep.el),
          h('div', { class: 'bubble', 'aria-live': 'polite' }, en, ja),
        ),
      ),
      voiceNotice(),
      dailyCard(),
      h('ul', { class: 'courses' }, ...COURSES.map(course)),
      h(
        'div',
        { class: 'home-links' },
        h('a', { class: 'btn', href: '#/closet' }, 'モコのきがえ', h('span', { class: 'count' }, `${ownedWears(save).length}こ`)),
        h('a', { class: 'btn', href: '#/room' }, 'モコのへや', h('span', { class: 'count' }, canShear(save) ? '✂️ けがり できるよ' : `${save.items.length}こ`)),
        h('a', { class: 'btn', href: '#/calendar' }, 'スタンプ', h('span', { class: 'count' }, `${save.days.length}こ`)),
      ),
      clearedCount(save) === 0 && h('p', { class: 'hint' }, ruby('場面(ばめん)を終(お)えると、モコの毛(け)がふわふわに育(そだ)つよ。')),
    ),
  );
  return stopSpeaking;
}

export function renderCourse(app: HTMLElement, c: Course): () => void {
  app.replaceChildren(
    h(
      'main',
      { class: `page course-page ${c.id}` },
      h('nav', { class: 'top' }, h('a', { class: 'btn', href: '#/' }, 'ホーム')),
      h('h1', { tabindex: '-1' }, ruby(c.grades)),
      h('p', { class: 'lead' }, ruby(c.about)),
      voiceNotice(),
      h(
        'ul',
        { class: 'scenes' },
        ...c.scenes.map((s) =>
          h(
            'li',
            {},
            h(
              'a',
              { class: 'scene chalk', href: `#/scene/${s.id}` },
              art(s.art),
              h('span', { class: 'scene-text' }, h('strong', {}, ruby(s.title)), h('span', { class: 'scene-en', lang: 'en' }, s.titleEn), h('span', { class: 'scene-goal' }, ruby(s.goal))),
              isDone(s) && h('span', { class: 'done-mark' }, 'できた'),
            ),
          ),
        ),
      ),
    ),
  );
  return stopSpeaking;
}
