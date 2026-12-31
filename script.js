const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// localStorage mehfooz tareeqe se
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

// ===== DATA: yahan apni categories aur cards badlein =====
const categories = { 'Business': '🏢', 'Online Store': '🛒', 'Education': '🎓', 'Portfolio': '🧑‍💼', 'Web Apps': '⚙️', 'Restaurant': '🍽️', 'Healthcare': '🏥', 'Real Estate': '🏠', 'Travel': '✈️', 'Fitness': '💪', 'News & Blog': '📰', 'Finance': '💰', 'Mobile Apps': '📱', 'Events': '🎉' };
// Har category: [tafseel, "naam|naam|naam"]. Naya naam | ke saath jorein.
const projects = {
  "Business": ["Business ke liye professional hal.",
    "Company Website|Landing Page|Corporate Portal|CRM System|HR Management|Payroll System|Inventory Manager|Attendance System|Lead Tracker|Project Manager|Meeting Scheduler|Document Manager|Client Portal|Help Desk|Survey System|Quotation Maker|Asset Tracker|Visitor Management|Recruitment Portal|Office Dashboard|Vendor Portal|Complaint System"],
  "Online Store": ["Online bikri ke liye.",
    "E-commerce Store|Admin Panel|Clothing Store|Electronics Store|Grocery Store|Book Store|Shoe Store|Jewellery Store|Furniture Store|Cosmetics Shop|Mobile Shop|Toy Store|Pet Shop|Sports Shop|Gift Shop|Multi Vendor Market|Wholesale Portal|Auction Website|Coupon Website|Order Tracking|Point of Sale|Product Catalog"],
  "Education": ["Taleemi idaron ke liye.",
    "School Website|Student Management System|College Portal|University Website|Online Quiz System|Exam Result Portal|Library Management|Fee Management|Attendance Portal|Online Admission|E-Learning Platform|Academy Website|Madrasa Management|Timetable Maker|Teacher Portal|Parent Portal|Hostel Management|Transport Tracking|Certificate Verification|Homework Portal|Digital Notice Board|Scholarship Portal"],
  "Portfolio": ["Apna kaam duniya ko dikhayein.",
    "Personal Portfolio|Photography Gallery|Developer Portfolio|Designer Portfolio|Online CV|Artist Gallery|Architect Portfolio|Writer Website|Model Portfolio|Musician Website|Videographer Reel|Freelancer Website|Doctor Profile|Lawyer Profile|Teacher Profile|Coach Website|Makeup Artist Page|Interior Designer Site|Chef Portfolio|Speaker Website|Influencer Page|Calligraphy Gallery"],
  "Web Apps": ["Browser mein chalne wali apps.",
    "Video Website|Booking System|Chat Application|To-Do Manager|Notes App|File Sharing|Social Network|Forum Website|Job Portal|Classified Ads|Music Player|Weather App|URL Shortener|Online Calculator|Form Builder|Kanban Board|Voting System|Ticket Support|Recipe App|Expense Tracker|Password Manager|Image Gallery App"],
  "Restaurant": ["Khane peene ke karobar ke liye.",
    "Restaurant Website|Food Ordering App|Table Reservation|Digital QR Menu|Cafe Website|Bakery Website|Pizza Shop|Burger Shop|Biryani House|Sweet Shop|Ice Cream Parlour|Juice Corner|BBQ Restaurant|Catering Service|Cloud Kitchen|Kitchen Order Screen|Restaurant Billing|Waiter App|Food Delivery Tracking|Loyalty Program|Tiffin Service|Food Court Portal"],
  "Healthcare": ["Sehat ke shobe ke liye.",
    "Clinic Website|Pharmacy System|Hospital Management|Doctor Appointment|Patient Records|Lab Report Portal|Blood Bank System|Dental Clinic Site|Eye Clinic Site|Online Consultation|Ambulance Booking|Medical Store Site|Nursing Service|Physiotherapy Center|Vaccination Record|Prescription Maker|Health Blog|Bed Management|Medical Billing|Queue Token System|Veterinary Clinic|Diagnostic Center Site"],
  "Real Estate": ["Property ke karobar ke liye.",
    "Property Listing|Agency Website|Rental Portal|Plot Booking System|Housing Society Site|Builder Website|Project Showcase|Virtual Tour Page|Installment Tracker|Tenant Management|Rent Collection|Maintenance Requests|Property Map Search|Agent Dashboard|Mortgage Calculator|Commercial Listings|Farmhouse Booking|Apartment Website|Construction Tracker|Property Auction|Land Records Manager|Society Billing"],
  "Travel": ["Safar aur sayahat ke liye.",
    "Tour Website|Ticket Booking|Hotel Booking|Car Rental|Travel Agency Site|Umrah Packages Site|Visa Consultancy|Bus Booking|Flight Enquiry Portal|Trip Planner|Travel Blog|Guest House Site|Resort Website|Camping Tours|Northern Areas Guide|City Guide|Ride Booking|Tour Guide Booking|Holiday Deals Page|Travel Gallery|Luggage Tracking|Itinerary Builder"],
  "Fitness": ["Sehatmand zindagi ke karobar ke liye.",
    "Gym Website|Membership System|Trainer Booking|Workout Planner|Yoga Studio Site|Sports Club Site|Class Schedule App|Diet Consultancy Site|Fitness Blog|Martial Arts Academy|Swimming Club Site|Cricket Academy|Football Club Site|Fitness Shop|Attendance Check-in|Progress Tracker|Online Coaching|Marathon Registration|Equipment Manager|Indoor Court Booking|Tournament Manager|Zumba Studio Site"],
  "News & Blog": ["Khabron aur tehreeron ke liye.",
    "News Portal|Blog Website|Online Magazine|Tech Blog|Sports News|Business News|Local News Site|Urdu News Portal|Newsletter System|Editorial Dashboard|Video News|Podcast Website|Book Review Blog|Food Blog|Fashion Blog|Lifestyle Blog|Islamic Articles Site|Poetry Website|Photo Journal|Press Release Portal|Community Board|Knowledge Base"],
  "Finance": ["Hisaab kitaab aasaan banayein.",
    "Accounting System|Invoice Maker|Expense Manager|Budget Planner|Loan Calculator|Committee Manager|Zakat Calculator|Tax Calculator|Ledger Book|Cash Flow Dashboard|Billing System|Receipt Generator|Salary Slip Maker|Installment Manager|Currency Converter|Investment Tracker|Donation Portal|Fund Raising Site|Insurance Agency Site|Consultancy Website|Profit Loss Reports|Utility Bill Tracker"],
  "Mobile Apps": ["Android aur iPhone ke liye app.",
    "Business App|Delivery App|Shopping App|Taxi App|School App|Clinic App|Restaurant App|Chat App|Attendance App|Fitness App|Prayer Times App|Quran Reader App|News App|Booking App|Wallet Tracker App|Grocery App|Property App|Event App|Notes Mobile App|Salon App|Driver App|Field Staff App"],
  "Events": ["Taqreebat ke liye.",
    "Wedding Website|Event Booking|Marriage Hall Site|Digital Invitation|Conference Website|Exhibition Portal|Concert Tickets|Birthday Invitation|Event Planner Site|Catering Booking|Decoration Service|Photographer Booking|Seminar Registration|Sports Event Site|Charity Event Page|Festival Website|Guest List Manager|QR Entry Pass|Countdown Page|Vendor Directory|Aqeeqah Invitation|Alumni Meetup Page"]
};
const items = Object.entries(projects).flatMap(([cat, [text, names]]) =>
  names.split('|').map(title => ({ id: cat + ':' + title, cat, title, text })));
const colors = { 'Business': '#067a4f,#0bc5a0', 'Online Store': '#e8590c,#fcc419', 'Education': '#1c7ed6,#22d3ee', 'Portfolio': '#5f3dc4,#e879f9', 'Web Apps': '#3b2f9e,#4c8ef5', 'Restaurant': '#c92a2a,#ff8787', 'Healthcare': '#0c8599,#63e6be', 'Real Estate': '#2b4c7e,#74c0fc', 'Travel': '#0b7285,#a5d8ff', 'Fitness': '#a61e4d,#ff922b', 'News & Blog': '#343a40,#868e96', 'Finance': '#2b8a3e,#c0eb75', 'Mobile Apps': '#862e9c,#ff6bcb', 'Events': '#d6336c,#ffd43b' };
const gradient = c => `linear-gradient(135deg,${colors[c]})`;

let current = 'All';
let limit = 24; // ek waqt mein itne cards
let lastView = '';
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
  if (lastView !== current + q) { limit = 24; lastView = current + q; }
  $('#more').hidden = list.length <= limit;
  list.slice(0, limit).forEach((i, n) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.style.animationDelay = (n % 24) * 0.03 + 's';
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
  $$('#chips button').forEach(b => b.classList.toggle('active', b.dataset.cat === current));
  $('#heading').textContent = current;
  $('#empty').hidden = list.length > 0;
}
$('#search').oninput = drawCards;
$('#more').onclick = () => { limit += 24; drawCards(); };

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
document.body.classList.toggle('dark', load('neon', true));
$('#theme').onclick = () => save('neon', document.body.classList.toggle('dark'));
$$('[data-count]').forEach(el => {
  let n = 0;
  const end = Number(el.dataset.count);
  const t = setInterval(() => {
    n = Math.min(end, n + Math.ceil(end / 40));
    el.textContent = n;
    if (n === end) clearInterval(t);
  }, 30);
});

// ===== Category chips =====
['All', ...Object.keys(categories)].forEach(name => {
  const b = document.createElement('button');
  b.dataset.cat = name;
  b.textContent = (categories[name] || '✨') + ' ' + name;
  b.onclick = () => { current = name; drawCategories(); drawCards(); };
  $('#chips').appendChild(b);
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

// ===== Graphics =====
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Card mouse ke saath 3D mein jhukta hai aur roshni chalti hai
if (!calm && matchMedia('(hover: hover)').matches) {
  document.addEventListener('pointermove', e => {
    const card = e.target.closest('.card, .tiles article');
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    card.style.transform = `perspective(700px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 10}deg) translateY(-6px)`;
    card.style.setProperty('--x', x * 100 + '%');
    card.style.setProperty('--y', y * 100 + '%');
  });
  document.addEventListener('pointerout', e => {
    const card = e.target.closest('.card, .tiles article');
    if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
  });
}

// Background mein jurte hue nuqte (particles)
if (!calm) {
  const canvas = $('#stars'), ctx = canvas.getContext('2d');
  let dots = [];
  const size = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    dots = Array.from({ length: Math.min(80, innerWidth / 16 | 0) }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4
    }));
  };
  addEventListener('resize', size);
  size();
  (function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#20c99788';
    dots.forEach((d, i) => {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
      if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
      ctx.beginPath(); ctx.arc(d.x, d.y, 2, 0, Math.PI * 2); ctx.fill();
      for (let k = i + 1; k < dots.length; k++) {
        const o = dots[k], dist = Math.hypot(d.x - o.x, d.y - o.y);
        if (dist < 120) {
          ctx.strokeStyle = `rgba(32,201,151,${(1 - dist / 120) * 0.25})`;
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(o.x, o.y); ctx.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  })();
}

// Upar scroll progress line
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.width = (max ? scrollY / max * 100 : 0) + '%';
}, { passive: true });

// ===== 2050 =====
setTimeout(() => $('#boot').classList.add('done'), calm ? 0 : 1300);

// Mouse ke peeche neon roshni
addEventListener('pointermove', e => {
  $('#glow').style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
}, { passive: true });

// Command menu: Ctrl+K
const cmd = $('#cmd');
const commands = [
  ...['Home', 'Services', 'About', 'FAQ', 'Contact'].map(n => ({
    name: '➜ ' + n,
    run: () => $('#' + n.toLowerCase()).scrollIntoView()
  })),
  ...Object.entries(categories).map(([n, icon]) => ({
    name: icon + ' ' + n,
    run: () => { current = n; drawCategories(); drawCards(); $('#content').scrollIntoView(); }
  }))
];
function drawCommands() {
  const q = $('#cmdInput').value.trim().toLowerCase();
  const list = $('#cmdList');
  list.textContent = '';
  commands.filter(c => c.name.toLowerCase().includes(q)).forEach(c => {
    const b = document.createElement('button');
    b.textContent = c.name;
    b.onclick = () => { cmd.close(); c.run(); };
    list.appendChild(b);
  });
}
function openCommands() {
  if ($('dialog[open]')) return;
  $('#cmdInput').value = '';
  drawCommands();
  cmd.showModal();
}
$('#cmdBtn').onclick = openCommands;
$('#cmdInput').oninput = drawCommands;
$('#cmdInput').onkeydown = e => { if (e.key === 'Enter') $('#cmdList button')?.click(); };
cmd.onclick = e => { if (e.target === cmd) cmd.close(); };
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCommands(); }
});
