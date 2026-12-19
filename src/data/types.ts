export type CourseId = 'low' | 'mid' | 'high';
export type Mood = 'idle' | 'wave' | 'nod' | 'tilt' | 'happy';

/**
 * 日本語の文は「漢字(かんじ)」と書くと、ふりがなになる。1・2 年のコースはひらがなとカタカナだけで書く。
 *
 * art は絵のかわりの文字。絵文字のほか、次の書き方ができる。
 *   #ff0000 … 色のまる / t:月 … 大きな文字 / c:7:30 … 時計
 */
export interface Word {
  en: string;
  ja: string;
  art: string;
}

export interface ListenItem {
  say: string;
  ja: string;
  /** 正解の単語 (Scene.words の en) */
  answer: string;
  /** 日本語の問いかけ。なければ「どの絵かな？」 */
  q?: string;
  /** まちがいの選択肢。なければ、文に出てこない単語から選ぶ */
  others?: string[];
}

export interface Reply {
  en: string;
  ja: string;
  art: string;
  /** この返事への羊の反応。なければ話がかみ合わない返事で、羊が聞き直す */
  react?: { en: string; ja: string };
}

export interface Turn {
  say: string;
  ja: string;
  mood: Mood;
  replies: Reply[];
}

export interface Culture {
  kind: 'world' | 'japan';
  title: string;
  body: string;
  /** lang を書かなければ英語 */
  says: { text: string; ja: string; lang?: string }[];
}

export interface Scene {
  id: string;
  course: CourseId;
  title: string;
  titleEn: string;
  goal: string;
  art: string;
  words: Word[];
  listen: ListenItem[];
  talk: Turn[];
  trace: string[];
  /** 語をならべて作る文 */
  build: { en: string; ja: string }[];
  culture: Culture;
}
