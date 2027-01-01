import { ic, topic } from './icons.js';

// Search: har lafz title, category aur topic mein dhoonda jata hai
const same = { dukan: 'store shop', dukaan: 'store shop', khana: 'food restaurant', school: 'school student', ghar: 'house property', gari: 'car', gaari: 'car', hospital: 'hospital clinic', doctor: 'doctor clinic', shadi: 'wedding marriage', shaadi: 'wedding marriage', kitab: 'book library', paisa: 'finance money', safar: 'travel tour', website: '', web: '', app: 'app' };
const textOf = i => (i.title + ' ' + i.cat + ' ' + i.text + ' ' + topic(i.title, i.cat).words).toLowerCase();
export function matches(item, q) {
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const all = textOf(item);
  return words.every(w => all.includes(w) || (same[w] || '').split(' ').some(x => x && all.includes(x)));
}

// Search box ke neeche foran nateeje
export function mountSearch(items, categories) {
  const input = document.getElementById('search');
  if (!input || input.dataset.ready) return;
  input.dataset.ready = '1';
  // Upar wale button ka gol progress
  addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    document.documentElement.style.setProperty('--p', max > 0 ? Math.round(scrollY / max * 100) : 0);
  }, { passive: true });
  input.placeholder = 'Project ya category search karein...';
  const panel = document.createElement('div');
  panel.id = 'results';
  panel.hidden = true;
  document.body.appendChild(panel);
  const pages = [['Home', 'home', 'house'], ['Dev Lab', 'lab', 'laptop'], ['Services', 'services', 'wrench'], ['About', 'about', 'users'], ['FAQ', 'faq', 'circle-help'], ['Contact', 'contact', 'mail']];
  const toView = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const close = () => { panel.hidden = true; };
  const type = value => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  };
  function row(icon, title, small, run) {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = ic(icon);
    b.append(Object.assign(document.createElement('span'), { textContent: title }), Object.assign(document.createElement('small'), { textContent: small }));
    b.onclick = () => { close(); input.blur(); run(); };
    panel.appendChild(b);
  }
  function show() {
    const q = input.value.trim().toLowerCase();
    panel.textContent = '';
    if (!q) return close();
    categories.filter(c => c.toLowerCase().includes(q)).slice(0, 3).forEach(c => row(topic('', c).icon, c, 'Category', () => {
      type('');
      close();
      [...document.querySelectorAll('#chips button')].find(b => b.textContent.trim() === c)?.click();
      toView('content');
    }));
    pages.filter(p => p[0].toLowerCase().includes(q)).forEach(([name, id, icon]) => row(icon, name, 'Page', () => toView(id)));
    const found = items.filter(i => matches(i, q));
    // title se milne wale pehle
    found.sort((a, b) => b.title.toLowerCase().includes(q) - a.title.toLowerCase().includes(q));
    found.slice(0, 7).forEach(i => row(topic(i.title, i.cat).icon, i.title, i.cat, () => {
      type(i.title);
      close();
      setTimeout(() => {
        toView('content');
        [...document.querySelectorAll('#grid .card')].find(c => c.dataset.cat === i.cat && c.querySelector('h3').textContent === i.title)?.querySelector('.open').click();
      }, 60);
    }));
    if (found.length) row('search', 'Tamam ' + found.length + ' projects dekhein', 'Enter', () => toView('content'));
    if (!panel.children.length) panel.append(Object.assign(document.createElement('p'), { textContent: '"' + q + '" nahi mila. Koi aur lafz likhein.' }));
    const r = input.getBoundingClientRect();
    panel.style.top = r.bottom + 6 + 'px';
    panel.style.left = Math.max(8, Math.min(r.left, innerWidth - 348)) + 'px';
    panel.style.width = Math.min(Math.max(r.width, 340), innerWidth - 16) + 'px';
    panel.hidden = false;
  }
  input.addEventListener('input', e => { if (e.isTrusted) show(); });
  input.addEventListener('focus', show);
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    if (e.key === 'Enter') { close(); input.blur(); toView('content'); }
    if (e.key === 'ArrowDown') { e.preventDefault(); panel.querySelector('button')?.focus(); }
  });
  panel.addEventListener('keydown', e => {
    if (e.key === 'Escape') { input.focus(); close(); }
    const step = { ArrowDown: 'nextElementSibling', ArrowUp: 'previousElementSibling' }[e.key];
    if (step) { e.preventDefault(); (document.activeElement[step] || input).focus(); }
  });
  document.addEventListener('pointerdown', e => { if (e.target !== input && !panel.contains(e.target)) close(); });
}
