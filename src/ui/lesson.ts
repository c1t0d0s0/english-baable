import { correctPrefix, listenChoices, mixTokens, readQuestions, splitSentence } from '../core/lesson';
import { finishScene, woolLevel } from '../core/rewards';
import { getSave, updateSave } from '../core/storage';
import type { ListenItem, Mood, Reply, Scene, Turn, Word } from '../data/types';
import { chime } from './chime';
import { art, h, ruby } from './dom';
import { makeSheep } from './sheep';
import { canSpeak, speak, stopSpeaking, voicesReady } from './speech';
import { makeTracer } from './trace';

const SECTIONS = ['きく', 'やりとり', 'よむ・かく', 'よりみち'] as const;

interface Step {
  section: number;
  show: () => void;
}

interface Line {
  en: string;
  ja: string;
  mood?: Mood;
  /** 英文をはじめはかくす (聞きとりの問題) */
  hideEn?: boolean;
  /** 声を出せない端末では、かくさずに出す (文字がないと答えられない問題) */
  needEn?: boolean;
  /** 日本語をはじめから出す */
  showJa?: boolean;
  lang?: string;
}

export function renderLesson(app: HTMLElement, scene: Scene): () => void {
  const sheep = makeSheep('wave');
  const bubble = h('div', { class: 'bubble', 'aria-live': 'polite' });
  const title = h('h2', { class: 'ask', tabindex: '-1' });
  const work = h('div', { class: 'work' });
  const foot = h('div', { class: 'foot' });
  const fence = h('ol', { class: 'fence', 'aria-label': 'すすみぐあい' });
  const slow = h('button', { class: 'btn slow', type: 'button', 'aria-pressed': String(getSave().slow) }, 'ゆっくり');

  let alive = true;
  let index = 0;
  let cleanStep: (() => void) | null = null;
  let line: Line | null = null;

  // ---- 羊の声とふきだし ----
  async function play(text: string, lang?: string): Promise<boolean> {
    const finished = await speak(text, { lang, onStart: () => sheep.setTalking(true) });
    // ほかの声にかわったときは、そちらが口を動かしている
    if (finished) sheep.setTalking(false);
    return finished && alive;
  }

  /** 羊が話す。ふきだしに文を出して、声に出す */
  function say(next: Line): Promise<boolean> {
    line = next;
    if (next.mood) sheep.setMood(next.mood);
    const en = h('p', { class: 'bubble-en', lang: next.lang ?? 'en' }, next.en);
    const ja = h('p', { class: 'bubble-ja' }, ruby(next.ja));
    const tools = h('div', { class: 'bubble-tools' });
    tools.append(h('button', { class: 'btn small', type: 'button', onclick: () => void play(next.en, next.lang) }, h('span', { class: 'emoji', 'aria-hidden': 'true' }, '🔊'), 'もういちど'));
    const toggle = (target: HTMLElement, label: string) => {
      target.hidden = true;
      const button = h('button', { class: 'btn small', type: 'button', 'aria-label': `${label}を みる` }, label);
      button.addEventListener('click', () => {
        target.hidden = false;
        button.remove();
      });
      tools.append(button);
    };
    const wait = h('p', { class: 'bubble-wait', 'aria-hidden': 'true' }, '♪ ♪ ♪');
    if (next.hideEn) {
      toggle(en, 'えいご');
      const button = tools.lastElementChild!;
      void voicesReady.then(() => {
        if (!next.needEn || canSpeak()) return;
        en.hidden = false;
        button.remove();
      });
    }
    if (!next.showJa) toggle(ja, 'いみ');
    bubble.replaceChildren(...(next.hideEn ? [wait] : []), en, ja, tools);
    return voicesReady.then(() => (alive && line === next ? play(next.en, next.lang) : false));
  }

  const reveal = () => {
    if (line) void say({ ...line, hideEn: false, showJa: true, mood: 'happy' });
  };

  // ---- 画面の部品 ----
  function ask(text: string): void {
    title.replaceChildren(ruby(text));
  }

  function nextButton(label: string | Node = 'つぎへ', primary = true): HTMLButtonElement {
    const button = h('button', { class: primary ? 'btn primary' : 'btn', type: 'button', onclick: () => go(index + 1) }, label);
    foot.replaceChildren(button);
    return button;
  }

  function wobble(el: HTMLElement): void {
    el.classList.remove('miss');
    void el.offsetWidth;
    el.classList.add('miss');
  }

  /** 選ぶボタンをならべる。合っていれば true を返す関数をわたす */
  function choose<T>(items: T[], cls: string, draw: (item: T) => (Node | string | null)[], pick: (item: T) => boolean): void {
    let solved = false;
    const list = h('div', { class: `choices ${cls}`, role: 'group' });
    for (const item of items) {
      const button = h('button', { class: 'choice chalk', type: 'button' }, ...draw(item));
      button.addEventListener('click', () => {
        if (solved) return;
        if (pick(item)) {
          solved = true;
          button.classList.add('hit');
          list.querySelectorAll('button').forEach((b) => (b.disabled = b !== button));
          nextButton().focus({ preventScroll: true });
        } else wobble(button);
      });
      list.append(button);
    }
    work.replaceChildren(list);
  }

  const picture = (w: Word) => [art(w.art), h('span', { class: 'choice-ja' }, ruby(w.ja))];

  // ---- きく ----
  function showWords(): void {
    ask(scene.course === 'low' ? 'えを タップして、きいてみよう' : '絵(え)をタップして、英語(えいご)を聞(き)いてみよう');
    void say({ en: scene.titleEn, ja: scene.goal, mood: 'wave', showJa: true });
    work.replaceChildren(
      h(
        'div',
        { class: 'choices words' },
        ...scene.words.map((w) => {
          const button = h('button', { class: 'word', type: 'button' }, art(w.art), h('span', { class: 'word-en', lang: 'en' }, w.en), h('span', { class: 'choice-ja' }, ruby(w.ja)));
          button.addEventListener('click', () => {
            button.classList.add('heard');
            void play(w.en);
          });
          return button;
        }),
      ),
    );
    nextButton(scene.course === 'low' ? 'はじめる' : h('span', {}, ruby('始(はじ)める')));
  }

  function showListen(item: ListenItem): void {
    ask(item.q ?? (scene.course === 'low' ? 'どの えかな？' : 'どの絵(え)かな？'));
    void say({ en: item.say, ja: item.ja, hideEn: true, needEn: true, mood: 'idle' });
    let misses = 0;
    choose(listenChoices(scene, item), 'pictures', picture, (w) => {
      if (w.en === item.answer) {
        chime();
        reveal();
        return true;
      }
      misses++;
      // まちがえたら、もう一度聞かせる。2 回目からは英文も見せる
      void say({ en: item.say, ja: item.ja, hideEn: misses < 2, needEn: true, mood: 'tilt' });
      return false;
    });
  }

  // ---- やりとり ----
  function showTalk(t: Turn): void {
    ask(scene.course === 'low' ? 'なんて こたえる？' : 'なんて答(こた)える？');
    const first: Line = { en: t.say, ja: t.ja, mood: t.mood };
    void say(first);
    const withJa = scene.course !== 'high';
    const draw = (r: Reply) => {
      const ja = h('span', { class: 'choice-ja' }, ruby(r.ja));
      ja.hidden = !withJa;
      return [art(r.art), h('span', { class: 'choice-text' }, h('span', { class: 'choice-en', lang: 'en' }, r.en), ja)];
    };
    choose(t.replies, 'replies', draw, (r) => {
      const react = r.react;
      void play(r.en).then((finished) => {
        if (!finished) return;
        if (react) void say({ ...react, mood: 'happy', showJa: true });
        else void say({ ...first, en: `Sorry? ${t.say}`, ja: `えっ？ ${t.ja}`, mood: 'tilt', showJa: true });
      });
      return Boolean(react);
    });
    if (!withJa) {
      const button = h('button', { class: 'btn small', type: 'button' }, h('span', {}, ruby('返事(へんじ)の意味(いみ)を見(み)る')));
      button.addEventListener('click', () => {
        work.querySelectorAll<HTMLElement>('.choice-ja').forEach((el) => (el.hidden = false));
        button.remove();
      });
      work.append(button);
    }
  }

  // ---- よむ・かく ----
  function showRead({ answer, options }: { answer: Word; options: Word[] }): void {
    ask(scene.course === 'low' ? 'この えの ことばは どれ？' : 'この絵(え)のことばはどれ？');
    void say({ en: answer.en, ja: answer.ja, hideEn: true, mood: 'idle' });
    choose(options, 'spellings', (w) => [h('span', { class: 'choice-en', lang: 'en' }, w.en)], (w) => {
      if (w === answer) {
        chime();
        reveal();
        return true;
      }
      sheep.setMood('tilt');
      void play(w.en); // 選んだ語の音を聞かせて、ちがいに気づけるようにする
      return false;
    });
    work.prepend(h('div', { class: 'subject' }, ...picture(answer)));
  }

  function showTrace(word: string): void {
    const known = scene.words.find((w) => w.en === word);
    ask(scene.course === 'low' ? 'ゆびで なぞって かこう' : '指(ゆび)でなぞって書(か)こう');
    void say({ en: word, ja: known?.ja ?? TRACE_JA[word] ?? '', mood: 'idle', showJa: true });
    const tracer = makeTracer(word, () => {
      chime([784, 988, 1319]);
      sheep.setMood('happy');
      void play(word);
      nextButton().focus({ preventScroll: true });
    });
    cleanStep = () => tracer.stop();
    work.replaceChildren(
      h('div', { class: 'trace-box' }, tracer.el),
      h(
        'div',
        { class: 'row' },
        h('button', { class: 'btn', type: 'button', onclick: () => tracer.demo() }, 'おてほん'),
        h('button', {
          class: 'btn',
          type: 'button',
          onclick: () => {
            tracer.reset();
            nextButton('つぎへ', false);
          },
        }, 'もういちど かく'),
      ),
    );
    nextButton('つぎへ', false); // なぞれない人も、先へ進める
  }

  function showBuild(item: { en: string; ja: string }): void {
    ask('ことばをならべて、文(ぶん)を作(つく)ろう');
    void say({ en: item.en, ja: item.ja, hideEn: true, showJa: true, mood: 'idle' });
    const { tokens, end } = splitSentence(item.en);
    const bank = mixTokens(tokens).map((text, id) => ({ text, id }));
    let placed: typeof bank = [];
    let solved = false;
    const row = h('div', { class: 'sentence', role: 'group', 'aria-label': 'ならべた文' });
    const pool = h('div', { class: 'tokens', role: 'group', 'aria-label': 'のこりのことば' });

    const token = (t: (typeof bank)[number], used: boolean) =>
      h('button', { class: 'token', type: 'button', lang: 'en', disabled: solved, onclick: () => move(t, used) }, t.text);
    const draw = () => {
      row.replaceChildren(...placed.map((t) => token(t, true)), h('span', { class: 'sentence-end' }, end));
      pool.replaceChildren(...bank.filter((t) => !placed.includes(t)).map((t) => token(t, false)));
    };
    function move(t: (typeof bank)[number], used: boolean): void {
      placed = used ? placed.filter((p) => p !== t) : [...placed, t];
      if (placed.length === tokens.length) {
        const good = correctPrefix(tokens, placed.map((p) => p.text));
        if (good === tokens.length) {
          solved = true;
          draw();
          chime([784, 988, 1319]);
          reveal();
          nextButton().focus({ preventScroll: true });
          return;
        }
        // 合っているところは残して、ちがうところだけもどす
        placed = placed.slice(0, good);
        wobble(row);
        sheep.setMood('tilt');
        void play(item.en);
      }
      draw();
      pool.querySelector('button')?.focus({ preventScroll: true });
    }
    draw();
    work.replaceChildren(row, pool);
  }

  // ---- よりみち ----
  function showCulture(): void {
    const c = scene.culture;
    ask(c.title);
    void say({ en: c.says[0].text, ja: c.says[0].ja, lang: c.says[0].lang, mood: 'nod', showJa: true });
    work.replaceChildren(
      h(
        'div',
        { class: 'culture' },
        h('p', { class: 'culture-kind' }, h('span', { class: 'emoji', 'aria-hidden': 'true' }, c.kind === 'world' ? '🌏 ' : '🎐 '), c.kind === 'world' ? (scene.course === 'low' ? 'せかいの はなし' : ruby('世界(せかい)の話(はなし)')) : scene.course === 'low' ? 'にほんの はなし' : ruby('日本(にほん)の話(はなし)')),
        h('p', {}, ruby(c.body)),
        h(
          'div',
          { class: 'culture-says' },
          ...c.says.map((s) =>
            h('button', { class: 'btn say', type: 'button', onclick: () => void say({ en: s.text, ja: s.ja, lang: s.lang, mood: 'nod', showJa: true }) },
              h('span', { class: 'emoji', 'aria-hidden': 'true' }, '🔊'), h('span', { lang: s.lang ?? 'en' }, s.text)),
          ),
        ),
      ),
    );
    nextButton('おわる');
  }

  // ---- おわり ----
  function showEnd(): void {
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
        ),
      ),
    );
    window.scrollTo(0, 0);
    heading.focus({ preventScroll: true });
  }

  // ---- 進行 ----
  const steps: Step[] = [
    { section: 0, show: showWords },
    ...scene.listen.map((item) => ({ section: 0, show: () => showListen(item) })),
    ...scene.talk.map((t) => ({ section: 1, show: () => showTalk(t) })),
    ...readQuestions(scene).map((q) => ({ section: 2, show: () => showRead(q) })),
    ...scene.trace.map((w) => ({ section: 2, show: () => showTrace(w) })),
    ...scene.build.map((b) => ({ section: 2, show: () => showBuild(b) })),
    { section: 3, show: showCulture },
  ];

  function drawFence(): void {
    fence.replaceChildren(
      ...SECTIONS.map((name, i) => {
        const mine = steps.map((s, n) => ({ ...s, n })).filter((s) => s.section === i);
        const passed = mine.filter((s) => s.n < index).length;
        const li = h('li', { 'aria-current': steps[index].section === i ? 'step' : false }, h('span', { class: 'fence-name' }, name), h('span', { class: 'fence-bar', 'aria-hidden': 'true' }, h('span')));
        (li.querySelector('.fence-bar span') as HTMLElement).style.scale = `${passed / mine.length} 1`;
        return li;
      }),
    );
  }

  function go(to: number): void {
    cleanStep?.();
    cleanStep = null;
    stopSpeaking();
    sheep.setTalking(false);
    index = to;
    if (index >= steps.length) return showEnd();
    foot.replaceChildren();
    drawFence();
    steps[index].show();
    title.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  slow.addEventListener('click', () => {
    updateSave((s) => void (s.slow = !s.slow));
    slow.setAttribute('aria-pressed', String(getSave().slow));
    if (line) void play(line.en, line.lang);
  });

  app.replaceChildren(
    h(
      'main',
      { class: `page lesson ${scene.course}` },
      h('nav', { class: 'top' }, h('a', { class: 'btn', href: `#/course/${scene.course}` }, 'やめる'), h('h1', {}, ruby(scene.title)), slow),
      fence,
      h('div', { class: 'stage' }, sheep.el, bubble),
      title,
      work,
      foot,
    ),
  );
  go(0);
  return () => {
    alive = false;
    cleanStep?.();
    stopSpeaking();
  };
}

/** 単語の一覧にない、なぞり書きの語の意味 */
const TRACE_JA: Record<string, string> = {
  Japan: '日本(にほん)',
};
