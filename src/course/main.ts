import '../style.css';
import { animate } from 'motion/mini';
import { CHAPTERS } from './lessons';
import { loadDone, saveDone } from './progress';
import { mountHero } from './hero';

const lessons = CHAPTERS.flatMap((chapter) => chapter.lessons);
const validIds = new Set(lessons.map((lesson) => lesson.id));
const done = new Set([...loadDone()].filter((id) => validIds.has(id)));
const total = lessons.length;
const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const search = $<HTMLInputElement>('#lesson-search');
const chapterFilter = $<HTMLSelectElement>('#chapter-filter');
const statusFilter = $<HTMLSelectElement>('#status-filter');
const sections: HTMLElement[] = [];
const cards: { card: HTMLElement; id: string; chapter: number; text: string }[] = [];

function updateProgress(): void {
  $('#progress-text').textContent = `${done.size} di ${total} lezioni fatte`;
  $<HTMLDivElement>('#progress-fill').style.width = `${(done.size / total) * 100}%`;
  $('.progress-bar').setAttribute('aria-valuenow', String(done.size));
  $('.progress-bar').setAttribute('aria-valuemax', String(total));
  const next = lessons.find((lesson) => !done.has(lesson.id));
  const resume = $<HTMLAnchorElement>('#resume-lesson');
  resume.href = next ? `./${next.page}` : '#chapters';
  resume.textContent = next ? (done.size ? 'Riprendi il percorso' : 'Inizia il percorso') : 'Rivedi le lezioni';
}

const normalize = (value: string): string => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

function filterLessons(): void {
  const query = normalize(search.value);
  const chapter = chapterFilter.value;
  const status = statusFilter.value;
  const visible = new Set<number>();
  let count = 0;
  for (const { card, id, chapter: ci, text } of cards) {
    const matches = text.includes(query) && (chapter === 'all' || chapter === String(ci))
      && (status === 'all' || (status === 'done' ? done.has(id) : !done.has(id)));
    card.hidden = !matches;
    if (matches) { count++; visible.add(ci); }
  }
  sections.forEach((section, ci) => { section.hidden = !visible.has(ci); });
  $('#results-count').textContent = `${count} di ${total} lezioni`;
  $('#no-results').hidden = count !== 0;
}

const el = (tag: string, cls: string, text = ''): HTMLElement => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};

let n = 0;
const root = $('#chapters');
CHAPTERS.forEach((chapter, ci) => {
  chapterFilter.add(new Option(chapter.title, String(ci)));
  const sec = el('section', 'chapter');
  sections.push(sec);
  sec.style.setProperty('--chapter-accent', ['#2563eb', '#8051c9', '#087f87', '#b45309', '#6554c0', '#0d7954'][ci % 6]);
  sec.append(el('h2', 'chapter-title', `Capitolo ${ci + 1}. ${chapter.title}`), el('p', 'chapter-intro', chapter.intro));
  const grid = el('div', 'lessons');
  for (const lesson of chapter.lessons) {
    n++;
    const card = el('article', 'lesson');
    card.classList.toggle('done', done.has(lesson.id));
    const head = el('div', 'lesson-head');
    head.append(el('span', 'lesson-num', String(n).padStart(2, '0')), el('h3', '', lesson.title));
    const learn = el('p', 'lesson-learn', lesson.learn);
    const exercises = document.createElement('details');
    exercises.className = 'lesson-exercises';
    const ol = el('ol', 'lesson-try');
    for (const t of lesson.tryIt) ol.appendChild(el('li', '', t));
    exercises.append(el('summary', '', `Prova · ${lesson.tryIt.length} esercizi`), ol);
    const q = document.createElement('details');
    q.className = 'lesson-q';
    q.append(el('summary', '', lesson.question), el('p', '', lesson.answer));
    const foot = el('div', 'lesson-foot');
    const link = document.createElement('a');
    link.className = 'lesson-open';
    link.href = `./${lesson.page}`;
    link.textContent = 'Apri la lezione';
    const label = document.createElement('label');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = done.has(lesson.id);
    cb.setAttribute('aria-label', `Segna come fatta: ${lesson.title}`);
    cb.onchange = () => {
      if (cb.checked) done.add(lesson.id);
      else done.delete(lesson.id);
      card.classList.toggle('done', cb.checked);
      updateProgress();
      saveDone(done);
      if (statusFilter.value !== 'all') {
        filterLessons();
        // Keep keyboard focus in the filter controls if the updated card is now hidden.
        if (card.hidden) statusFilter.focus();
      }
    };
    label.append(cb, ' Fatta');
    foot.append(link, label);
    card.append(head, learn, exercises, q, foot);
    grid.appendChild(card);
    cards.push({ card, id: lesson.id, chapter: ci, text: normalize([chapter.title, lesson.title, lesson.learn, ...lesson.tryIt, lesson.question].join(' ')) });
  }
  sec.appendChild(grid);
  root.appendChild(sec);
});
search.addEventListener('input', filterLessons);
chapterFilter.addEventListener('change', filterLessons);
statusFilter.addEventListener('change', filterLessons);
updateProgress();
filterLessons();
mountHero($<HTMLCanvasElement>('#hero-network'));

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!motion.matches && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  root.addEventListener('pointermove', (event) => {
    const card = event.target instanceof Element ? event.target.closest<HTMLElement>('.lesson') : null;
    if (!card || motion.matches) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  });
}

if (!motion.matches && 'IntersectionObserver' in window && typeof Element.prototype.animate === 'function') {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!motion.matches) animate(
        entry.target as HTMLElement,
        { opacity: [.7, 1], transform: ['translateY(12px)', 'translateY(0)'] },
        { duration: .42, ease: [.2, .8, .2, 1] },
      );
    }
  }, { threshold: .12 });
  cards.forEach(({ card }) => observer.observe(card));
}
