const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const { rateLimit } = require('express-rate-limit');
const crypto = require('node:crypto');
const path = require('node:path');

const { MONGODB_URI, JWT_SECRET, ADMIN_PASSWORD, PORT = 5000, NODE_ENV } = process.env;
if (!MONGODB_URI || !JWT_SECRET || !ADMIN_PASSWORD) {
  console.error('Settings nahi milin. Pehle "npm run setup" chalayein.');
  process.exit(1);
}
const production = NODE_ENV === 'production';

const User = mongoose.model('User', new mongoose.Schema({
  name: { type: String, required: true, maxlength: 50 },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // sirf hash
  version: { type: Number, default: 0 }       // password badle to purane login khatam
}, { timestamps: true }));

const Order = mongoose.model('Order', new mongoose.Schema({
  name: String, email: String, phone: String, message: String
}, { timestamps: true }));

const app = express();
if (production) app.set('trust proxy', 1);
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

const limit = max => rateLimit({ windowMs: 15 * 60 * 1000, limit: max, message: { error: 'Bohat zyada koshishein, baad mein try karein' } });
const authLimit = limit(30);

const str = v => (typeof v === 'string' ? v.trim() : '');
const raw = v => (typeof v === 'string' ? v : '');
const validEmail = e => e.length <= 100 && /^\S+@\S+\.\S+$/.test(e);
const validPass = p => p.length >= 8 && Buffer.byteLength(p) <= 72;
const publicUser = u => ({ name: u.name, email: u.email });
const cookie = { httpOnly: true, sameSite: 'strict', secure: production };

function signIn(res, user, status = 200) {
  const token = jwt.sign({ id: user.id, v: user.version }, JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, { ...cookie, maxAge: 7 * 24 * 60 * 60 * 1000 });
  res.status(status).json({ user: publicUser(user) });
}

async function currentUser(req) {
  let data;
  try { data = jwt.verify(req.cookies.token, JWT_SECRET); } catch { return null; }
  const user = await User.findById(data.id);
  return user && user.version === data.v ? user : null;
}

// Profile ki har tabdeeli ke liye login + maujooda password zaroori
async function confirmed(req, res, next) {
  const user = await currentUser(req);
  if (!user) return res.status(401).json({ error: 'Dobara login karein' });
  if (!(await bcrypt.compare(raw(req.body?.current), user.password))) {
    return res.status(403).json({ error: 'Maujooda password ghalat hai' });
  }
  req.user = user;
  next();
}

app.post('/api/signup', authLimit, async (req, res) => {
  const name = str(req.body?.name), email = str(req.body?.email).toLowerCase(), password = raw(req.body?.password);
  if (!name || name.length > 50) return res.status(400).json({ error: 'Naam likhein (50 huroof tak)' });
  if (!validEmail(email)) return res.status(400).json({ error: 'Email theek likhein' });
  if (!validPass(password)) return res.status(400).json({ error: 'Password 8 se 72 huroof ka ho' });
  try {
    signIn(res, await User.create({ name, email, password: await bcrypt.hash(password, 12) }), 201);
  } catch (e) {
    if (e.code === 11000) return res.status(409).json({ error: 'Yeh email pehle se maujood hai' });
    throw e;
  }
});

app.post('/api/login', authLimit, async (req, res) => {
  const user = await User.findOne({ email: str(req.body?.email).toLowerCase() });
  if (!user || !(await bcrypt.compare(raw(req.body?.password), user.password))) {
    return res.status(401).json({ error: 'Email ya password ghalat hai' });
  }
  signIn(res, user);
});

app.get('/api/me', async (req, res) => {
  const user = await currentUser(req);
  res.json({ user: user ? publicUser(user) : null });
});

app.post('/api/logout', (req, res) => res.clearCookie('token', cookie).json({ user: null }));

app.post('/api/profile/email', authLimit, confirmed, async (req, res) => {
  const email = str(req.body?.email).toLowerCase();
  if (!validEmail(email)) return res.status(400).json({ error: 'Email theek likhein' });
  if (await User.findOne({ email })) return res.status(409).json({ error: 'Yeh email pehle se istemal mein hai' });
  req.user.email = email;
  await req.user.save();
  signIn(res, req.user);
});

app.post('/api/profile/password', authLimit, confirmed, async (req, res) => {
  const next = raw(req.body?.next);
  if (!validPass(next)) return res.status(400).json({ error: 'Naya password 8 se 72 huroof ka ho' });
  req.user.password = await bcrypt.hash(next, 12);
  req.user.version += 1;
  await req.user.save();
  signIn(res, req.user);
});

app.post('/api/profile/delete', authLimit, confirmed, async (req, res) => {
  await req.user.deleteOne();
  res.clearCookie('token', cookie).json({ user: null });
});

app.post('/api/orders', limit(10), async (req, res) => {
  const order = {
    name: str(req.body?.name), email: str(req.body?.email),
    phone: str(req.body?.phone), message: str(req.body?.message)
  };
  if (!order.name || order.name.length > 50 || !validEmail(order.email) || order.phone.length > 20 || !order.message || order.message.length > 2000) {
    return res.status(400).json({ error: 'Naam, sahi email aur message likhein' });
  }
  await Order.create(order);
  res.status(201).json({ ok: true });
});

// ===== Admin page: sirf ADMIN_PASSWORD se =====
const digest = s => crypto.createHash('sha256').update(s).digest();
const adminLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, skipSuccessfulRequests: true });
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const table = (heads, rows) => `<table><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`;
const date = d => (d ? new Date(d).toLocaleString('en-GB', { timeZone: 'Asia/Karachi' }) : '');

app.get('/admin', adminLimit, async (req, res) => {
  const [type, value = ''] = (req.headers.authorization || '').split(' ');
  const given = Buffer.from(value, 'base64').toString().split(':').slice(1).join(':');
  if (type !== 'Basic' || !crypto.timingSafeEqual(digest(given), digest(ADMIN_PASSWORD))) {
    return res.set('WWW-Authenticate', 'Basic realm="PakCodder Admin"').status(401).send('Password chahiye');
  }
  const orders = await Order.find().sort({ createdAt: -1 }).limit(500).lean();
  const users = await User.find().sort({ createdAt: -1 }).limit(500).lean();
  res.set('Cache-Control', 'no-store').send(`<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>PakCodder Admin</title>
<style>body{font-family:Arial;background:#03040c;color:#e6fbff;padding:16px}table{border-collapse:collapse;width:100%;margin-bottom:30px;display:block;overflow-x:auto}th,td{border:1px solid #22d3ee55;padding:8px;text-align:left;vertical-align:top;white-space:pre-wrap}</style>
<h1>PakCodder Admin</h1><h2>Project orders (${orders.length})</h2>
${table(['Tareekh', 'Naam', 'Email', 'Phone', 'Message'], orders.map(o => [date(o.createdAt), o.name, o.email, o.phone, o.message]))}
<h2>Users (${users.length})</h2>${table(['Tareekh', 'Naam', 'Email'], users.map(u => [date(u.createdAt), u.name, u.email]))}`);
});

app.use(express.static(path.join(__dirname, '../client/dist')));

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status || 500).json({ error: 'Server mein masla hua' });
});

mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
  .then(async () => {
    await User.init();
    app.listen(PORT, production ? '0.0.0.0' : '127.0.0.1', () => console.log(`MongoDB connected. Server: http://localhost:${PORT}  Admin: http://localhost:${PORT}/admin`));
  })
  .catch(e => { console.error('MongoDB se connect nahi hua:', e.message); process.exit(1); });
