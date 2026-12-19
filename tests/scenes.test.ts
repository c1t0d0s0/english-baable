import { describe, expect, it } from 'vitest';
import { findWord, listenChoices, mentions, readQuestions, splitSentence } from '../src/core/lesson';
import { LETTERS } from '../src/data/letters';
import { COURSES, SCENES } from '../src/data/scenes';
import type { Scene } from '../src/data/types';

/** 画面に出る日本語をすべて集める */
function japanese(s: Scene): string[] {
  return [
    s.title,
    s.goal,
    ...s.words.map((w) => w.ja),
    ...s.listen.flatMap((l) => [l.ja, l.q ?? '']),
    ...s.talk.flatMap((t) => [t.ja, ...t.replies.flatMap((r) => [r.ja, r.react?.ja ?? ''])]),
    ...s.build.map((b) => b.ja),
    s.culture.title,
    s.culture.body,
    ...s.culture.says.map((c) => c.ja),
  ];
}

describe('教材の全体', () => {
  it('3 コースに 6 場面ずつあり、ID が重ならない', () => {
    expect(COURSES.map((c) => c.scenes.length)).toEqual([6, 6, 6]);
    expect(new Set(SCENES.map((s) => s.id)).size).toBe(18);
  });

  it('単語は全体で 280 語以上ある', () => {
    expect(new Set(SCENES.flatMap((s) => s.words.map((w) => w.en))).size).toBeGreaterThanOrEqual(280);
  });

  it('どのコースにも、世界の話題と日本の話題がある', () => {
    for (const c of COURSES) expect(new Set(c.scenes.map((s) => s.culture.kind)).size, c.id).toBe(2);
  });
});

describe.each(SCENES.map((s) => [s.id, s] as const))('%s', (_id, scene) => {
  it('空の項目や、同じ単語・同じ絵がない', () => {
    for (const w of scene.words) expect(w.en && w.ja && w.art, JSON.stringify(w)).toBeTruthy();
    expect(new Set(scene.words.map((w) => w.en)).size).toBe(scene.words.length);
    expect(new Set(scene.words.map((w) => w.art)).size).toBe(scene.words.length);
    for (const text of japanese(scene).slice(0, 2)) expect(text).not.toBe('');
  });

  it('漢字には、ふりがながある (1・2 年は漢字を使わない)', () => {
    for (const text of japanese(scene)) {
      const rest = scene.course === 'low' ? text : text.replace(/[一-龠々]+\([ぁ-ん]+\)/g, '');
      expect(rest, text).not.toMatch(/[一-龠々()]/);
    }
  });

  it('「きく」は、正解が 1 つだけで、まちがいの選択肢がある', () => {
    expect(scene.listen.length).toBeGreaterThanOrEqual(4);
    for (const item of scene.listen) {
      expect(item.others ?? []).not.toContain(item.answer);
      for (let i = 0; i < 20; i++) {
        const options = listenChoices(scene, item);
        expect(options.filter((w) => w.en === item.answer)).toHaveLength(1);
        expect(options.length).toBeGreaterThanOrEqual(3);
        // 問いかけがないときは「出てきたものを選ぶ」ので、文に出てくる別の単語があると答えが 2 つになる
        if (!item.q) for (const o of options) if (o.en !== item.answer) expect(mentions(item.say, o.en), `${item.say} / ${o.en}`).toBe(false);
      }
    }
  });

  it('会話は、どこでも通じる返事があって止まらない', () => {
    expect(scene.talk.length).toBeGreaterThanOrEqual(3);
    expect(scene.talk.length).toBeLessThanOrEqual(5);
    for (const t of scene.talk) {
      expect(t.replies.filter((r) => r.react).length, t.say).toBeGreaterThanOrEqual(1);
      expect(t.replies.length, t.say).toBeGreaterThanOrEqual(2);
      expect(new Set(t.replies.map((r) => r.en)).size).toBe(t.replies.length);
    }
  });

  it('「よむ・かく」の問題が作れる', () => {
    expect(readQuestions(scene)).toHaveLength(3);
    for (const { answer, options } of readQuestions(scene)) {
      expect(options).toContain(answer);
      expect(findWord(scene, answer.en)).toBe(answer);
    }
    expect(scene.trace.length).toBeGreaterThan(0);
    for (const ch of scene.trace.join('').replace(/ /g, '')) expect(LETTERS[ch], ch).toBeDefined();
    if (scene.course === 'high') expect(scene.build.length).toBeGreaterThanOrEqual(2);
    for (const b of scene.build) expect(splitSentence(b.en).tokens.length).toBeGreaterThanOrEqual(3);
  });
});
