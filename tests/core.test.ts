import { beforeEach, describe, expect, it, vi } from 'vitest';
import { correctPrefix, mentions, mixTokens, splitSentence } from '../src/core/lesson';
import { finishScene, MAX_WOOL, ownedWears, SCENES_PER_WEAR, WEARS, woolLevel } from '../src/core/rewards';
import { emptySave, parseSave } from '../src/core/storage';
import { LETTERS } from '../src/data/letters';
import { SCENES } from '../src/data/scenes';

describe('文の組み立て', () => {
  it('文末の記号を分ける', () => {
    expect(splitSentence('How are you?')).toEqual({ tokens: ['How', 'are', 'you'], end: '?' });
    expect(splitSentence("I'd like pancakes, please.").tokens).toEqual(["I'd", 'like', 'pancakes,', 'please']);
  });
  it('まぜた語は、正しい順のままにならず、語もへらない', () => {
    const tokens = ['I', 'like', 'pizza'];
    for (let i = 0; i < 50; i++) {
      const mixed = mixTokens(tokens);
      expect(mixed).not.toEqual(tokens);
      expect([...mixed].sort()).toEqual([...tokens].sort());
    }
  });
  it('先頭から正しい語の数を数える', () => {
    expect(correctPrefix(['a', 'b', 'c'], ['a', 'c', 'b'])).toBe(1);
    expect(correctPrefix(['a', 'b'], ['a', 'b'])).toBe(2);
  });
  it('複数形も、文に出てきたとみなす', () => {
    expect(mentions('Two potatoes, please.', 'potato')).toBe(true);
    expect(mentions('I like pineapple.', 'apple')).toBe(false);
  });
});

describe('ごほうび', () => {
  it('全部の場面を終えると、全部の飾りがそろう', () => {
    expect(WEARS.length * SCENES_PER_WEAR).toBe(SCENES.length);
    const save = emptySave();
    const got = SCENES.map((s) => finishScene(save, s.id)).filter(Boolean);
    expect(got).toEqual(WEARS);
  });
  it('同じ場面をくり返すと毛は育つが、飾りはふえない', () => {
    const save = emptySave();
    for (let i = 0; i < 20; i++) expect(finishScene(save, 'low-hello')).toBeNull();
    expect(woolLevel(save)).toBe(MAX_WOOL);
    expect(ownedWears(save)).toEqual([]);
  });
});

describe('保存', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllGlobals();
  });
  it('こわれた記録は、読めるところだけ使う', () => {
    expect(parseSave('{{{')).toEqual(emptySave());
    expect(parseSave('null')).toEqual(emptySave());
    expect(parseSave('{"done":{"a":2,"b":"x","c":-1},"wear":3,"slow":true}')).toEqual({ ...emptySave(), done: { a: 2 }, slow: true, wool: 2 });
  });
  it('書いた記録を、次に開いたときに読める', async () => {
    const box = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => void box.set(k, v) });
    const first = await import('../src/core/storage');
    first.updateSave((s) => void (s.done['mid-shop'] = 1));
    vi.resetModules();
    const second = await import('../src/core/storage');
    expect(second.getSave().done).toEqual({ 'mid-shop': 1 });
  });
  it('保存できない環境でも止まらない', async () => {
    const fail = () => {
      throw new Error('blocked');
    };
    vi.stubGlobal('localStorage', { getItem: fail, setItem: fail });
    const { getSave, updateSave } = await import('../src/core/storage');
    updateSave((s) => void (s.slow = true));
    expect(getSave().slow).toBe(true);
  });
});

it('なぞり書きの文字は、大文字・小文字とも 26 文字ある', () => {
  expect(Object.keys(LETTERS).sort().join('')).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz');
});
