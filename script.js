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

/* ---------- Skills (level = advanced | intermediate | working | beginner) ----------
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
  { level: 'advanced', name: 'Git and GitHub', img: 'git.svg', used: 'Every project I have built.' },
  { level: 'advanced', name: 'SQL', img: 'sql.svg', used: 'The database course, an IT ticket system, and MyReccBox.' },
  { level: 'advanced', name: 'FastAPI', img: 'fastapi.svg', used: 'The AEGIS backend.' },
  { level: 'advanced', name: 'MongoDB', img: 'mongo.svg', used: 'The capstone anti-procrastination website.' },
  { level: 'advanced', name: 'Firebase', img: 'firebase.svg', used: 'The backend for the Recipe8 Android app.' },
  { level: 'advanced', name: 'Claude Code', img: 'claudecode.svg', used: 'MyReccBox, PawStructured and the vibe-coding workshop I hosted.' },

  { level: 'intermediate', name: 'OpenAI API', img: 'openai.svg', used: 'AEGIS and the Meta-Feedback system.' },
  { level: 'intermediate', name: 'Gemini API', img: 'gemini.svg', used: 'PawStructured and Recipe8.' },
  { level: 'intermediate', name: 'TypeScript', img: 'typescript.svg', used: 'MyReccBox, the Next.js frontend.' },
  { level: 'intermediate', name: 'React', img: 'react.svg', used: 'An IT ticket system and the database course.' },
  { level: 'intermediate', name: 'Next.js', img: 'nextjs.svg', used: 'MyReccBox, built solo with the App Router.' },
  { level: 'intermediate', name: 'LangGraph', img: 'langgraph.svg', letters: 'LG', used: 'The AEGIS agent graph.' },
  { level: 'intermediate', name: 'RAG with Chroma', img: 'rag.svg', letters: 'Ch', used: 'Cysterhood, a PCOS education assistant.' },
  { level: 'intermediate', name: 'PostgreSQL', img: 'postgresql.svg', used: 'MyReccBox, on Supabase.' },
  { level: 'intermediate', name: 'Supabase', img: 'supabase.svg', letters: 'Su', used: 'MyReccBox. Learned it during the hackathon.' },
  { level: 'intermediate', name: 'Google Cloud', img: 'googlecloud.svg', used: 'The backend of an IT ticket system.' },
  { level: 'intermediate', name: 'Cursor', img: 'cursor.svg', used: 'Part of my everyday build workflow.' },
  { level: 'intermediate', name: 'CI/CD', img: 'githubactions.svg', used: 'GitHub Actions for a class project.' },

  { level: 'working', name: 'Docker', img: 'docker.svg', used: 'Used in class to run an ML project.' },
  { level: 'working', name: 'Kubernetes', img: 'kubernetes.svg', letters: 'K8s', used: '' },
  { level: 'working', name: 'C++', img: 'c-plus.svg', letters: 'C++', used: '' },

  { level: 'beginner', name: 'AWS', img: 'aws.svg', used: 'Used AWS Kiro while building MyReccBox.' },
  { level: 'beginner', name: 'Go', img: 'go.svg', letters: 'Go', used: 'One small project.' }
];

const LEVEL_LABEL = { advanced: 'Advanced', intermediate: 'Intermediate', working: 'Working knowledge', beginner: 'Beginner' };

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
const skillsBox = document.getElementById('skillsAll');

SKILLS.forEach((s) => {
  const btn = el('button', 'skill');
  btn.type = 'button';
  btn.setAttribute('aria-label', s.name + ', ' + LEVEL_LABEL[s.level] + (s.used ? '. ' + s.used : ''));

  const icon = el('span', 'skill__icon');
  const letters = () => el('span', 'skill__letters', s.letters || s.name.slice(0, 2));
  if (s.img) {
    const img = document.createElement('img');
    img.src = 'Images/' + s.img;
    img.alt = '';
    img.loading = 'lazy';
    // If the logo file is not in /Images yet, show letters instead of a broken image
    img.addEventListener('error', () => icon.replaceChildren(letters()));
    icon.appendChild(img);
  } else {
    icon.appendChild(letters());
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

  skillsBox.appendChild(btn);
});

/* ---------- Beyond the code: robot check + chat with a typing delay ---------- */
(function () {
  const section = document.getElementById('beyond');
  if (!section) return;

  // 1. "I'm not a robot" ticks itself when the section scrolls into view. Click to replay.
  const cap = document.getElementById('btCap');
  const capMsg = document.getElementById('btCapMsg');
  let capTimer;
  function verify() {
    clearTimeout(capTimer);
    cap.classList.remove('is-verified');
    capMsg.textContent = 'Checking...';
    capTimer = setTimeout(() => {
      cap.classList.add('is-verified');
      capMsg.textContent = 'Verified human. Hi!';
    }, 900);
  }
  cap.addEventListener('click', verify);
  if ('IntersectionObserver' in window) {
    const once = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { verify(); once.disconnect(); }
    }, { threshold: 0.4 });
    once.observe(section);
  } else {
    verify();
  }

  // 2. Chat: tap a topic, see a typing indicator for 3 seconds, then the answer.
  const TYPING_MS = 3000;
  const TOPICS = {
    books: { label: 'Books', text: 'I’m chasing a 100-book goal, and I’m currently at 95. My favorites are mind-bending thrillers, heartbreaking sad books, or literally anything. If you have recommendations, send them my way!' },
    lang:  { label: 'Languages', text: 'I speak four languages (thanks to my mama) and I’m currently learning my fifth. I’m on a mission to learn to talk to both computers and humans. Oh, and birds and animals too hehe!' },
    craft: { label: 'Crafts', text: 'Paper flowers or clay art, I find utter satisfaction in making something myself (thanks to my baba). The joy doubles when I can give it to my family and friends.' },
    game:  { label: 'Gaming', text: 'I’m slowly getting my toes into gaming. I blame my friends and the internet. Best influence, honestly.' }
  };
  const reply = document.getElementById('btReply');
  const pills = Array.from(document.querySelectorAll('#btChat .bt__pick button'));
  let chatTimer;

  function show(key) {
    clearTimeout(chatTimer);
    const t = TOPICS[key];
    pills.forEach((p) => p.setAttribute('aria-pressed', String(p.dataset.k === key)));

    const you = el('div', 'bt__bub bt__bub--you bt__bub--in', t.label);
    const typing = el('div', 'bt__bub bt__bub--me bt__typing bt__bub--in');
    typing.setAttribute('role', 'status');
    typing.setAttribute('aria-label', 'Aisha is typing');
    for (let i = 0; i < 3; i++) typing.appendChild(el('span', 'bt__dot'));
    reply.replaceChildren(you, typing);

    chatTimer = setTimeout(() => {
      reply.replaceChildren(you, el('div', 'bt__bub bt__bub--me bt__bub--in', t.text));
    }, TYPING_MS);
  }
  pills.forEach((p) => p.addEventListener('click', () => show(p.dataset.k)));
})();

/* ---------- Contact form: sends through Web3Forms, no email app needed ---------- */
(function () {
  const form = document.getElementById('ctForm');
  if (!form) return;
  const sendBtn = document.getElementById('ctSend');
  const status = document.getElementById('ctStatus');
  const topic = document.getElementById('ctTopic');
  const msg = document.getElementById('ctMsg');
  const EMAIL = 'aishaar283@gmail.com';

  // The faint hint inside the message box changes with the topic, to nudge people to add details.
  const DEFAULT_HINT = 'Pick a topic above, then tell me what’s on your mind.';
  const HINTS = {
    'Full-time role': 'Which role is it, and at which company? A link or a few details is plenty.',
    'Collaboration': 'What would you like to build or work on together? A rough idea is plenty.',
    'Research opportunity': 'What’s the research about, and how could we work together? A link helps.',
    'Resume request': 'Which role or company is it for? (Optional, but it helps.)',
    'Just saying hi': 'Say anything! Books, languages, crafts, games, or whatever is on your mind.'
  };
  function setHint() { msg.placeholder = HINTS[topic.value] || DEFAULT_HINT; }
  topic.addEventListener('change', setHint);
  setHint();

  function say(text, cls) {
    status.className = 'ct__status' + (cls ? ' ' + cls : '');
    status.replaceChildren(document.createTextNode(text));
  }

  // Every "Request resume" button (hero and Contact) jumps to the form with the topic and message ready to go
  document.querySelectorAll('[data-resume]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      topic.value = 'Resume request';
      setHint();
      if (!msg.value.trim()) msg.value = 'Hi Aisha, could I get your resume?';
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      document.getElementById('ctName').focus({ preventScroll: true });
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    // Every field is required. Spaces alone do not count as an answer.
    const empty = ['name', 'email', 'topic', 'message'].find((k) => !(data[k] || '').trim());
    if (empty) {
      say('Please fill in every field.', 'is-err');
      const target = { name: 'ctName', email: 'ctEmail', topic: 'ctTopic', message: 'ctMsg' }[empty];
      document.getElementById(target).focus();
      return;
    }
    if (data.botcheck) { form.reset(); say('Thanks! Your note is on its way.', 'is-ok'); return; } // bots fill the hidden box
    delete data.botcheck;
    data.subject = 'Portfolio message: ' + data.topic;
    data.from_name = 'Portfolio contact form';

    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending...';
    say('');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.success) {
        form.reset();
        setHint();
        say('Got it. Thanks for reaching out, I’ll reply soon :)', 'is-ok');
      } else {
        throw new Error(out.message || 'Request failed');
      }
    } catch (err) {
      status.className = 'ct__status is-err';
      status.replaceChildren(document.createTextNode('That did not go through. Please try again later or just '));
      const a = document.createElement('a');
      a.href = 'mailto:' + EMAIL;
      a.textContent = 'email me';
      status.append(a, document.createTextNode('.'));
    } finally {
      sendBtn.disabled = false;
      sendBtn.textContent = 'Send it';
    }
  });
})();

/* ---------- Highlight the current section in the nav ---------- */
const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
const sectionMap = new Map();
navLinks.forEach((a) => {
  const target = document.querySelector(a.getAttribute('href'));
  if (target) sectionMap.set(target, a);
});

if ('IntersectionObserver' in window) {
  const topSection = document.getElementById('top'); // the hero has no nav link, so clear the highlight there
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.remove('is-current'));
      const link = sectionMap.get(entry.target);
      if (link) link.classList.add('is-current');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sectionMap.forEach((_, section) => io.observe(section));
  if (topSection) io.observe(topSection);
}