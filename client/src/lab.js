import { ic } from './icons.js';
export function mountLab(root) {
  if (root.dataset.ready) return;
  root.dataset.ready = '1';
  const stack = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'SQL', 'Git', 'GitHub'];
  const info = {"HTML5": {"about": "HTML website ka dhaancha banata hai: headings, text, tasveerein, forms aur links.", "use": "Saaf aur search engine ke liye achhe pages."}, "CSS3": {"about": "CSS website ko design deta hai: rang, layout, animation aur mobile par theek dikhna.", "use": "Khoobsurat aur har screen par fit design."}, "JavaScript": {"about": "JavaScript website mein kaam karwata hai: click, form check, slider aur live data.", "use": "Interactive website jo foran jawab de."}, "React": {"about": "React bari website ko chhote components mein banane ki library hai.", "use": "Tez aur aasani se barhne wali apps."}, "Node.js": {"about": "Node.js server par JavaScript chalata hai.", "use": "Tez server, APIs aur real time features."}, "Express": {"about": "Express Node.js ke liye API aur routes banane ka framework hai.", "use": "Saaf aur sambhalne mein aasaan backend."}, "MongoDB": {"about": "MongoDB data ko documents ki shakal mein save karne wala database hai.", "use": "Lachakdaar data: users, orders aur products."}, "SQL": {"about": "SQL tables wale database se data save aur talash karne ki zaban hai.", "use": "Hisaab aur records ke liye mazboot."}, "Git": {"about": "Git code ki har tabdeeli ka record rakhta hai.", "use": "Purana version wapas lana aur team mein kaam karna."}, "GitHub": {"about": "GitHub code online rakhne, share karne aur website publish karne ki jagah hai.", "use": "Free hosting aur team ke saath kaam."}};
  root.innerHTML = `
    <h2>Developer Lab</h2>
    <p class="lead">Khud chala kar dekhein: terminal mein command likhein ya code badal kar result dekhein.</p>
    <div class="stack" role="group" aria-label="Tech stack">${stack.map(s => `<button type="button" aria-pressed="false">${s}</button>`).join('')}</div>
    <div class="tech-info" aria-live="polite"><p>Kisi technology par click karein.</p></div>
    <div class="lab-grid">
      <div class="win">
        <div class="win-bar"><i></i><i></i><i></i><b>pakcodder@dev: ~</b></div>
        <div class="term-out" role="log"></div>
        <div class="quick">${['help', 'skills', 'projects', 'contact', 'clear'].map(c => `<button type="button">${c}</button>`).join('')}</div>
        <label class="term-line"><span>➜ ~ $</span><input class="term-in" aria-label="Terminal command" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="help likhein"></label>
      </div>
      <div class="win">
        <div class="win-bar"><i></i><i></i><i></i><b>playground</b><button type="button" class="run">▶ Run</button></div>
        <div class="tabs-code"><button type="button" data-t="html" class="active">index.html</button><button type="button" data-t="css">style.css</button><button type="button" data-t="js">script.js</button></div>
        <textarea class="code-in" aria-label="Code editor" spellcheck="false"></textarea>
        <iframe class="preview" title="Live preview" sandbox="allow-scripts"></iframe>
      </div>
    </div>`;

  // ===== Har technology ka chalne wala code =====
  const R = 'https://cdnjs.cloudflare.com/ajax/libs/';
  const base = 'body{margin:0;padding:14px;font-family:Arial;background:#050816;color:#e6fbff}button,input{padding:8px 14px;border-radius:8px;border:1px solid #22d3ee;margin:3px}button{background:#7c3aed;color:#fff;cursor:pointer}';
  const front = {
    'HTML5': { tab: 'html', html: '<h2>Order Form</h2>\n<form onsubmit="return false">\n  <input placeholder="Naam" required>\n  <input type="email" placeholder="Email" required>\n  <button>Bhejein</button>\n</form>\n<ul>\n  <li>Headings</li>\n  <li>Forms</li>\n</ul>', css: base, js: '' },
    'CSS3': { tab: 'css', html: '<div class="card">PakCodder</div>', css: base + '\n.card {\n  width: 180px;\n  margin: 20px auto;\n  padding: 30px;\n  text-align: center;\n  border-radius: 20px;\n  background: linear-gradient(135deg, #22d3ee, #7c3aed);\n  animation: float 2s ease-in-out infinite alternate;\n}\n@keyframes float {\n  to { transform: translateY(14px) rotate(3deg); }\n}', js: '' },
    'JavaScript': { tab: 'js', html: '<h2 id="n">0</h2>\n<button id="add">+1</button>\n<button id="reset">Reset</button>', css: base, js: "let count = 0;\nconst show = () => document.getElementById('n').textContent = count;\n\ndocument.getElementById('add').onclick = () => { count++; show(); };\ndocument.getElementById('reset').onclick = () => { count = 0; show(); };" },
    'React': { tab: 'js', html: '<div id="root"></div>\n<script src="' + R + 'react/18.3.1/umd/react.production.min.js"><\/script>\n<script src="' + R + 'react-dom/18.3.1/umd/react-dom.production.min.js"><\/script>', css: base, js: "const { useState, createElement: h } = React;\n\nfunction App() {\n  const [likes, setLikes] = useState(0);\n  return h('div', null,\n    h('h2', null, 'React component'),\n    h('button', { onClick: () => setLikes(likes + 1) }, 'Like ' + likes)\n  );\n}\n\nReactDOM.createRoot(document.getElementById('root')).render(h(App));" }
  };
  // Server aur tools ka code browser mein nahi chalta, is liye demo output
  const back = {
    'Node.js': ['server.js', "const http = require('node:http');\n\nhttp.createServer((req, res) => {\n  res.end('Salam PakCodder');\n}).listen(3000, () => console.log('Server chal raha hai'));", '$ node server.js\nServer chal raha hai\nGET /  ->  Salam PakCodder'],
    'Express': ['app.js', "const express = require('express');\nconst app = express();\n\napp.get('/api/projects', (req, res) => {\n  res.json([{ id: 1, name: 'Online Store' }]);\n});\n\napp.listen(3000);", '$ node app.js\nGET /api/projects  200\n[ { "id": 1, "name": "Online Store" } ]'],
    'MongoDB': ['queries.js', "db.orders.insertOne({ naam: 'Ali', project: 'Website' })\ndb.orders.find({ project: 'Website' })", "> insertOne\n{ acknowledged: true }\n> find\n{ naam: 'Ali', project: 'Website' }"],
    'SQL': ['query.sql', "CREATE TABLE orders (id INTEGER PRIMARY KEY, naam TEXT, total INTEGER);\nINSERT INTO orders (naam, total) VALUES ('Ali', 500), ('Sara', 900);\nSELECT naam, total FROM orders ORDER BY total DESC;", 'naam | total\n-----+------\nSara |   900\nAli  |   500'],
    'Git': ['commands.sh', 'git init\ngit add .\ngit commit -m "Pehla commit"\ngit log --oneline', 'Initialized empty Git repository\n[main a1b2c3d] Pehla commit\na1b2c3d Pehla commit'],
    'GitHub': ['publish.sh', 'git remote add origin https://github.com/pakcodder/my-site.git\ngit push -u origin main', 'Enumerating objects: 5, done.\nTo github.com/pakcodder/my-site.git\n * [new branch] main -> main']
  };

  // ===== Tech info =====
  const box = root.querySelector('.tech-info');
  const chips = () => [...document.querySelectorAll('#chips button')];
  const nameOf = b => b.textContent.trim();
  root.querySelectorAll('.stack button').forEach(btn => (btn.onclick = () => {
    const name = btn.textContent.trim();
    root.querySelectorAll('.stack button').forEach(b => b.setAttribute('aria-pressed', b === btn));
    box.innerHTML = `<h3>${name}</h3><p>${info[name].about}</p><p><b>Faida:</b> ${info[name].use}</p><button type="button" class="btn primary">${name} ke projects dekhein</button>`;
    showCode(name);
    box.querySelector('.btn').onclick = () => {
      chips().find(b => nameOf(b) === name)?.click();
      document.getElementById('content').scrollIntoView();
    };
  }));

  // ===== Terminal =====
  const out = root.querySelector('.term-out');
  const input = root.querySelector('.term-in');
  const print = (text, cls = '') => {
    const line = document.createElement('div');
    line.className = cls;
    line.textContent = text;
    out.appendChild(line);
    out.scrollTop = out.scrollHeight;
  };
  const link = url => window.open(url, '_blank', 'noopener');
  const commands = {
    help: () => 'Commands: about, skills, projects, services, contact, whatsapp, github, theme, date, clear',
    about: () => 'PakCodder: websites aur software projects banate hain.',
    skills: () => stack.join(' • '),
    services: () => 'Website Development • Mobile Friendly Design • React Web Apps • Backend aur Database • UI Design • Maintenance',
    projects: () => [...document.querySelectorAll('#chips button')].slice(1).map(b => b.textContent.trim()).join('\n'),
    contact: () => 'WhatsApp: 03007793398  (likhein: whatsapp)',
    whatsapp: () => { link('https://wa.me/923007793398'); return 'WhatsApp khul raha hai...'; },
    github: () => { link('https://github.com/pakcodder'); return 'GitHub khul raha hai...'; },
    theme: () => { document.getElementById('theme')?.click(); return 'Theme badal di.'; },
    date: () => new Date().toString()
  };
  const history = [];
  let at = 0;
  function run(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    history.push(cmd);
    at = history.length;
    if (cmd === 'clear') return void (out.textContent = '');
    print('➜ ~ $ ' + cmd, 'c-cmd');
    if (Object.hasOwn(commands, cmd)) print(commands[cmd](), 'c-ok');
    else print('Command nahi mili. "help" likhein.', 'c-err');
  }
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') { run(input.value); input.value = ''; }
    if (e.key === 'ArrowUp' && at > 0) { e.preventDefault(); input.value = history[--at]; }
    if (e.key === 'ArrowDown' && at < history.length) input.value = history[++at] || '';
  });
  root.querySelectorAll('.quick button').forEach(b => (b.onclick = () => run(b.textContent)));
  print('PakCodder Terminal v2.0', 'c-cmd');
  print('"help" likhein ya neeche button dabayein.');

  // ===== Code playground =====
  const files = {
    html: '<div class="box">\n  <h1>PakCodder</h1>\n  <button id="btn">Click karein</button>\n</div>',
    css: 'body { margin:0; font-family:monospace; background:#050816; color:#67e8f9; }\n.box { text-align:center; padding:28px; }\nbutton { padding:10px 20px; border:0; border-radius:20px; background:#7c3aed; color:#fff; }',
    js: "let n = 0;\nconst btn = document.getElementById('btn');\nbtn.onclick = () => btn.textContent = 'Clicks: ' + (++n);"
  };
  let tab = 'html';
  const editor = root.querySelector('.code-in');
  const preview = root.querySelector('.preview');
  const render = () => { preview.srcdoc = `<style>${files.css}</style>${files.html}<script>${files.js}<\/script>`; };
  editor.value = files.html;
  let timer;
  editor.addEventListener('input', () => {
    files[tab] = editor.value;
    clearTimeout(timer);
    timer = setTimeout(render, 600);
  });
  root.querySelectorAll('[data-t]').forEach(b => (b.onclick = () => {
    tab = b.dataset.t;
    editor.value = files[tab];
    root.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('active', x === b));
  }));
  root.querySelector('.run').onclick = render;

  const labIcons = {'HTML5':'code-xml','CSS3':'palette','JavaScript':'braces','React':'atom','Node.js':'server','Express':'route','MongoDB':'leaf','SQL':'database','Git':'git-branch','GitHub':'git-fork'};
  root.querySelectorAll('.stack button').forEach(b => b.insertAdjacentHTML('afterbegin', ic(labIcons[b.textContent.trim()])));
  root.querySelector('.run').innerHTML = ic('play') + 'Run';
  const tabs = root.querySelector('.tabs-code');
  const label = document.createElement('div');
  label.className = 'code-file';
  label.hidden = true;
  tabs.after(label);
  function showCode(name) {
    const server = back[name];
    tabs.hidden = !!server;
    label.hidden = !server;
    editor.readOnly = !!server;
    clearTimeout(timer);
    if (server) {
      const [file, code, output] = server;
      label.textContent = file + '  (demo output neeche)';
      editor.value = code;
      preview.srcdoc = `<style>${base}pre{color:#7ee787;white-space:pre-wrap;margin:0}</style><pre></pre><script>const L=${JSON.stringify(output.split('\n'))};let i=0;const p=document.querySelector('pre');(function n(){if(i<L.length){p.textContent+=L[i++]+'\\n';setTimeout(n,350)}})()<\/script>`;
      return;
    }
    Object.assign(files, { html: front[name].html, css: front[name].css, js: front[name].js });
    root.querySelector(`[data-t=${front[name].tab}]`).click();
    render();
  }
  // Run button: server code par demo dobara chalta hai
  root.querySelector('.run').onclick = () => {
    const picked = root.querySelector('.stack [aria-pressed=true]');
    if (picked && back[picked.textContent.trim()]) showCode(picked.textContent.trim());
    else render();
  };
  render();
}
