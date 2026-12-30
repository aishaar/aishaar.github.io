/* ============================================================
   Aisha Abdur Rahim, portfolio scripts
   To edit projects or skills, change the two arrays below.
   ============================================================ */

/* ---------- Projects (the shelf) ---------- */
const BOOKS = [
  {
    id: 'pron', title: 'PronunciAid', w: 72, h: 300, bg: '#b8553a', fg: '#ffffff',
    tag: 'CHROME EXTENSION, LIVE ON THE CHROME WEB STORE',
    problem: 'Checking how a word sounds meant opening a new tab, searching and waiting, 15+ seconds every time.',
    built: 'Select a word, right-click, and a pop-up shows real YouGlish videos of it in context. Built in one week, then expanded from English to 24 languages after user feedback.',
    result: '2,000+ installs and a 5-star rating. Lookups now take under 2 seconds.',
    stack: ['JavaScript', 'Chrome Extension API', 'HTML', 'CSS'],
    links: [
      { label: 'Chrome Web Store', href: 'https://chromewebstore.google.com/detail/pronunciaid/ocmjnakkkgfkdnnlpkpcdonkdaglgdcg', external: true },
      { label: 'Honorable mention', href: 'https://youglish.com/blog', external: true } // YouGlish blog index. Swap in the direct post link if you have it.
    ]
  },
  {
    id: 'paw', title: 'PawStructured', w: 68, h: 290, bg: '#3d7a6b', fg: '#ffffff',
    tag: 'AI TOOL, AI VALLEY DOGATHON',
    problem: 'Shelter staff write every animal description by hand, about 5 minutes each, in a different format every time.',
    built: 'Staff type or dictate a paragraph and a Gemini API pipeline extracts structured fields into a consistent description and a CSV record, with a human review step before anything goes live.',
    result: 'About 5 minutes down to 15 seconds. Built in a 7-hour sprint and placed Top 10 at the AI Valley Dogathon.',
    stack: ['Python', 'Gemini API', 'Arcade.dev', 'HTML'],
    links: [
      { label: 'View live', href: 'https://pawstructured.netlify.app/', external: true },
      { label: 'View the code', href: 'https://github.com/AISHA-YI/PawStructured', external: true }
    ]
  },
  {
    id: 'recc', title: 'MyReccBox', w: 72, h: 320, bg: '#3f5fa8', fg: '#ffffff',
    tag: 'FULL-STACK WEB APP, BUILT SOLO',
    problem: 'Great recommendations get buried in text threads and forgotten.',
    built: 'A Next.js app on PostgreSQL and Supabase. Friends send recommendations through a personal link with no account needed, and the owner sees them in one dashboard.',
    result: 'Live on Vercel. I built everything myself: the full stack, the database schema, the backend connection and the deployment.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase'],
    links: [
      { label: 'Try it live', href: 'https://my-recc-box.vercel.app/', external: true },
      { label: 'View the code', href: 'https://github.com/aishaar/MyReccBox', external: true }
    ]
  },
  {
    id: 'house', title: 'Smart House', w: 66, h: 260, bg: '#d98c3f', fg: '#16241d',
    tag: 'ARDUINO PROJECT, ITX1000',
    problem: 'A home that is not safe for young children, without relying on doors and fences everywhere.',
    built: 'A child-safety smart home prototype on an Arduino Uno. Two light sensors on the stairs tell an adult from a child and open the stair door only for adults, with a Bluetooth manual override. Ultrasonic sensors and buzzers sound an alarm when a child gets close to the kitchen oven or the balcony.',
    result: 'Working prototype. I was the team leader, designed it and coded the main door logic.',
    stack: ['Arduino Uno', 'Arduino IDE', 'Servo motor', 'HC-05 Bluetooth', 'Ultrasonic sensors'],
    links: [
      { label: 'Watch the demo', href: 'https://www.youtube.com/watch?v=DXe0LqigxZQ&t=14s', external: true }
    ]
  },
  /* Planned project: dashed spine. Keep the wording as a plan until it is deployed with real numbers.
     When you have commits, change tag to 'CURRENTLY BUILDING'. When it ships, drop draft:true and write a real result. */
  {
    id: 'workspace', title: 'Team Workspace', w: 70, h: 280, bg: '#4a3d33', fg: '#f1e8cf', draft: true,
    tag: 'PLANNED, BACKEND PROJECT',
    problem: 'Small teams lose work across spreadsheets, chats and shared drives.',
    builtLabel: 'THE PLAN', resultLabel: 'STATUS',
    built: 'One secure workspace per organization: invites, admin, member and viewer roles, tasks, an activity log and background jobs with retries. Tenant isolation tests so one organization can never read another one\'s data.',
    result: 'Not built yet. Planned proof points: role-based access control, JWT auth, rate limiting, structured logging and a load test with real numbers.',
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'GitHub Actions'],
    links: []
  }
];

/* ---------- Research (the second shelf) ---------- */
const PAPERS = [
  {
    id: 'aegis', title: 'AEGIS', w: 76, h: 340, bg: '#16241d', fg: '#e6c068',
    tag: 'FIRST AUTHOR, IEEE AIBTHINGS 2026',
    problem: 'Students lean on AI answers and stop doing the reasoning themselves.',
    built: 'A Python and FastAPI backend with LangGraph and the OpenAI API: five components over one shared session state, routing on engagement instead of turn counts.',
    result: 'First author at IEEE AIBThings 2026. The system separated three simulated learner profiles on every metric.',
    stack: ['Python', 'FastAPI', 'LangGraph', 'OpenAI API'],
    links: [
      { label: 'Read on IEEE Xplore', href: 'https://ieeexplore.ieee.org/document/11771352', external: true }
    ]
  },
  {
    id: 'meta', title: 'Meta-Feedback', w: 72, h: 300, bg: '#b8553a', fg: '#ffffff',
    tag: 'FIRST AUTHOR, PETRA 2026',
    problem: 'Students need help thinking through algorithm problems, not just getting answers.',
    built: 'I designed the practice questions, tested the system, helped run the study sessions and wrote the paper. Ruixi Lin built the system.',
    result: '38 students in an IRB-approved study. 33 of the 35 who received feedback revised their work.',
    stack: ['OpenAI API', 'Instructional design', 'Study design'],
    links: [{ label: 'Read on Springer', href: 'https://link.springer.com/chapter/10.1007/978-3-032-38039-5_34', external: true }]
  },
  {
    id: 'procrast', title: 'Anti-Procrastination', label: 'Procrastination', w: 72, h: 300, bg: '#3d7a6b', fg: '#ffffff',
    tag: 'FIRST AUTHOR, ICMECE 2022',
    problem: 'Procrastination is hard to fix with strict discipline alone.',
    built: 'A website built on evidence-based steps: you break a task into small steps, finish them one at a time and get rewarded, so the habit builds gradually. MongoDB backend.',
    result: 'My B.S. capstone, published and presented at ICMECE 2022. First author, with my supervisor Chinnu Mary George.',
    stack: ['MongoDB', 'Web development', 'Behavioral science'],
    links: [{ label: 'Read the paper', href: 'https://drive.google.com/file/d/1TDbjuFMooR0LdyR4FxPzT7XPwz3bXaEo/view', external: true }]
  }
];

/* ---------- Skills (level = advanced | working | beginner) ----------
   img: a file in /Images. Leave img empty to show letters instead. */
const SKILLS = [
  { level: 'advanced', name: 'Python', img: 'python.svg', used: 'AEGIS, the Meta-Feedback backend, PawStructured, and ML coursework. Using it since 2021.' },
  { level: 'advanced', name: 'Java', img: 'java2.svg', used: 'The Recipe8 Android app, plus the Mobile App Development and Programming Design courses.' },
  { level: 'advanced', name: 'Kotlin', img: 'kotlin.svg', used: '6 months in production at SkyIT, building the Android app that shipped to Google Play.' },
  { level: 'advanced', name: 'JavaScript', img: 'jss.svg', used: 'PronunciAid (Chrome extension) and undergraduate web projects.' },
  { level: 'advanced', name: 'HTML and CSS', img: 'html5.svg', used: 'PronunciAid, PawStructured and my capstone website.' },
  { level: 'advanced', name: 'Node.js', img: 'node.svg', used: 'Undergraduate web projects, including the capstone backend.' },
  { level: 'advanced', name: 'Express', img: 'express.svg', used: 'Undergraduate web projects with Node.js and MongoDB.' },
  { level: 'advanced', name: 'Android', img: 'android-studio.svg', used: 'SkyIT (Jetpack Compose, XML layouts, MVVM) and the Recipe8 app.' },
  { level: 'advanced', name: 'OpenAI API', img: 'openai.svg', used: 'AEGIS and the Meta-Feedback system.' },
  { level: 'advanced', name: 'Gemini API', img: 'gemini.svg', used: 'PawStructured and Recipe8.' },
  { level: 'advanced', name: 'Git and GitHub', img: 'git.svg', used: 'Every project I have built.' },

  { level: 'working', name: 'TypeScript', img: 'typescript.svg', used: 'MyReccBox, the Next.js frontend.' },
  { level: 'working', name: 'SQL', img: 'sql.svg', used: 'The database course, an IT ticket system, and MyReccBox.' },
  { level: 'working', name: 'React', img: 'react.svg', used: 'An IT ticket system and the database course.' },
  { level: 'working', name: 'Next.js', img: 'nextjs.svg', used: 'MyReccBox, built solo with the App Router.' },
  { level: 'working', name: 'FastAPI', img: 'fastapi.svg', used: 'The AEGIS backend.' },
  { level: 'working', name: 'LangGraph', img: '', letters: 'LG', used: 'The AEGIS agent graph.' },
  { level: 'working', name: 'RAG with Chroma', img: '', letters: 'Ch', used: 'Cysterhood, a PCOS education assistant.' },
  { level: 'working', name: 'PostgreSQL', img: 'postgresql.svg', used: 'MyReccBox, on Supabase.' },
  { level: 'working', name: 'Supabase', img: '', letters: 'Su', used: 'MyReccBox. Learned it during the hackathon.' },
  { level: 'working', name: 'MongoDB', img: 'mongo.svg', used: 'The capstone anti-procrastination website.' },
  { level: 'working', name: 'Firebase', img: 'firebase.svg', used: 'The backend for the Recipe8 Android app.' },
  { level: 'working', name: 'Google Cloud', img: 'googlecloud.svg', used: 'The backend of an IT ticket system.' },
  { level: 'working', name: 'Docker', img: 'docker.svg', used: 'Used in class to run an ML project.' },
  { level: 'working', name: 'Claude Code', img: 'claudecode.svg', used: 'MyReccBox, PawStructured and the vibe-coding workshop I hosted.' },
  { level: 'working', name: 'Cursor', img: 'cursor.svg', used: 'Part of my everyday build workflow.' },

  { level: 'beginner', name: 'AWS', img: 'aws.svg', used: 'Used AWS Kiro while building MyReccBox.' },
  { level: 'beginner', name: 'GitHub Actions', img: 'githubactions.svg', used: 'Set up CI for a class project.' }
];

const LEVEL_LABEL = { advanced: 'Advanced', working: 'Working knowledge', beginner: 'Beginner' };

/* ---------- Helpers ---------- */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* ---------- Mobile menu ---------- */
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

/* ---------- Shelves: hover, focus or tap a book to switch the card ---------- */
function initShelf(shelfId, books, defaultId) {
  const root = document.querySelector('[data-shelf="' + shelfId + '"]');
  if (!root) return;
  const spinesBox = root.querySelector('.shelf__books');
  const q = (sel) => root.querySelector(sel);
  const card = {
    tag: q('.book-card__tag'), title: q('h3'),
    problem: q('.js-problem'), built: q('.js-built'), result: q('.js-result'),
    builtLabel: q('.js-built-label'), resultLabel: q('.js-result-label'),
    stack: q('.chips'), linksBox: q('.book-card__links')
  };

  function showBook(id) {
    const book = books.find((b) => b.id === id);
    if (!book) return;

    spinesBox.querySelectorAll('.spine').forEach((s) => {
      const active = s.dataset.id === id;
      s.classList.toggle('is-active', active);
      s.setAttribute('aria-pressed', String(active));
    });

    card.tag.textContent = book.tag;
    card.title.textContent = book.title;
    card.problem.textContent = book.problem;
    card.built.textContent = book.built;
    card.result.textContent = book.result;
    card.builtLabel.textContent = book.builtLabel || 'WHAT I BUILT';
    card.resultLabel.textContent = book.resultLabel || 'RESULT';

    card.stack.replaceChildren(...book.stack.map((t) => el('span', 'chip-dark', t)));

    const liveLinks = book.links.filter((l) => l.href);
    card.linksBox.replaceChildren(...liveLinks.map((l) => {
      const a = el('a', 'btn btn--dark', l.label);
      a.href = l.href;
      if (l.external) { a.target = '_blank'; a.rel = 'noopener'; }
      return a;
    }));
    card.linksBox.hidden = liveLinks.length === 0;
  }

  books.forEach((book) => {
    const btn = el('button', 'spine', book.label || book.title);
    btn.type = 'button';
    btn.dataset.id = book.id;
    if (book.draft) btn.classList.add('spine--draft');
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', book.title);
    btn.style.setProperty('--w', (book.w / 16).toFixed(2) + 'rem');
    btn.style.setProperty('--h', (book.h / 380 * 100).toFixed(1) + '%');
    btn.style.setProperty('--spine-bg', book.bg);
    btn.style.setProperty('--spine-fg', book.fg);
    btn.addEventListener('mouseenter', () => showBook(book.id));
    btn.addEventListener('focus', () => showBook(book.id));
    btn.addEventListener('click', () => showBook(book.id)); // tap on touch screens
    spinesBox.appendChild(btn);
  });
  showBook(defaultId);
}

initShelf('build', BOOKS, 'pron');
initShelf('research', PAPERS, 'aegis');

/* ---------- Experience path: open and close cards (one open at a time) ---------- */
(function () {
  const path = document.getElementById('xpPath');
  if (!path) return;
  const stops = Array.from(path.querySelectorAll('.xp__stop'));

  function layout() {
    // On desktop the open card gets a wider column so its text stays short.
    const anyOpen = stops.some((s) => s.classList.contains('is-open'));
    path.style.setProperty('--cols', stops.map((s) => (s.classList.contains('is-open') ? '2.4fr' : '1fr')).join(' '));
    if (!anyOpen) path.style.removeProperty('--cols');
  }

  function setOpen(stop, open) {
    stop.classList.toggle('is-open', open);
    stop.querySelector('.xp__head').setAttribute('aria-expanded', String(open));
    const panel = stop.querySelector('.xp__panel');
    if (open) panel.removeAttribute('inert'); else panel.setAttribute('inert', '');
  }

  stops.forEach((stop) => {
    stop.querySelector('.xp__head').addEventListener('click', () => {
      const willOpen = !stop.classList.contains('is-open');
      stops.forEach((s) => setOpen(s, false));
      if (willOpen) setOpen(stop, true);
      layout();
    });
  });
  layout();
})();

/* ---------- Community: open and close rows (one open at a time) ---------- */
(function () {
  const rows = Array.from(document.querySelectorAll('.cm__row'));
  function setOpen(row, open) {
    row.classList.toggle('is-open', open);
    row.querySelector('.cm__head').setAttribute('aria-expanded', String(open));
    const more = row.querySelector('.cm__more');
    if (open) more.removeAttribute('inert'); else more.setAttribute('inert', '');
  }
  rows.forEach((row) => {
    row.querySelector('.cm__head').addEventListener('click', () => {
      const willOpen = !row.classList.contains('is-open');
      rows.forEach((r) => setOpen(r, false));
      if (willOpen) setOpen(row, true);
    });
  });
})();

/* ---------- Skills: render tiles with hover tooltips ---------- */
const rows = {
  advanced: document.getElementById('skillsAdvanced'),
  working: document.getElementById('skillsWorking'),
  beginner: document.getElementById('skillsBeginner')
};

SKILLS.forEach((s, i) => {
  const btn = el('button', 'skill');
  btn.type = 'button';
  btn.style.animationDelay = '-' + ((i * 0.7) % 4.6).toFixed(1) + 's';
  btn.setAttribute('aria-label', s.name + ', ' + LEVEL_LABEL[s.level] + '. ' + s.used);

  const icon = el('span', 'skill__icon');
  if (s.img) {
    const img = document.createElement('img');
    img.src = 'Images/' + s.img;
    img.alt = '';
    img.loading = 'lazy';
    icon.appendChild(img);
  } else {
    icon.appendChild(el('span', 'skill__letters', s.letters || s.name.slice(0, 2)));
  }

  const tip = el('span', 'skill__tip');
  tip.setAttribute('aria-hidden', 'true');
  tip.append(el('b', '', s.name), el('em', '', LEVEL_LABEL[s.level]), document.createTextNode(s.used));

  btn.append(icon, el('span', 'skill__name', s.name), tip);

  // Keep the tooltip inside the viewport on narrow screens
  const place = () => requestAnimationFrame(() => {
    tip.style.transform = 'translateX(-50%)';
    const r = tip.getBoundingClientRect();
    const pad = 8;
    let shift = 0;
    if (r.left < pad) shift = pad - r.left;
    else if (r.right > window.innerWidth - pad) shift = window.innerWidth - pad - r.right;
    if (shift) tip.style.transform = 'translateX(calc(-50% + ' + shift + 'px))';
  });
  btn.addEventListener('mouseenter', place);
  btn.addEventListener('focus', place);

  rows[s.level].appendChild(btn);
});

/* ---------- Highlight the current section in the nav ---------- */
const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
const sectionMap = new Map();
navLinks.forEach((a) => {
  const target = document.querySelector(a.getAttribute('href'));
  if (target) sectionMap.set(target, a);
});

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((a) => a.classList.remove('is-current'));
        sectionMap.get(entry.target).classList.add('is-current');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sectionMap.forEach((_, section) => io.observe(section));
}