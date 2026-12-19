/**
 * なぞり書き用の文字。1 画ずつの線で、書き順にならべてある。
 * 四線は y = 0 (いちばん上) / 30 / 60 (基準の線) / 90 (いちばん下)。
 */
export interface Letter {
  width: number;
  strokes: string[];
}

const bowlRight = 'M3 44C3 36 7 30 14 30C21 30 25 37 25 45C25 53 21 60 14 60C7 60 3 54 3 46';
const bowlLeft = 'M23 44C23 36 19 30 12 30C5 30 1 37 1 45C1 53 5 60 12 60C19 60 23 54 23 46';
const hump = 'M3 42C4 34 8 30 13 30C19 30 22 34 22 41V60';
const bigO = 'M22 0C9 0 2 13 2 30C2 47 9 60 22 60C35 60 42 47 42 30C42 13 35 0 22 0';

export const LETTERS: Record<string, Letter> = {
  a: { width: 26, strokes: [bowlLeft, 'M23 31V60'] },
  b: { width: 26, strokes: ['M3 0V60', bowlRight] },
  c: { width: 24, strokes: ['M22 36C19 31 15 30 13 30C6 30 2 37 2 45C2 53 6 60 13 60C17 60 20 58 22 54'] },
  d: { width: 26, strokes: [bowlLeft, 'M23 0V60'] },
  e: { width: 25, strokes: ['M2 45H23C23 36 19 30 13 30C6 30 2 37 2 45C2 53 6 60 13 60C17 60 20 58 22 54'] },
  f: { width: 18, strokes: ['M17 4C15 0 8 0 8 10V60', 'M1 30H16'] },
  g: { width: 26, strokes: [bowlLeft, 'M23 31V78C23 87 18 90 12 90C7 90 4 88 2 84'] },
  h: { width: 24, strokes: ['M3 0V60', hump] },
  i: { width: 6, strokes: ['M3 31V60', 'M3 17V18.5'] },
  j: { width: 12, strokes: ['M9 31V80C9 88 6 90 1 89', 'M9 17V18.5'] },
  k: { width: 22, strokes: ['M3 0V60', 'M19 31L3 48', 'M9 43L20 60'] },
  l: { width: 6, strokes: ['M3 0V60'] },
  m: { width: 38, strokes: ['M3 31V60', 'M3 40C4 33 7 30 11 30C16 30 19 33 19 40V60', 'M19 40C20 33 23 30 27 30C32 30 35 33 35 40V60'] },
  n: { width: 24, strokes: ['M3 31V60', hump] },
  o: { width: 26, strokes: ['M13 30C6 30 2 37 2 45C2 53 6 60 13 60C20 60 24 53 24 45C24 37 20 30 13 30'] },
  p: { width: 26, strokes: ['M3 31V90', bowlRight] },
  q: { width: 26, strokes: [bowlLeft, 'M23 31V90'] },
  r: { width: 17, strokes: ['M3 31V60', 'M3 42C4 34 9 30 15 31'] },
  s: { width: 21, strokes: ['M19 35C17 31 14 30 10 30C5 30 3 33 3 37C3 47 19 42 19 52C19 57 15 60 10 60C6 60 3 58 1 55'] },
  t: { width: 18, strokes: ['M8 12V52C8 58 11 60 16 59', 'M1 30H16'] },
  u: { width: 24, strokes: ['M3 31V49C3 56 6 60 11 60C17 60 21 56 21 48', 'M21 31V60'] },
  v: { width: 22, strokes: ['M1 31L11 60L21 31'] },
  w: { width: 32, strokes: ['M1 31L9 60L16 36L23 60L31 31'] },
  x: { width: 21, strokes: ['M2 31L19 60', 'M19 31L2 60'] },
  y: { width: 22, strokes: ['M2 31L12 57', 'M20 31L2 90'] },
  z: { width: 20, strokes: ['M2 31H18L2 60H19'] },
  A: { width: 40, strokes: ['M20 0L2 60', 'M20 0L38 60', 'M8 40H32'] },
  B: { width: 34, strokes: ['M4 0V60', 'M4 0H15C31 0 31 28 15 28H4', 'M4 28H17C35 28 35 60 17 60H4'] },
  C: { width: 40, strokes: ['M37 12C33 4 27 0 21 0C9 0 2 13 2 30C2 47 9 60 21 60C28 60 34 56 37 48'] },
  D: { width: 40, strokes: ['M4 0V60', 'M4 0H14C46 0 46 60 14 60H4'] },
  E: { width: 32, strokes: ['M4 0V60', 'M4 0H30', 'M4 29H27', 'M4 60H30'] },
  F: { width: 30, strokes: ['M4 0V60', 'M4 0H29', 'M4 29H26'] },
  G: { width: 40, strokes: ['M37 12C33 4 27 0 21 0C9 0 2 13 2 30C2 47 9 60 21 60C31 60 38 52 38 34H24'] },
  H: { width: 38, strokes: ['M4 0V60', 'M34 0V60', 'M4 29H34'] },
  I: { width: 6, strokes: ['M3 0V60'] },
  J: { width: 26, strokes: ['M22 0V44C22 64 2 64 2 46'] },
  K: { width: 34, strokes: ['M4 0V60', 'M31 0L4 34', 'M13 25L32 60'] },
  L: { width: 30, strokes: ['M4 0V60H28'] },
  M: { width: 44, strokes: ['M4 0V60', 'M4 0L22 44L40 0V60'] },
  N: { width: 38, strokes: ['M4 0V60', 'M4 0L34 60V0'] },
  O: { width: 44, strokes: [bigO] },
  P: { width: 32, strokes: ['M4 0V60', 'M4 0H16C34 0 34 32 16 32H4'] },
  Q: { width: 44, strokes: [bigO, 'M28 44L42 62'] },
  R: { width: 34, strokes: ['M4 0V60', 'M4 0H16C34 0 34 32 16 32H4', 'M16 32L31 60'] },
  S: { width: 32, strokes: ['M29 10C26 3 21 0 15 0C8 0 4 5 4 13C4 33 30 24 30 45C30 54 24 60 16 60C9 60 4 56 2 49'] },
  T: { width: 36, strokes: ['M18 0V60', 'M2 0H34'] },
  U: { width: 36, strokes: ['M4 0V40C4 66 32 66 32 40V0'] },
  V: { width: 38, strokes: ['M2 0L19 60L36 0'] },
  W: { width: 48, strokes: ['M2 0L13 60L24 8L35 60L46 0'] },
  X: { width: 36, strokes: ['M3 0L33 60', 'M33 0L3 60'] },
  Y: { width: 36, strokes: ['M2 0L18 30', 'M34 0L18 30V60'] },
  Z: { width: 36, strokes: ['M3 0H31L3 60H33'] },
};
