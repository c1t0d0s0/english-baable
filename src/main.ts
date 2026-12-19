import './styles.css';
import { COURSES, findScene } from './data/scenes';
import { renderCloset } from './ui/closet';
import { renderDebug } from './ui/debug';
import { noRuby } from './ui/dom';
import { renderCourse, renderHome } from './ui/home';
import { renderLesson } from './ui/lesson';

const app = document.getElementById('app')!;
let cleanup: (() => void) | void;
let first = true;

// #/ … ホーム、#/course/mid … 場面をえらぶ、#/scene/mid-shop … 場面、#/closet … きがえ、#/debug … モコの毛の確認 (リンクはない)
function route(): void {
  cleanup?.();
  cleanup = undefined;
  const [, page, id] = location.hash.split('/');
  const course = page === 'course' ? COURSES.find((c) => c.id === id) : undefined;
  const scene = page === 'scene' ? findScene(id) : undefined;
  let title = '';
  if (scene) {
    title = noRuby(scene.title);
    cleanup = renderLesson(app, scene);
  } else if (course) {
    title = noRuby(course.grades);
    cleanup = renderCourse(app, course);
  } else if (page === 'closet') {
    title = 'モコのきがえ';
    renderCloset(app);
  } else if (page === 'debug') {
    title = 'デバッグ';
    renderDebug(app);
  } else cleanup = renderHome(app);
  document.title = title ? `${title} | Baable` : 'Baable ひつじと話す英語';
  window.scrollTo(0, 0);
  // 画面が変わったことが、読み上げソフトやキーボードの人にも分かるようにする
  if (!first && !scene) app.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  first = false;
}

window.addEventListener('hashchange', route);
route();
