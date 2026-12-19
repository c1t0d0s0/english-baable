import './styles.css';
import { isDay } from './core/day';
import { COURSES, findScene } from './data/scenes';
import { renderCalendar } from './ui/calendar';
import { renderCloset } from './ui/closet';
import { renderDaily } from './ui/daily';
import { renderDebug } from './ui/debug';
import { noRuby } from './ui/dom';
import { renderCourse, renderHome } from './ui/home';
import { renderLesson } from './ui/lesson';
import { renderRoom } from './ui/room';

const app = document.getElementById('app')!;
let cleanup: (() => void) | void;
let first = true;

// #/ … ホーム、#/course/mid … 場面をえらぶ、#/scene/mid-shop … 場面、#/closet … きがえ、#/room … へや、#/calendar … スタンプ
// #/daily/mid … きょうのモコ、#/daily/mid/2026-04-01 … その日の内容の確認 (記録しない)、#/debug … 確認用 (リンクはない)
function route(): void {
  cleanup?.();
  cleanup = undefined;
  const [, page, id, day] = location.hash.split('/');
  const course = page === 'course' || page === 'daily' ? COURSES.find((c) => c.id === id) : undefined;
  const scene = page === 'scene' ? findScene(id) : undefined;
  let title = '';
  if (scene) {
    title = noRuby(scene.title);
    cleanup = renderLesson(app, scene);
  } else if (course && page === 'daily') {
    title = 'きょうのモコ';
    cleanup = renderDaily(app, course.id, isDay(day) ? day : undefined);
  } else if (course) {
    title = noRuby(course.grades);
    cleanup = renderCourse(app, course);
  } else if (page === 'closet') {
    title = 'モコのきがえ';
    renderCloset(app);
  } else if (page === 'room') {
    title = 'モコのへや';
    cleanup = renderRoom(app);
  } else if (page === 'calendar') {
    title = 'スタンプカレンダー';
    renderCalendar(app);
  } else if (page === 'debug') {
    title = 'デバッグ';
    renderDebug(app);
  } else cleanup = renderHome(app);
  document.title = title ? `${title} | Baable` : 'Baable ひつじと話す英語';
  window.scrollTo(0, 0);
  // 画面が変わったことが、読み上げソフトやキーボードの人にも分かるようにする
  if (!first && !scene && page !== 'daily') app.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  first = false;
}

window.addEventListener('hashchange', route);
route();
