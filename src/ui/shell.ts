/** Progressive enhancement: the original links remain usable without JavaScript. */
const tabs = document.querySelector<HTMLElement>('header > .tabs');

if (tabs) {
  const links = Array.from(tabs.querySelectorAll<HTMLAnchorElement>('a'));
  const current = links.find((link) => link.classList.contains('active'));
  current?.setAttribute('aria-current', 'page');

  const shell = document.createElement('div');
  shell.className = 'site-navigation';
  const brand = document.createElement('a');
  brand.className = 'site-brand';
  brand.href = links[0]?.getAttribute('href') ?? './index.html';
  const mark = document.createElement('span');
  mark.className = 'brand-mark';
  mark.setAttribute('aria-hidden', 'true');
  
  brand.append(mark, 'Neural Lab');
  const menu = document.createElement('details');
  menu.className = 'lab-menu';
  const summary = document.createElement('summary');
  summary.textContent = 'Esplora i laboratori';
  const caption = document.createElement('span');
  caption.className = 'nav-current';
  caption.textContent = current?.textContent ?? '';
  caption.hidden = !current;
  tabs.setAttribute('aria-label', 'Laboratori e percorso');
  tabs.before(shell);
  menu.append(summary, tabs);
  shell.append(brand, caption, menu);

  document.addEventListener('pointerdown', (event) => {
    if (menu.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      summary.focus();
    }
  });
  tabs.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) menu.open = false;
  });
}
