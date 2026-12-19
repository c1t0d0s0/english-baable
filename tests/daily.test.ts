import { describe, expect, it } from 'vitest';
import { findQuestions, findTask, GAMES, makePlan, oddQuestions, pairCards, planFor, recordAnswer, REST_DAYS, REVIEW_DAYS } from '../src/core/daily';
import { addDays, dayKey, dayNumber, isDay, seeded } from '../src/core/day';
import { buyItem, canShear, finishDaily, finishScene, ITEMS, MAX_WOOL, shear } from '../src/core/rewards';
import { emptySave, parseSave } from '../src/core/storage';
import { ALL_GREETINGS, greetingsFor } from '../src/data/greetings';
import { GROUPS } from '../src/data/groups';
import { COURSES } from '../src/data/scenes';

const START = '2026-12-19';
const IDS = COURSES.map((c) => c.id);

describe('日付', () => {
  it('端末の時刻の 0 時で日付が変わる', () => {
    expect(dayKey(new Date(2026, 11, 31, 23, 59, 59))).toBe('2026-12-31');
    expect(dayKey(new Date(2027, 0, 1, 0, 0, 0))).toBe('2027-01-01');
  });
  it('月や年、うるう日をまたいで数えられる', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29');
    expect(dayNumber('2027-01-01') - dayNumber('2026-12-31')).toBe(1);
  });
  it('ない日付は使わない', () => {
    for (const bad of ['2026-02-30', '2026-13-01', 'x', '', undefined, 3]) expect(isDay(bad), String(bad)).toBe(false);
    expect(isDay('2028-02-29')).toBe(true);
  });
});

describe.each(IDS)('きょうのモコ (%s)', (course) => {
  it('きく・やりとり・かく・ゲームを 1 つずつ出す', () => {
    for (let i = 0; i < 60; i++) {
      const types = makePlan(emptySave(), course, addDays(START, i)).ids.map((id) => findTask(id)!.type);
      expect(types[0]).toBe('listen');
      expect(types[1]).toBe('talk');
      expect(['trace', 'build']).toContain(types[2]);
      expect(GAMES).toContain(types[3]);
    }
  });

  it('同じ日は、とちゅうで記録が変わっても同じ問題', () => {
    const save = emptySave();
    const before = planFor(save, course, START).ids;
    COURSES.forEach((c) => c.scenes.forEach((s) => finishScene(save, s.id)));
    recordAnswer(save, COURSES.find((c) => c.id === course)!.scenes[0].id, 'x', false, '2026-01-01');
    expect(planFor(save, course, START).ids).toEqual(before);
    expect(planFor(parseSave(JSON.stringify(save)), course, START).ids).toEqual(before);
  });

  it('7 日の間は、同じ問題が出ない。ゲームは 3 日で 1 まわりする', () => {
    for (const cleared of [0, 1, 6]) {
      const save = emptySave();
      COURSES.find((c) => c.id === course)!.scenes.slice(0, cleared).forEach((s) => finishScene(save, s.id));
      const plans = Array.from({ length: 120 }, (_, i) => planFor(save, course, addDays(START, i)).ids);
      plans.forEach((ids, i) => {
        const recent = new Set(plans.slice(Math.max(0, i - REST_DAYS), i).flat());
        for (const id of ids) if (id !== 'find' && id !== 'odd') expect(recent.has(id), `${i}日目 ${id}`).toBe(false);
        if (i >= 2) expect(new Set(plans.slice(i - 2, i + 1).map((p) => p[3].split('/')[0])).size).toBe(3);
      });
      expect(save.plans.length).toBeLessThanOrEqual(REST_DAYS + 1);
    }
  });

  it('まちがえた単語は数日後に出て、一度で合えば終わる', () => {
    const scene = COURSES.find((c) => c.id === course)!.scenes[0];
    const word = scene.words[0].en;
    const save = emptySave();
    recordAnswer(save, scene.id, word, false, START);
    const due = addDays(START, REVIEW_DAYS);
    expect(makePlan(save, course, addDays(due, -1)).ids[0]).not.toBe(`review/${scene.id}/${word}`);
    expect(makePlan(save, course, due).ids[0]).toBe(`review/${scene.id}/${word}`);
    recordAnswer(save, scene.id, word, true, START); // 同じ日に合っても、まだ消さない
    expect(Object.keys(save.review)).toHaveLength(1);
    recordAnswer(save, scene.id, word, true, due);
    expect(save.review).toEqual({});
  });

  it('ゲームの答えは 1 つだけ', () => {
    for (let i = 0; i < 100; i++) {
      const random = seeded(`${course}/${i}`);
      for (const q of oddQuestions(course, random)) {
        expect(new Set(q.options.map((w) => w.en)).size).toBe(4);
        expect(q.options.filter((w) => !q.group.words.includes(w.en))).toEqual([q.answer]);
      }
      for (const q of findQuestions(course, random)) {
        expect(q.options.filter((w) => w === q.answer)).toHaveLength(1);
        expect(new Set(q.options.map((w) => w.art)).size).toBe(6);
      }
      for (const scene of COURSES.find((c) => c.id === course)!.scenes) {
        const cards = pairCards(scene, random);
        for (const { word } of cards) expect(cards.filter((c) => c.word === word).map((c) => c.kind).sort()).toEqual(['picture', 'sound']);
      }
    }
  });
});

describe('なかまの単語', () => {
  it('どれもそのコースの教材にあり、2 つのなかまに入らない', () => {
    for (const course of IDS) {
      const known = new Set(COURSES.find((c) => c.id === course)!.scenes.flatMap((s) => s.words.map((w) => w.en)));
      const all = GROUPS.filter((g) => g.course === course).flatMap((g) => g.words);
      for (const w of all) expect(known.has(w), `${course}: ${w}`).toBe(true);
      expect(new Set(all).size).toBe(all.length);
    }
    for (const g of GROUPS) expect(g.words.length, g.en).toBeGreaterThanOrEqual(3);
  });
});

describe('育てる', () => {
  it('ごほうびは 1 日 1 回', () => {
    const save = emptySave();
    expect(finishDaily(save, START)).toBe(true);
    expect(finishDaily(save, START)).toBe(false);
    expect([save.wool, save.days]).toEqual([1, [START]]);
    expect(finishDaily(save, addDays(START, 5))).toBe(true);
  });
  it('毛がのびきったときだけ毛刈りができて、毛糸が 1 つふえる', () => {
    const save = emptySave();
    for (let i = 0; i < MAX_WOOL; i++) {
      expect(shear(save)).toBe(false);
      finishDaily(save, addDays(START, i));
    }
    expect(canShear(save)).toBe(true);
    expect(shear(save)).toBe(true);
    expect([save.wool, save.yarn]).toEqual([0, 1]);
  });
  it('毛糸 1 つで 1 つ交換でき、同じものは 2 度もらわない', () => {
    const save = { ...emptySave(), yarn: 2 };
    expect(buyItem(save, 'sofa')).toBe(true);
    expect(buyItem(save, 'sofa')).toBe(false);
    expect(buyItem(save, 'なし')).toBe(false);
    expect(buyItem(save, 'clock')).toBe(true);
    expect(buyItem(save, 'plant')).toBe(false);
    expect([save.yarn, save.items]).toEqual([0, ['sofa', 'clock']]);
    expect(new Set(ITEMS.map((i) => i.id)).size).toBe(12);
  });
});

describe('前の記録の引きつぎ', () => {
  it('遊んだ回数から毛の長さを決め、飾りと設定はそのまま', () => {
    const old = parseSave('{"done":{"low-hello":2,"low-name":1},"wear":"ribbon","slow":true}');
    expect(old).toEqual({ ...emptySave(), done: { 'low-hello': 2, 'low-name': 1 }, wear: 'ribbon', slow: true, wool: 3 });
    expect(parseSave('{"done":{"low-hello":30}}').wool).toBe(MAX_WOOL);
  });
  it('毛刈りのあとに開き直しても、毛は短いまま', () => {
    const save = parseSave('{"done":{"low-hello":30}}');
    shear(save);
    expect(parseSave(JSON.stringify(save))).toEqual(save);
  });
  it('こわれた項目だけ捨てる', () => {
    const save = parseSave(`{"wool":-1,"yarn":"x","items":["sofa",3,"sofa"],"days":["${START}","2026-02-30"],"plans":[null,{"day":"${START}"}],"review":{"a/b":"x","c/d":"${START}"}}`);
    expect(save).toEqual({ ...emptySave(), items: ['sofa'], days: [START], review: { 'c/d': START } });
  });
});

describe('モコのひとこと', () => {
  it('40 個以上あって、重ならない', () => {
    expect(ALL_GREETINGS.length).toBeGreaterThanOrEqual(40);
    expect(new Set(ALL_GREETINGS.map((g) => g[0])).size).toBe(ALL_GREETINGS.length);
  });
  it('行事、時間、曜日に合わせる', () => {
    expect(greetingsFor(new Date(2026, 11, 25, 8)).slice(0, 3).map((g) => g[0])).toEqual(['Merry Christmas!', 'Good morning!', "Yay! It's Friday!"]);
    expect(greetingsFor(new Date(2026, 11, 19, 20))[0][0]).toBe('Good evening!');
  });
});

it('漢字には、ふりがながある (1・2 年は漢字を使わない)', () => {
  const texts = [
    ...ALL_GREETINGS.map((g) => [g[1], false] as const),
    ...ITEMS.map((i) => [i.ja, false] as const),
    ...GROUPS.map((g) => [g.ja, g.course === 'low'] as const),
  ];
  for (const [text, low] of texts) expect(low ? text : text.replace(/[一-龠々]+\([ぁ-ん]+\)/g, ''), text).not.toMatch(/[一-龠々()]/);
});
