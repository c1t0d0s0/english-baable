import { HIGH } from './high';
import { LOW } from './low';
import { MID } from './mid';
import type { CourseId, Scene } from './types';

export const SCENES: Scene[] = [...LOW, ...MID, ...HIGH];

export interface Course {
  id: CourseId;
  grades: string;
  name: string;
  about: string;
  scenes: Scene[];
}

export const COURSES: Course[] = [
  { id: 'low', grades: '1・2ねんせい', name: 'きいて あそぼう', about: 'モコの こえを きいて、えを えらぼう', scenes: LOW },
  { id: 'mid', grades: '3・4年生(ねんせい)', name: 'やりとりしよう', about: '買(か)い物(もの)や約束(やくそく)を英語(えいご)で', scenes: MID },
  { id: 'high', grades: '5・6年生(ねんせい)', name: '伝(つた)え合(あ)おう', about: '自分(じぶん)のことや行(い)きたい国(くに)を英語(えいご)で', scenes: HIGH },
];

export const findScene = (id: string) => SCENES.find((s) => s.id === id);
