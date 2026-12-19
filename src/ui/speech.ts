import { getSave } from '../core/storage';

// 英語の声は、ブラウザに入っている読み上げ (Web Speech API) を使う
const synth: SpeechSynthesis | undefined = 'speechSynthesis' in window ? window.speechSynthesis : undefined;

// 聞きとりやすい声を先に使う。見つからなければ、その言語のほかの声
const PREFERRED = [/Natural/i, /Google US English/i, /Samantha/i, /Ava|Allison|Zoe|Aria|Jenny/i, /Zira/i];
// Mac に入っている、ふざけた声や聞きとりにくい声は使わない
const NOVELTY = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Fred|Good News|Jester|Junior|Kathy|Organ|Ralph|Superstar|Trinoids|Whisper|Wobble|Zarvox|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley/i;

const norm = (lang: string) => lang.replace('_', '-').toLowerCase();

function pickVoice(lang: string): SpeechSynthesisVoice | null {
  const all = synth?.getVoices() ?? [];
  const exact = all.filter((v) => norm(v.lang) === norm(lang));
  const near = all.filter((v) => norm(v.lang).split('-')[0] === norm(lang).split('-')[0]);
  for (const list of [exact, near]) {
    const good = list.filter((v) => !NOVELTY.test(v.name));
    for (const p of PREFERRED) {
      const hit = good.find((v) => p.test(v.name));
      if (hit) return hit;
    }
    if (good.length) return good[0];
  }
  return null;
}

export const canSpeak = (lang = 'en-US') => pickVoice(lang) !== null;

/** 声の一覧は、ページを開いてから少しおくれて届く。届くか、あきらめるまで待つ */
export const voicesReady: Promise<void> = new Promise((resolve) => {
  if (!synth || canSpeak()) return resolve();
  const timer = setTimeout(resolve, 2000);
  synth.addEventListener?.('voiceschanged', () => {
    if (!canSpeak()) return;
    clearTimeout(timer);
    resolve();
  });
});

let turn = 0;
// 読んでいる途中で消えてしまわないよう、参照を持っておく (Chrome の不具合よけ)
const speaking = new Set<SpeechSynthesisUtterance>();

export function stopSpeaking(): void {
  turn++;
  speaking.clear();
  synth?.cancel();
}

/**
 * 読み上げる。終わるか、ほかの読み上げにかわったら resolve する。
 * 終わったら true、とちゅうで止められたら false
 */
export function speak(text: string, options: { lang?: string; slow?: boolean; onStart?: () => void } = {}): Promise<boolean> {
  stopSpeaking();
  const mine = turn;
  const lang = options.lang ?? 'en-US';
  const voice = pickVoice(lang);
  if (!synth || !voice) return Promise.resolve(true);
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    speaking.add(u);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = (options.slow ?? getSave().slow) ? 0.6 : 0.9;
    u.pitch = 1.1;
    const done = () => {
      clearTimeout(timer);
      resolve(mine === turn);
    };
    // 終わりの合図が来ないブラウザがあるので、長めに待って先へ進む
    const timer = setTimeout(done, 3000 + text.length * 170);
    u.onstart = () => mine === turn && options.onStart?.();
    u.onend = done;
    u.onerror = done;
    synth.speak(u);
  });
}
