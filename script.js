const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// localStorage mehfooz tareeqe se
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

// ===== DATA: yahan apni categories aur cards badlein =====
const categories = { Business: '🏢', 'Online Store': '🛒', Education: '🎓', Portfolio: '🧑‍💼', 'Web Apps': '⚙️', Restaurant: '🍽️' };
const items = [
  ['Business', 'Company Website', 'Services, about aur contact pages.'],
  ['Business', 'Landing Page', 'Product ya offer ke liye ek zabardast page.'],
  ['Online Store', 'E-commerce Store', 'Products, cart aur orders.'],
  ['Online Store', 'Admin Panel', 'Products aur orders sambhalne ka dashboard.'],
  ['Education', 'School Website', 'Admission, notices aur gallery.'],
  ['Education', 'Student Management System', 'Students, fees aur attendance ka record.'],
  ['Portfolio', 'Personal Portfolio', 'Apna kaam aur CV dikhayein.'],
  ['Portfolio', 'Photography Gallery', 'Tasveeron ke liye khoobsurat gallery.'],
  ['Web Apps', 'Video Website', 'Videos, categories aur login.'],
  ['Web Apps', 'Booking System', 'Online appointment aur booking.'],
  ['Restaurant', 'Restaurant Website', 'Menu, location aur rabta.'],
  ['Restaurant', 'Food Ordering App', 'Online khana order karne ka system.']
].map(([cat, title, text], id) => ({ id, cat, title, text }));
const colors = { Business: '#067a4f,#0b7285', 'Online Store': '#e8590c,#fcc419', Education: '#1c7ed6,#22b8cf', Portfolio: '#5f3dc4,#cc5de8', 'Web Apps': '#3b2f9e,#4c6ef5', Restaurant: '#c92a2a,#ff8787' };
const gradient = c => `linear-gradient(135deg,${colors[c]})`;

let current = 'All';
let likes = load('likes', []);

function toast(msg) {
  const t = $('#toast');
  (document.querySelector('dialog[open]') || document.body).appendChild(t);
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 2200);
}

// ===== Sidebar =====
function setSidebar(open) {
  $('#sidebar').classList.toggle('show', open);
  $('#shade').classList.toggle('show', open);
  $('#burger').setAttribute('aria-expanded', open);
}
$('#burger').onclick = () => setSidebar(!$('#sidebar').classList.contains('show'));
$('#shade').onclick = () => setSidebar(false);

function drawCategories() {
  const nav = $('#categories');
  nav.textContent = '';
  [['All', '🏠'], ...Object.entries(categories), ['Favorites', '❤️']].forEach(([name, icon]) => {
    const count = items.filter(i => name === 'All' || (name === 'Favorites' ? likes.includes(i.id) : i.cat === name)).length;
    const b = document.createElement('button');
    b.className = name === current ? 'active' : '';
    b.innerHTML = `<span>${icon} ${name}</span><small>${count}</small>`;
    b.onclick = () => { current = name; setSidebar(false); drawCategories(); drawCards(); $('#content').scrollIntoView(); };
    nav.appendChild(b);
  });
}

// ===== Cards =====
function drawCards() {
  const q = $('#search').value.trim().toLowerCase();
  const list = items.filter(i =>
    (current === 'All' || (current === 'Favorites' ? likes.includes(i.id) : i.cat === current)) &&
    (i.title + i.text).toLowerCase().includes(q));
  const grid = $('#grid');
  grid.textContent = '';
  list.forEach((i, n) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.style.animationDelay = n * 0.05 + 's';
    card.innerHTML = `<button class="open"><div class="art" style="background:${gradient(i.cat)}">${categories[i.cat]}</div><h3>${i.title}</h3><p>${i.text}</p></button>
      <button class="like" aria-label="Favorite">${likes.includes(i.id) ? '♥' : '♡'}</button>`;
    card.querySelector('.open').onclick = () => {
      $('#dArt').textContent = categories[i.cat];
      $('#dArt').style.background = gradient(i.cat);
      $('#dTitle').textContent = i.title;
      $('#dText').textContent = i.text + ' Features aap ki zaroorat ke mutabiq badle ja sakte hain.';
      $('#order').onclick = () => {
        $('#detail').close();
        $('#contactForm').elements.m.value = 'Mujhe yeh project banwana hai: ' + i.title;
      };
      $('#detail').showModal();
    };
    card.querySelector('.like').onclick = () => {
      likes = likes.includes(i.id) ? likes.filter(x => x !== i.id) : [...likes, i.id];
      save('likes', likes);
      drawCategories();
      drawCards();
    };
    grid.appendChild(card);
  });
  $('#heading').textContent = current;
  $('#empty').hidden = list.length > 0;
}
$('#search').oninput = drawCards;

// ===== Slider =====
let slide = 0, timer;
const total = $$('.slide').length;
function goTo(n) {
  slide = (n + total) % total;
  $('#slides').style.transform = `translateX(-${slide * 100}%)`;
  $$('.slide').forEach((s, i) => (s.inert = i !== slide));
  $$('#dots button').forEach((d, i) => d.classList.toggle('active', i === slide));
  clearInterval(timer);
  timer = setInterval(() => goTo(slide + 1), 5000);
}
for (let i = 0; i < total; i++) {
  const d = document.createElement('button');
  d.setAttribute('aria-label', 'Slide ' + (i + 1));
  d.onclick = () => goTo(i);
  $('#dots').appendChild(d);
}
$('.prev').onclick = () => goTo(slide - 1);
$('.next').onclick = () => goTo(slide + 1);
let startX = 0; // mobile par swipe
$('.slider').addEventListener('touchstart', e => (startX = e.touches[0].clientX), { passive: true });
$('.slider').addEventListener('touchend', e => {
  const diff = e.changedTouches[0].clientX - startX;
  if (Math.abs(diff) > 50) goTo(slide + (diff < 0 ? 1 : -1));
});

// ===== Login / Sign Up (DEMO: data sirf isi browser mein) =====
let mode = 'login';
const form = $('#authForm');

async function hash(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function setMode(m) {
  mode = m;
  const signup = m === 'signup';
  form.reset();
  showPassword(false);
  $('#authTitle').textContent = signup ? 'Sign Up' : 'Login';
  form.elements.name.hidden = form.elements.confirm.hidden = $('#strength').hidden = !signup;
  $('#switch').textContent = signup ? 'Account hai? Login karein' : 'Account nahi? Sign Up karein';
  $('#authError').textContent = '';
  $('#strength i').style.width = '0';
}
// Password dikhana / chhupana
function showPassword(on) {
  form.elements.password.type = form.elements.confirm.type = on ? 'text' : 'password';
}
$('#showPass').onchange = e => showPassword(e.target.checked);

$$('[data-auth]').forEach(b => (b.onclick = () => { setMode(b.dataset.auth); $('#authBox').showModal(); }));
$('#switch').onclick = () => setMode(mode === 'login' ? 'signup' : 'login');

form.elements.password.oninput = e => {
  const p = e.target.value;
  const score = [p.length >= 8, /[A-Z]/.test(p), /\d/.test(p), /[^A-Za-z0-9]/.test(p)].filter(Boolean).length;
  const bar = $('#strength i');
  bar.style.width = score * 25 + '%';
  bar.style.background = ['#e5484d', '#e5484d', '#f59f00', '#94d82d', '#2f9e44'][score];
};

form.onsubmit = async e => {
  e.preventDefault();
  const f = form.elements;
  const name = f.name.value.trim(), email = f.email.value.trim().toLowerCase(), pass = f.password.value;
  const error = msg => ($('#authError').textContent = msg);
  const users = load('users', []);
  if (!/^\S+@\S+\.\S+$/.test(email)) return error('Email theek likhein');
  if (pass.length < 8) return error('Password kam az kam 8 huroof ka ho');
  if (mode === 'signup') {
    if (!name) return error('Naam likhein');
    if (pass !== f.confirm.value) return error('Password match nahi karte');
    if (users.some(u => u.email === email)) return error('Yeh email pehle se maujood hai');
    const user = { name, email, pass: await hash(email + pass) };
    save('users', [...users, user]);
    signIn(user);
  } else {
    const h = await hash(email + pass);
    const user = users.find(u => u.email === email && u.pass === h);
    if (!user) return error('Email ya password ghalat hai');
    signIn(user);
  }
  $('#authBox').close();
};

function showUser() {
  let user = load('session', null);
  if (!user?.email) user = null;
  $('#guest').hidden = !!user;
  $('#member').hidden = !user;
  $('#welcome').textContent = user ? `Salam, ${user.name}!` : 'PakCodder mein khush aamdeed';
  if (user) $('#avatar').textContent = user.name[0].toUpperCase();
}
function signIn(u) { save('session', { name: u.name, email: u.email }); showUser(); toast('Khush aamdeed, ' + u.name); }
$('#logout').onclick = () => { save('session', null); showUser(); toast('Logout ho gaye'); };

// ===== Profile =====
const profile = $('#profile');
const profileError = msg => ($('#pError').textContent = msg);

function showProfilePassword(on) {
  profile.querySelectorAll('input[name=current], input[name=next], input[name=confirm]')
    .forEach(x => (x.type = on ? 'text' : 'password'));
}
$('#showProfilePass').onchange = e => showProfilePassword(e.target.checked);

function fillProfile() {
  const s = load('session', null);
  $('#pName').textContent = s.name;
  $('#pEmail').textContent = s.email;
}

$('#avatar').onclick = () => {
  profile.querySelectorAll('form').forEach(f => f.reset());
  profile.querySelectorAll('details').forEach(d => (d.open = false));
  $('#showProfilePass').checked = false;
  showProfilePassword(false);
  profileError('');
  fillProfile();
  profile.showModal();
};

// Maujooda password sahi ho to user wapas deta hai
async function checkPassword(pass) {
  const email = load('session', null)?.email;
  const users = load('users', []);
  const h = await hash(email + pass);
  const user = users.find(u => u.email === email && u.pass === h);
  if (!user) profileError('Maujooda password ghalat hai');
  return { users, user };
}

$('#emailForm').onsubmit = async e => {
  e.preventDefault();
  profileError('');
  const form = e.target;
  const email = form.elements.email.value.trim().toLowerCase();
  const pass = form.elements.current.value;
  if (!/^\S+@\S+\.\S+$/.test(email)) return profileError('Email theek likhein');
  const { users, user } = await checkPassword(pass);
  if (!user) return;
  if (users.some(u => u.email === email)) return profileError('Yeh email pehle se istemal mein hai');
  user.email = email;
  user.pass = await hash(email + pass); // hash mein email shamil hai
  save('users', users);
  save('session', { name: user.name, email });
  form.reset();
  fillProfile();
  toast('Email badal gayi');
};

$('#passForm').onsubmit = async e => {
  e.preventDefault();
  profileError('');
  const form = e.target;
  const { current, next, confirm: again } = form.elements;
  if (next.value.length < 8) return profileError('Naya password kam az kam 8 huroof ka ho');
  if (next.value !== again.value) return profileError('Naye password match nahi karte');
  const { users, user } = await checkPassword(current.value);
  if (!user) return;
  user.pass = await hash(user.email + next.value);
  save('users', users);
  form.reset();
  toast('Password badal gaya');
};

$('#deleteForm').onsubmit = async e => {
  e.preventDefault();
  profileError('');
  const { users, user } = await checkPassword(e.target.elements.current.value);
  if (!user || !window.confirm('Kya aap waqai account delete karna chahte hain?')) return;
  save('users', users.filter(u => u !== user));
  save('session', null);
  profile.close();
  showUser();
  toast('Account delete ho gaya');
};

// ===== Dialog band karna, theme, counters =====
$$('dialog').forEach(d => {
  d.querySelector('.x').onclick = () => d.close();
});
document.body.classList.toggle('dark', load('dark', false));
$('#theme').onclick = () => save('dark', document.body.classList.toggle('dark'));
$$('[data-count]').forEach(el => {
  let n = 0;
  const end = Number(el.dataset.count);
  const t = setInterval(() => {
    n = Math.min(end, n + Math.ceil(end / 40));
    el.textContent = n;
    if (n === end) clearInterval(t);
  }, 30);
});

drawCategories();
drawCards();
showUser();
goTo(0);

// ===== Sidebar links, typing effect, scroll =====
$$('.links a').forEach(a => (a.onclick = () => setSidebar(false)));

const lines = ['Websites banate hain.', 'Projects bana kar dete hain.', 'Ideas ko code banate hain.'];
let line = 0, ch = 0, erase = false;
(function type() {
  ch += erase ? -1 : 1;
  $('#typed').textContent = lines[line].slice(0, ch);
  let wait = erase ? 35 : 80;
  if (!erase && ch === lines[line].length) { erase = true; wait = 1600; }
  else if (erase && ch === 0) { erase = false; line = (line + 1) % lines.length; }
  setTimeout(type, wait);
})();

const seen = new IntersectionObserver(list => list.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add('in'); seen.unobserve(x.target); }
}), { threshold: 0.1 });
$$('.reveal').forEach(el => seen.observe(el));

addEventListener('scroll', () => $('#toTop').classList.toggle('show', scrollY > 500), { passive: true });
$('#toTop').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

$('#contactForm').onsubmit = e => {
  e.preventDefault();
  e.target.reset();
  toast('Demo: message abhi bheja nahi gaya');
};
