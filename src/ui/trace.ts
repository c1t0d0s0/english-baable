import { LETTERS } from '../data/letters';

const NS = 'http://www.w3.org/2000/svg';
/** 見本の線から、これだけ離れても「なぞれた」とみなす */
const REACH = 13;
const STEP = 4;

interface Stroke {
  path: SVGPathElement;
  ink: SVGPathElement;
  length: number;
  /** なぞる順にならべた、線の上の点 */
  points: DOMPoint[];
}

export interface Tracer {
  el: SVGSVGElement;
  reset(): void;
  /** 書き順を動かして見せる */
  demo(): void;
  stop(): void;
}

const node = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>): SVGElementTagNameMap[K] => {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
};

/** 四線の上に単語を出し、指やマウスで 1 画ずつなぞれるようにする */
export function makeTracer(word: string, onDone: () => void): Tracer {
  const placed: { d: string; x: number }[] = [];
  let x = 14;
  for (const ch of word) {
    if (ch === ' ') {
      x += 20;
      continue;
    }
    const letter = LETTERS[ch];
    for (const d of letter.strokes) placed.push({ d, x });
    x += letter.width + 9;
  }
  const width = Math.max(x + 5, 130);
  const shift = (width - (x + 5)) / 2;

  const el = node('svg', { viewBox: `0 -12 ${width} 114`, class: 'tracer', role: 'img', 'aria-label': `${word} をなぞる` });
  for (const y of [0, 30, 60, 90]) el.append(node('line', { x1: 3, x2: width - 3, y1: y, y2: y, class: y === 60 ? 'base' : 'rule' }));
  const guides = node('g', { class: 'guides' });
  const inks = node('g', { class: 'inks' });
  const dot = node('circle', { r: 5, class: 'start' });
  el.append(guides, inks, dot);

  const strokes: Stroke[] = placed.map(({ d, x: dx }) => {
    const transform = `translate(${dx + shift} 0)`;
    const path = node('path', { d, transform });
    const ink = node('path', { d, transform });
    guides.append(path);
    inks.append(ink);
    const length = path.getTotalLength();
    const n = Math.max(1, Math.round(length / STEP));
    const points = Array.from({ length: n + 1 }, (_, i) => {
      const p = path.getPointAtLength((length * i) / n);
      return new DOMPoint(p.x + dx + shift, p.y);
    });
    return { path, ink, length, points };
  });

  let current = 0; // 今なぞっている画
  let next = 0; // その画の、次に通る点
  let finished = false;
  let down = false;
  let last: DOMPoint | null = null;
  let playing: Animation[] = [];

  function show(): void {
    strokes.forEach((s, i) => {
      const part = i < current ? 1 : i === current ? next / s.points.length : 0;
      s.ink.style.strokeDasharray = `${s.length + 1}`;
      s.ink.style.strokeDashoffset = `${(s.length + 1) * (1 - part)}`;
      s.ink.style.visibility = part > 0 ? 'visible' : 'hidden';
      s.path.classList.toggle('now', i === current);
    });
    const p = strokes[current]?.points[Math.min(next, strokes[current].points.length - 1)];
    dot.style.display = p ? '' : 'none';
    if (p) {
      dot.setAttribute('cx', String(p.x));
      dot.setAttribute('cy', String(p.y));
    }
  }

  function touch(p: DOMPoint): void {
    const s = strokes[current];
    if (!s) return;
    while (next < s.points.length && Math.hypot(p.x - s.points[next].x, p.y - s.points[next].y) <= REACH) next++;
    if (next >= s.points.length) {
      current++;
      next = 0;
      // 次の画は、指をはなしてから
      down = false;
      if (current >= strokes.length && !finished) {
        finished = true;
        onDone();
      }
    }
  }

  const locate = (e: PointerEvent) => new DOMPoint(e.clientX, e.clientY).matrixTransform(el.getScreenCTM()!.inverse());

  el.addEventListener('pointerdown', (e) => {
    if (finished) return;
    e.preventDefault();
    stopDemo();
    el.setPointerCapture(e.pointerId);
    down = true;
    last = locate(e);
    touch(last);
    show();
  });
  el.addEventListener('pointermove', (e) => {
    if (!down || !last) return;
    const to = locate(e);
    // 速く動かすと点が飛ぶので、間もたどる
    const n = Math.max(1, Math.ceil(Math.hypot(to.x - last.x, to.y - last.y) / 3));
    for (let i = 1; i <= n && down; i++) {
      touch(new DOMPoint(last.x + ((to.x - last.x) * i) / n, last.y + ((to.y - last.y) * i) / n));
    }
    last = to;
    show();
  });
  for (const type of ['pointerup', 'pointercancel'] as const) el.addEventListener(type, () => (down = false));

  function stopDemo(): void {
    playing.forEach((a) => a.cancel());
    playing = [];
  }

  show();
  return {
    el,
    reset() {
      stopDemo();
      current = next = 0;
      finished = false;
      show();
    },
    demo() {
      stopDemo();
      let delay = 0;
      for (const s of strokes) {
        const duration = 250 + s.length * 9;
        playing.push(
          s.path.animate(
            [
              { stroke: '#ffe08a', strokeDasharray: `${s.length + 1}`, strokeDashoffset: `${s.length + 1}` },
              { stroke: '#ffe08a', strokeDasharray: `${s.length + 1}`, strokeDashoffset: '0' },
            ],
            { duration, delay, easing: 'linear' },
          ),
        );
        delay += duration + 120;
      }
    },
    stop: stopDemo,
  };
}
