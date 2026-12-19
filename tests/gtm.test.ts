import { describe, expect, it } from 'vitest';
import { findGtmId, gtmTags, parseGtmId } from '../gtm';

describe('Google Tag Manager', () => {
  it('config.js から ID を読む', () => {
    expect(parseGtmId("const GTM_ID = 'GTM-TEST123';\n")).toBe('GTM-TEST123');
    expect(parseGtmId('// 設定\nexport const GTM_ID = "GTM-TEST123"')).toBe('GTM-TEST123');
  });

  it('ID がない、空、形がちがう、コメントの中なら使わない', () => {
    for (const source of ['', "const GTM_ID = '';", "const GTM_ID = 'G-TEST123';", "const GTM_ID = 'GTM-X\\');alert(1)//';", "// const GTM_ID = 'GTM-TEST123';"]) {
      expect(parseGtmId(source), source).toBeNull();
    }
  });

  it('環境変数を先に使い、空や形ちがいなら config.js を使う', () => {
    const source = "const GTM_ID = 'GTM-FILE';";
    expect(findGtmId('GTM-ENV', source)).toBe('GTM-ENV');
    expect(findGtmId('GTM-ENV', '')).toBe('GTM-ENV');
    for (const env of [undefined, '', "GTM-X');alert(1)//"]) {
      expect(findGtmId(env, source)).toBe('GTM-FILE');
      expect(findGtmId(env, '')).toBeNull();
    }
  });

  it('head と body のタグに同じ ID を入れる', () => {
    const tags = gtmTags('GTM-TEST123');
    expect(tags.map((t) => t.injectTo)).toEqual(['head-prepend', 'body-prepend']);
    for (const t of tags) expect(t.children).toContain('GTM-TEST123');
  });
});
