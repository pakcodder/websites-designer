import { topic } from './icons.js';

export function mountPhotos() {
  const grid = document.getElementById('grid');
  if (!grid || grid.dataset.photos) return;
  grid.dataset.photos = '1';
  const pending = {};
  let queue = Promise.resolve(), pauseUntil = 0;
  const wait = ms => new Promise(done => setTimeout(done, ms));
  function list(words, card) {
    const key = 'photos2:' + words;
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved?.length) return Promise.resolve(saved);
    } catch {}
    if (pending[words]) return pending[words];
    // Openverse ki limit hai, is liye naye search ek ek karke jate hain
    const job = queue.then(async () => {
      if (!card.isConnected || Date.now() < pauseUntil) return null;
      const q = new URLSearchParams({ q: words, license: 'cc0,pdm', category: 'photograph', page_size: 20 });
      const res = await fetch('https://api.openverse.org/v1/images/?' + q);
      if (res.status === 429) pauseUntil = Date.now() + 60000;
      if (!res.ok) return null;
      const urls = (await res.json()).results.map(r => r.thumbnail).filter(u => u?.startsWith('https://'));
      try { if (urls.length) localStorage.setItem(key, JSON.stringify(urls)); } catch {}
      return urls;
    }).catch(() => null);
    queue = job.then(urls => urls && wait(3200));
    pending[words] = job.then(urls => { if (!urls) delete pending[words]; return urls || []; });
    return pending[words];
  }
  const hash = s => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);

  async function add(card) {
    const art = card.querySelector('.art');
    const title = card.querySelector('h3').textContent;
    const urls = await list(topic(title, card.dataset.cat).words, card);
    if (!urls.length || !art || art.querySelector('img')) return; // photo na mile to icon rehta hai
    const img = new Image();
    img.alt = '';
    img.onerror = () => img.remove();
    img.src = urls[hash(title) % urls.length];
    art.appendChild(img);
  }
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { seen.unobserve(e.target); add(e.target); }
  }), { rootMargin: '100px' });
  const watch = () => grid.querySelectorAll('.card').forEach(c => { if (!c.querySelector('.art img')) seen.observe(c); });
  new MutationObserver(watch).observe(grid, { childList: true });
  watch();
}
