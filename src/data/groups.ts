import type { CourseId } from './types';

/** 「なかまはずれ」と「モコをさがせ」で使う、単語のなかま。同じコースの中では、どちらにも入る単語を書かない */
export interface Group {
  course: CourseId;
  en: string;
  ja: string;
  words: string[];
  /** 「〜のうしろ」と言える、形のあるもの */
  hide?: boolean;
}

const g = (course: CourseId, en: string, ja: string, words: string, hide = false): Group => ({ course, en, ja, words: words.split(', '), hide });

export const GROUPS: Group[] = [
  g('low', 'animals', 'どうぶつ', 'sheep, cat, dog, rabbit, bear, lion, pig, frog, monkey, elephant, panda, mouse', true),
  g('low', 'colors', 'いろ', 'red, blue, yellow, green, pink, white, black, purple, brown'),
  g('low', 'fruits', 'くだもの', 'apple, banana, strawberry, grapes, melon, peach, lemon', true),
  g('low', 'toys', 'おもちゃ', 'ball, kite, blocks, doll, puzzle', true),
  g('low', 'actions', 'からだの うごき', 'walk, run, jump, sit down, stand up, clap'),
  g('mid', 'vegetables', '野菜(やさい)', 'carrot, potato, onion, corn, cucumber, cabbage, eggplant, pumpkin', true),
  g('mid', 'dishes', '料理(りょうり)', 'pizza, hamburger, spaghetti, curry, sandwich, soup, sushi', true),
  g('mid', 'feelings', '気持(きも)ちや体(からだ)の様子(ようす)', 'happy, sad, angry, tired, sleepy, hungry, thirsty, surprised, scared'),
  g('mid', 'school things', '学校(がっこう)で使(つか)う物(もの)', 'pencil, pen, ruler, notebook, bag', true),
  g('mid', 'school rooms', '学校(がっこう)の部屋(へや)', "classroom, music room, science room, art room, library, nurse's office"),
  g('mid', 'days', '曜日(ようび)', 'Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday'),
  g('mid', 'numbers', '数(かず)', 'one, two, three, four, five, six, seven, eight, nine, ten'),
  g('high', 'sports', 'スポーツ', 'baseball, soccer, tennis, basketball, badminton, table tennis'),
  g('high', 'instruments', '楽器(がっき)', 'piano, guitar, violin', true),
  g('high', 'seasons', '季節(きせつ)', 'spring, summer, fall, winter'),
  g('high', 'countries', '国(くに)', 'Australia, America, Brazil, Canada, China, Egypt, France, India, Italy, Kenya, Finland'),
  g('high', 'tastes', '味(あじ)', 'sweet, spicy, salty, sour'),
  g('high', 'places in town', '町(まち)の中(なか)の場所(ばしょ)', 'station, hospital, post office, police station, fire station, bank, hotel, museum', true),
  g('high', 'foods', '食(た)べ物(もの)', 'steak, fried chicken, hot dog, pancakes, rice ball, popcorn', true),
];
