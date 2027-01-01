import { useEffect, useState } from 'react';
import Slider from './Slider.jsx';
import Auth from './Auth.jsx';
import Profile from './Profile.jsx';
import Modal from './Modal.jsx';
import Footer from './Footer.jsx';
import Lab from './Lab.jsx';
import Ic from './Ic.jsx';
import { matches, mountSearch } from './search.js';
import { topic } from './icons.js';
import { mountPhotos } from './photos.js';
import { Services, About } from './Sections.jsx';
import { categories, items, gradient } from './data.js';
import { load, save, jump, api } from './store.js';

const names = Object.keys(categories);
const pages = ['Home', 'Services', 'About', 'FAQ', 'Contact'];
const pageIcons = ['house', 'wrench', 'users', 'circle-help', 'mail'];

export default function App() {
  const [user, setUser] = useState(null);
  const [likes, setLikes] = useState(() => load('likes', []));
  const [dark, setDark] = useState(() => load('neon', true));
  const [current, setCurrent] = useState('All');
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(24);
  const [menu, setMenu] = useState(false);
  const [auth, setAuth] = useState(null);
  const [profile, setProfile] = useState(false);
  const [detail, setDetail] = useState(null);
  const [cmd, setCmd] = useState(false);
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');
  const [note, setNote] = useState('');
  const [scroll, setScroll] = useState({ pct: 0, top: false });

  useEffect(() => { api('me').then(d => setUser(d.user)).catch(() => {}); }, []);

  async function logout() {
    try { await api('logout', {}); setUser(null); setNote('Logout ho gaye'); }
    catch (e) { setNote(e.message); }
  }

  async function sendOrder(e) {
    e.preventDefault();
    const form = e.target;
    try {
      await api('orders', Object.fromEntries(new FormData(form)));
      form.reset();
      setMessage('');
      setNote('✅ Aap ki request mil gayi');
    } catch (err) {
      setNote(err.message);
    }
  }
  useEffect(() => save('likes', likes), [likes]);
  useEffect(() => mountPhotos(), []);
  useEffect(() => mountSearch(items, names), []);
  useEffect(() => { document.body.classList.toggle('dark', dark); save('neon', dark); }, [dark]);

  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(''), 2500);
    return () => clearTimeout(t);
  }, [note]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setScroll({ pct: max ? scrollY / max * 100 : 0, top: scrollY > 500 });
    };
    const onKey = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) {
        e.preventDefault();
        setQuery('');
        setCmd(true);
      }
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('keydown', onKey);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('keydown', onKey); };
  }, []);

  const count = n => (n === 'All' ? items.length : items.filter(i => (n === 'Favorites' ? likes.includes(i.id) : i.cat === n)).length);
  const q = search.trim().toLowerCase();
  // search hamesha sari categories mein hoti hai
  const list = items.filter(i => q ? matches(i, q) : current === 'All' || (current === 'Favorites' ? likes.includes(i.id) : i.cat === current));

  const pick = n => { setCurrent(n); setLimit(24); setMenu(false); jump('content'); };
  const like = id => setLikes(likes.includes(id) ? likes.filter(x => x !== id) : [...likes, id]);

  const commands = [
    ...pages.map(p => ({ name: '➜ ' + p, run: () => jump(p.toLowerCase()) })),
    ...names.map(n => ({ name: n, run: () => pick(n) }))
  ].filter(c => c.name.toLowerCase().includes(query.trim().toLowerCase()));
  const run = c => { setCmd(false); setTimeout(c.run); };

  return (
    <>
      <div className="floor" aria-hidden="true" />
      <div id="progress" style={{ width: scroll.pct + '%' }} />

      <header className="topbar">
        <button id="burger" className="icon-btn" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}><Ic n="menu" /></button>
        <a href="#home" className="logo"><b>&lt;/&gt;</b> Pak<span>Codder</span></a>
        <input type="search" id="search" placeholder="Search..." aria-label="Search" value={search} onChange={e => { setSearch(e.target.value); setLimit(24); }} />
        <div className="actions">
          <button id="cmdBtn" className="icon-btn" onClick={() => { setQuery(''); setCmd(true); }} aria-label="Command menu" title="Ctrl+K"><Ic n="command" /></button>
          <button id="theme" className="icon-btn" onClick={() => setDark(!dark)} aria-label="Theme badlein"><Ic n="sun-moon" /></button>
          {user ? (
            <div id="member">
              <button id="avatar" className="avatar" onClick={() => setProfile(true)} aria-label="Profile kholein">{user.name[0].toUpperCase()}</button>
              <button id="logout" className="btn ghost" onClick={logout}>Logout</button>
            </div>
          ) : (
            <div id="guest">
              <button className="btn ghost" data-auth="login" onClick={() => setAuth('login')}>Login</button>
              <button className="btn primary" data-auth="signup" onClick={() => setAuth('signup')}>Sign Up</button>
            </div>
          )}
        </div>
      </header>

      <aside id="sidebar" className={menu ? 'show' : ''}>
        <h3>Menu</h3>
        <nav className="links"><a href="#lab" onClick={() => setMenu(false)}><Ic n="laptop" />Dev Lab</a>{pages.map((p, n) => <a key={p} href={'#' + p.toLowerCase()} onClick={() => setMenu(false)}><Ic n={pageIcons[n]} />{p}</a>)}</nav>
        <h3>Project Categories</h3>
        <nav id="categories">
          {['All', ...names, 'Favorites'].map(n => (
            <button key={n} className={n === current ? 'active' : ''} onClick={() => pick(n)}>
              <span><Ic n={n === 'All' ? 'layout-grid' : n === 'Favorites' ? 'heart' : categories[n]} />{n}</span><small>{count(n)}</small>
            </button>
          ))}
        </nav>
      </aside>
      <div id="shade" className={menu ? 'show' : ''} onClick={() => setMenu(false)} />

      <main id="home">
        <Slider name={user?.name} />
        <section className="stats">
          <div><strong>{items.length}</strong><span>Project types</span></div>
          <div><strong>{names.length}</strong><span>Categories</span></div>
          <div><strong>6</strong><span>Services</span></div>
        </section>
        <Lab />
        <Services />

        <section id="content">
          <h2 id="heading">{q ? `Search: ${q} (${list.length})` : current}</h2>
          <div id="chips">
            {['All', ...names].map(n => <button key={n} className={n === current ? 'active' : ''} onClick={() => pick(n)}><Ic n={categories[n] || 'layout-grid'} />{n}</button>)}
          </div>
          <div id="grid">
            {list.slice(0, limit).map(i => (
              <article className="card" key={i.id} data-cat={i.cat}>
                <button className="open" onClick={() => setDetail(i)}>
                  <div className="art" style={{ background: gradient(i.cat) }}><Ic cls="medal" n={topic(i.title, i.cat).icon} /></div>
                  <h3>{i.title}</h3><p>{i.text}</p>
                </button>
                <button className={'like' + (likes.includes(i.id) ? ' on' : '')} onClick={() => like(i.id)} aria-label="Favorite"><Ic n="heart" /></button>
              </article>
            ))}
          </div>
          {list.length === 0 && <p id="empty">Kuch nahi mila.</p>}
          {list.length > limit && <p className="more"><button id="more" className="btn primary" onClick={() => setLimit(limit + 24)}>Aur dikhayein</button></p>}
        </section>

        <About />

        <section id="contact" className="block">
          <h2>Contact Us</h2>
          <form id="contactForm" onSubmit={sendOrder}>
            <input name="name" placeholder="Aap ka naam" maxLength={50} required />
            <input name="email" type="email" placeholder="Email" required />
            <input name="phone" type="tel" placeholder="Phone / WhatsApp (marzi se)" maxLength={20} />
            <textarea name="message" maxLength={2000} rows="5" placeholder="Apne project ke baare mein likhein" required value={message} onChange={e => setMessage(e.target.value)} />
            <button className="btn primary">Project request bhejein</button>
          </form>
        </section>

        <Footer />
      </main>

      {scroll.top && <button id="toTop" className="show" onClick={() => scrollTo(0, 0)} aria-label="Upar jayein" title="Upar jayein"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11l6-6 6 6M6 18l6-6 6 6"/></svg></button>}

      {auth && <Auth start={auth} onClose={() => setAuth(null)} onSignIn={u => { setUser(u); setAuth(null); setNote('Khush aamdeed, ' + u.name); }} />}
      {profile && user && <Profile user={user} setUser={setUser} onClose={() => setProfile(false)} toast={setNote} />}

      {detail && (
        <Modal id="detail" onClose={() => setDetail(null)}>
          <div className="art" style={{ background: gradient(detail.cat) }}><Ic cls="medal" n={topic(detail.title, detail.cat).icon} /></div>
          <h2>{detail.title}</h2>
          <p>{detail.text} Features aap ki zaroorat ke mutabiq badle ja sakte hain.</p>
          <p><button className="btn primary" id="order" onClick={() => { setMessage('Mujhe yeh project banwana hai: ' + detail.title); setDetail(null); setTimeout(() => jump('contact')); }}>Yeh project order karein</button></p>
        </Modal>
      )}

      {cmd && (
        <Modal id="cmd" onClose={() => setCmd(false)}>
          <input id="cmdInput" autoFocus placeholder="Command likhein..." aria-label="Command" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && commands[0]) run(commands[0]); }} />
          <div id="cmdList">{commands.map(c => <button key={c.name} onClick={() => run(c)}>{c.name}</button>)}</div>
        </Modal>
      )}

      <div id="toast" className={note ? 'show' : ''} role="status">{note}</div>
    </>
  );
}
