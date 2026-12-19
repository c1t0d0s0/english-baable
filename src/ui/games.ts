import { findQuestions, oddQuestions, pairCards } from '../core/daily';
import type { Random } from '../core/lesson';
import type { CourseId, Scene, Word } from '../data/types';
import { chime } from './chime';
import { art, h, ruby } from './dom';
import type { Kit } from './player';
import { makeSheep } from './sheep';

// 「きょうのモコ」の日がわりゲーム。どれも、問題を 1 つずつ出す関数のならびを返す

/** 絵あわせ。英語の声のカードと、絵のカードを 1 まいずつめくって、ペアをさがす */
export function pairsGame(kit: Kit, scene: Scene, random: Random): (() => void)[] {
  return [
    () => {
      kit.ask(kit.low ? 'こえと えの ペアを さがそう' : '声(こえ)と絵(え)のペアをさがそう');
      void kit.say({ en: "Let's find the pairs!", ja: kit.low ? 'ペアを さがそう！' : 'ペアをさがそう！', mood: 'happy', showJa: true });
      const cards = pairCards(scene, random);
      let open: number[] = [];
      let left = cards.length / 2;
      let timer = 0;
      const buttons = cards.map((_, i) => h('button', { class: 'card', type: 'button', onclick: () => flip(i) }));

      const draw = (i: number, shown: boolean) => {
        const { word, kind } = cards[i];
        const button = buttons[i];
        button.classList.toggle('open', shown);
        if (!shown) {
          button.setAttribute('aria-label', `カード ${i + 1}`);
          button.replaceChildren(h('span', { 'aria-hidden': 'true' }, '🐾'));
          return;
        }
        button.removeAttribute('aria-label');
        button.replaceChildren(
          ...(kind === 'sound'
            ? [h('span', { class: 'emoji', 'aria-hidden': 'true' }, '🔊'), h('span', { class: 'word-en', lang: 'en' }, word.en)]
            : kit.picture(word)),
        );
      };
      const close = () => {
        clearTimeout(timer);
        for (const i of open) draw(i, false);
        open = [];
      };
      function flip(i: number): void {
        if (buttons[i].classList.contains('open')) {
          if (cards[i].kind === 'sound') void kit.play(cards[i].word.en);
          return;
        }
        if (open.length === 2) close();
        open.push(i);
        draw(i, true);
        const { word, kind } = cards[i];
        if (kind === 'sound') void kit.play(word.en);
        if (open.length < 2) return;
        const [a, b] = open;
        if (cards[a].word !== cards[b].word) {
          timer = window.setTimeout(close, 1800);
          return;
        }
        buttons[a].classList.add('paired');
        buttons[b].classList.add('paired');
        open = [];
        left--;
        chime();
        if (kind === 'picture') void kit.play(word.en);
        if (left > 0) return;
        chime([784, 988, 1319]);
        kit.sheep.setMood('happy');
        kit.nextButton().focus({ preventScroll: true });
      }
      cards.forEach((_, i) => draw(i, false));
      kit.onLeave(() => clearTimeout(timer));
      kit.work.replaceChildren(h('div', { class: `cards${kit.low ? ' three' : ''}`, role: 'group' }, ...buttons));
    },
  ];
}

/** モコをさがせ。英語のヒントを聞いて、かくれている絵をタップする */
export function findGame(kit: Kit, course: CourseId, random: Random): (() => void)[] {
  return findQuestions(course, random).map(({ answer, options }) => () => {
    kit.ask('モコは どこに かくれているかな？');
    const hint = { en: `I'm behind the ${answer.en}!`, ja: kit.low ? `${answer.ja}の うしろに いるよ！` : `${answer.ja}のうしろにいるよ！`, needEn: true };
    void kit.say({ ...hint, hideEn: true, mood: 'wave' });
    const spots = new Map<Word, HTMLElement>();
    let misses = 0;
    const draw = (w: Word) => {
      const spot = h('span', { class: 'spot' }, art(w.art));
      spots.set(w, spot);
      return [spot, h('span', { class: 'choice-ja' }, ruby(w.ja))];
    };
    kit.choose(options, 'pictures hiding', draw, (w) => {
      if (w === answer) {
        spots.get(w)!.append(makeSheep('happy').el);
        chime();
        kit.reveal();
        return true;
      }
      misses++;
      void kit.say({ ...hint, hideEn: misses < 2, mood: 'tilt' });
      return false;
    });
  });
}

/** なかまはずれ。4 つのうち、種類のちがう 1 つをえらぶ */
export function oddGame(kit: Kit, course: CourseId, random: Random): (() => void)[] {
  return oddQuestions(course, random).map(({ group, answer, options }) => () => {
    kit.ask('ひとつだけ ちがう なかまは どれ？');
    void kit.say({ en: 'Which one is different?', ja: 'ちがうのは どれかな？', mood: 'tilt', showJa: true });
    // 3 年生からは英語だけで考え、まちがえたら絵も見せる
    const hints: HTMLElement[] = [];
    const draw = (w: Word) => {
      const hint = h('span', { class: 'odd-hint', hidden: !kit.low }, ...kit.picture(w));
      hints.push(hint);
      return [hint, h('span', { class: 'choice-en', lang: 'en' }, w.en)];
    };
    kit.choose(options, 'quad', draw, (w) => {
      if (w === answer) {
        hints.forEach((el) => (el.hidden = false));
        chime();
        void kit.say({
          en: `Yes! The others are ${group.en}.`,
          ja: `そう！ のこりは「${group.ja}」だよ。`,
          mood: 'happy',
          showJa: true,
        });
        return true;
      }
      kit.sheep.setMood('tilt');
      hints.forEach((el) => (el.hidden = false));
      void kit.play(w.en);
      return false;
    });
  });
}
