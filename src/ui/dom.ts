type Child = Node | string | null | undefined | false;

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number | boolean | EventListener> = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (typeof value === 'function') el.addEventListener(key.replace(/^on/, ''), value);
    else if (value === true) el.setAttribute(key, '');
    else if (value !== false) el.setAttribute(key, String(value));
  }
  for (const child of children) if (child) el.append(child);
  return el;
}

/** 教材の SVG のように、プログラムの中で作った文字列だけに使う */
export function svg(markup: string): SVGSVGElement {
  const box = document.createElement('div');
  box.innerHTML = markup;
  return box.firstElementChild as SVGSVGElement;
}

/** 「漢字(かんじ)」をふりがな付きにして、文字とタグのならびを返す */
export function ruby(text: string): DocumentFragment {
  const out = document.createDocumentFragment();
  let last = 0;
  for (const m of text.matchAll(/([一-龠々]+)\(([ぁ-ん]+)\)/g)) {
    out.append(text.slice(last, m.index), h('ruby', {}, m[1], h('rt', {}, m[2])));
    last = m.index + m[0].length;
  }
  out.append(text.slice(last));
  return out;
}

/** ふりがなを取りのぞいた文字 (タイトルなど、タグを使えないところ用) */
export const noRuby = (text: string) => text.replace(/([一-龠々]+)\([ぁ-ん]+\)/g, '$1');

function clock(hour: number, minute: number): SVGSVGElement {
  const hand = (deg: number, len: number, width: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return `<path d="M50 50L${(50 + len * Math.cos(a)).toFixed(1)} ${(50 + len * Math.sin(a)).toFixed(1)}" stroke-width="${width}"/>`;
  };
  const marks = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    return `<circle cx="${(50 + 36 * Math.sin(a)).toFixed(1)}" cy="${(50 - 36 * Math.cos(a)).toFixed(1)}" r="${i % 3 ? 1.6 : 3}" fill="#1c2a4a" stroke="none"/>`;
  }).join('');
  return svg(
    `<svg viewBox="0 0 100 100" class="clock"><circle cx="50" cy="50" r="45" fill="#f4f0e2" stroke="#ffe08a" stroke-width="5"/>${marks}` +
      `<g stroke="#1c2a4a" stroke-linecap="round">${hand(hour * 30 + minute / 2, 20, 6)}${hand(minute * 6, 31, 4)}</g></svg>`,
  );
}

/** 教材の art を絵にする。意味は必ず文字でもそえるので、読み上げソフトには読ませない */
export function art(code: string): HTMLElement {
  const el = h('span', { class: 'art', 'aria-hidden': 'true' });
  const time = code.match(/^c:(\d+):(\d+)$/);
  if (code.startsWith('#')) {
    const dot = h('span', { class: 'swatch' });
    dot.style.background = code;
    el.append(dot);
  } else if (time) el.append(clock(Number(time[1]), Number(time[2])));
  else if (code.startsWith('t:')) el.append(h('span', { class: code.length > 4 ? 'letter long' : 'letter' }, code.slice(2)));
  else el.append(code);
  return el;
}
