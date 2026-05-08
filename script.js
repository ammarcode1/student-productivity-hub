/* ============================================================
   Student Productivity Hub — script.js
   All features: Pomodoro, Todos, Goals, Notes, Habits,
   Focus Mode, Theme, Stats, Quotes, DateTime
   ============================================================ */

// ─── UTILITY: localStorage helpers ────────────────────────────
const store = {
  get: (key, fallback = null) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set: (key, val) => {
    try { localStorage.setItem(key, JSON.stringify(val)); }
    catch { console.warn('localStorage unavailable'); }
  }
};

// ─── STATE ────────────────────────────────────────────────────
let todos     = store.get('sph_todos',  []);
let goals     = store.get('sph_goals',  []);
let notes     = store.get('sph_notes',  []);
let habits    = store.get('sph_habits', []);
let pomoSessions = store.get('sph_pomo_sessions', 0);
let currentFilter = 'all';

// ─── MOTIVATIONAL QUOTES ──────────────────────────────────────
const quotes = [
  { text: "The secret of getting ahead is getting started.",             author: "Mark Twain" },
  { text: "It always seems impossible until it's done.",                 author: "Nelson Mandela" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
  { text: "Dream it. Wish it. Do it.",                                   author: "Unknown" },
  { text: "Great things never come from comfort zones.",                 author: "Unknown" },
  { text: "Success doesn't just find you. You have to go out and get it.", author: "Unknown" },
  { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" },
  { text: "Don't stop when you're tired. Stop when you're done.",        author: "Unknown" },
  { text: "Wake up with determination. Go to bed with satisfaction.",    author: "Unknown" },
  { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" },
  { text: "Little things make big days.",                                author: "Unknown" },
  { text: "It's going to be hard, but hard does not mean impossible.",   author: "Unknown" },
  { text: "Don't wait for opportunity. Create it.",                      author: "Unknown" },
  { text: "Sometimes we're tested not to show our weaknesses, but to discover our strengths.", author: "Unknown" },
  { text: "The key to success is to focus on goals, not obstacles.",     author: "Unknown" },
  { text: "Dream bigger. Do bigger.",                                    author: "Unknown" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "Believe you can and you're halfway there.",                   author: "Theodore Roosevelt" },
  { text: "Your limitation — it's only your imagination.",               author: "Unknown" },
  { text: "Study hard what interests you the most in the most undisciplined, irreverent and original manner.", author: "Richard Feynman" }
];

// Focus tips
const focusTips = [
  "Put your phone face-down while studying.",
  "Use the Pomodoro technique: 25 min work, 5 min break.",
  "Drink water before and during your study session.",
  "Study in natural light whenever possible.",
  "Clear your desk before starting — clutter kills focus.",
  "Break big tasks into small, actionable steps.",
  "Tell someone your goals — accountability helps.",
  "Avoid multitasking. One task at a time wins.",
  "Start with the hardest task when your energy is highest.",
  "Review your notes within 24 hours to retain more."
];

// ─── LOADING SCREEN ───────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1100);
});

// ─── THEME ────────────────────────────────────────────────────
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icons  = ['themeIcon', 'themeIconMobile'];
  const labels = ['themeLabel'];
  icons.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = theme === 'dark' ? 'ph-bold ph-sun' : 'ph-bold ph-moon';
  });
  labels.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
  });
  store.set('sph_theme', theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
document.getElementById('themeToggleMobile')?.addEventListener('click', toggleTheme);
applyTheme(store.get('sph_theme', 'dark'));

// ─── DATE / TIME / GREETING ───────────────────────────────────
function updateDateTime() {
  const now  = new Date();
  const hour = now.getHours();

  // Greeting
  let greet = 'Good Morning';
  if (hour >= 12 && hour < 17)      greet = 'Good Afternoon';
  else if (hour >= 17 && hour < 21) greet = 'Good Evening';
  else if (hour >= 21 || hour < 5)  greet = 'Good Night';

  const el = document.getElementById('greetingTime');
  if (el) el.textContent = greet;

  // Live clock
  const dtEl = document.getElementById('liveDateTime');
  if (dtEl) {
    const opts = { weekday:'long', year:'numeric', month:'long', day:'numeric',
                   hour:'2-digit', minute:'2-digit', second:'2-digit' };
    dtEl.textContent = now.toLocaleDateString('en-US', opts);
  }
}
updateDateTime();
setInterval(updateDateTime, 1000);

// ─── STUDENT NAME ─────────────────────────────────────────────
function loadName() {
  const name = store.get('sph_name', 'Student');
  document.getElementById('studentName').textContent = name;
}
loadName();

document.getElementById('editNameBtn')?.addEventListener('click', () => {
  document.getElementById('nameInput').value = store.get('sph_name', '');
  document.getElementById('nameModal').classList.add('active');
});
document.getElementById('cancelNameBtn')?.addEventListener('click', () => {
  document.getElementById('nameModal').classList.remove('active');
});
document.getElementById('saveNameBtn')?.addEventListener('click', () => {
  const val = document.getElementById('nameInput').value.trim();
  if (val) {
    store.set('sph_name', val);
    document.getElementById('studentName').textContent = val;
  }
  document.getElementById('nameModal').classList.remove('active');
});
document.getElementById('nameInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('saveNameBtn').click();
});

// ─── SECTION NAVIGATION ───────────────────────────────────────
function navigateTo(sectionId) {
  // Hide all sections
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(sectionId);
  if (target) target.classList.add('active');

  // Update sidebar links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === sectionId);
  });
  // Update mobile nav
  document.querySelectorAll('.mob-nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === sectionId);
  });

  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('active');
}

document.querySelectorAll('.nav-link, .mob-nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(link.dataset.section);
  });
});

// Hamburger menu
document.getElementById('hamburger')?.addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('active');
});
document.getElementById('sidebarOverlay')?.addEventListener('click', () => {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('active');
});

// ─── MOTIVATIONAL QUOTES ──────────────────────────────────────
let currentQuoteIdx = Math.floor(Math.random() * quotes.length);

function showQuote(idx) {
  const q = quotes[idx];
  const textEl   = document.getElementById('quoteText');
  const authorEl = document.getElementById('quoteAuthor');
  if (!textEl || !authorEl) return;

  textEl.classList.add('fading');
  setTimeout(() => {
    textEl.textContent   = `"${q.text}"`;
    authorEl.textContent = `— ${q.author}`;
    textEl.classList.remove('fading');
  }, 350);
}
showQuote(currentQuoteIdx);

document.getElementById('refreshQuote')?.addEventListener('click', () => {
  let next;
  do { next = Math.floor(Math.random() * quotes.length); }
  while (next === currentQuoteIdx && quotes.length > 1);
  currentQuoteIdx = next;
  showQuote(currentQuoteIdx);
});

// ─── STATS ────────────────────────────────────────────────────
function updateStats() {
  const total     = todos.length;
  const completed = todos.filter(t => t.done).length;
  const percent   = total ? Math.round((completed / total) * 100) : 0;

  document.getElementById('statTotal').textContent     = total;
  document.getElementById('statCompleted').textContent = completed;
  document.getElementById('statPercent').textContent   = percent + '%';
  document.getElementById('statSessions').textContent  = pomoSessions;

  document.getElementById('progressFill').style.width  = percent + '%';
  document.getElementById('progressLabel').textContent  = `${completed} / ${total} tasks`;

  // Filter badge counts
  document.getElementById('fAll').textContent    = total;
  document.getElementById('fActive').textContent = total - completed;
  document.getElementById('fDone').textContent   = completed;

  // Task counter
  const remaining = total - completed;
  document.getElementById('todoCounter').textContent =
    `${remaining} task${remaining !== 1 ? 's' : ''} remaining`;
}

// ─── TODO LIST ────────────────────────────────────────────────
function renderTodos() {
  const list = document.getElementById('todoList');
  const empty = document.getElementById('todoEmpty');
  list.innerHTML = '';

  const filtered = todos.filter(t => {
    if (currentFilter === 'active') return !t.done;
    if (currentFilter === 'done')   return  t.done;
    return true;
  });

  empty.style.display = filtered.length === 0 ? 'flex' : 'none';

  filtered.forEach(todo => {
    const li = document.createElement('li');
    li.className = `todo-item${todo.done ? ' done' : ''}`;
    li.innerHTML = `
      <button class="todo-check" data-id="${todo.id}" title="Toggle complete">
        ${todo.done ? '<i class="ph-bold ph-check"></i>' : ''}
      </button>
      <span class="todo-text">${escapeHtml(todo.text)}</span>
      <span class="priority-badge priority-${todo.priority}">${todo.priority}</span>
      <button class="todo-del" data-id="${todo.id}" title="Delete task">
        <i class="ph-bold ph-trash"></i>
      </button>
    `;
    list.appendChild(li);
  });

  updateStats();
}

function addTodo() {
  const input = document.getElementById('todoInput');
  const priority = document.getElementById('todoPriority').value;
  const text = input.value.trim();
  if (!text) { shakeEl(input); return; }

  todos.push({ id: Date.now(), text, done: false, priority });
  store.set('sph_todos', todos);
  input.value = '';
  renderTodos();
}

function toggleTodo(id) {
  const t = todos.find(t => t.id === id);
  if (t) { t.done = !t.done; store.set('sph_todos', todos); renderTodos(); }
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  store.set('sph_todos', todos);
  renderTodos();
}

document.getElementById('addTodoBtn')?.addEventListener('click', addTodo);
document.getElementById('todoInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') addTodo();
});

document.getElementById('todoList')?.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  if (btn.classList.contains('todo-check')) toggleTodo(id);
  if (btn.classList.contains('todo-del'))   deleteTodo(id);
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTodos();
  });
});

document.getElementById('clearCompleted')?.addEventListener('click', () => {
  todos = todos.filter(t => !t.done);
  store.set('sph_todos', todos);
  renderTodos();
});

renderTodos();

// ─── GOALS ────────────────────────────────────────────────────
function renderGoals() {
  const list  = document.getElementById('goalList');
  const empty = document.getElementById('goalEmpty');
  list.innerHTML = '';

  empty.style.display = goals.length === 0 ? 'flex' : 'none';

  goals.forEach(g => {
    const li = document.createElement('li');
    li.className = `goal-item${g.done ? ' done' : ''}`;
    li.innerHTML = `
      <button class="goal-check-btn" data-id="${g.id}">
        ${g.done ? '<i class="ph-bold ph-check"></i>' : ''}
      </button>
      <span class="goal-text">${escapeHtml(g.text)}</span>
      <button class="goal-del" data-id="${g.id}"><i class="ph-bold ph-trash"></i></button>
    `;
    list.appendChild(li);
  });

  // Update goals progress
  const total     = goals.length;
  const completed = goals.filter(g => g.done).length;
  const pct       = total ? Math.round((completed / total) * 100) : 0;
  document.getElementById('goalsProgressFill').style.width   = pct + '%';
  document.getElementById('goalsProgressLabel').textContent  = `${completed} / ${total}`;
}

function addGoal() {
  const input = document.getElementById('goalInput');
  const text  = input.value.trim();
  if (!text) { shakeEl(input); return; }

  goals.push({ id: Date.now(), text, done: false });
  store.set('sph_goals', goals);
  input.value = '';
  renderGoals();
}

document.getElementById('addGoalBtn')?.addEventListener('click', addGoal);
document.getElementById('goalInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') addGoal();
});

document.getElementById('goalList')?.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  if (btn.classList.contains('goal-check-btn')) {
    const g = goals.find(g => g.id === id);
    if (g) { g.done = !g.done; store.set('sph_goals', goals); renderGoals(); }
  }
  if (btn.classList.contains('goal-del')) {
    goals = goals.filter(g => g.id !== id);
    store.set('sph_goals', goals);
    renderGoals();
  }
});

renderGoals();

// ─── QUICK NOTES ──────────────────────────────────────────────
function renderNotes() {
  const grid  = document.getElementById('notesGrid');
  const empty = document.getElementById('notesEmpty');
  grid.innerHTML = '';

  empty.style.display = notes.length === 0 ? 'flex' : 'none';

  [...notes].reverse().forEach(n => {
    const div = document.createElement('div');
    div.className = `note-card note-${n.color}`;
    div.innerHTML = `
      <button class="note-del-btn" data-id="${n.id}"><i class="ph-bold ph-x"></i></button>
      <p class="note-body">${escapeHtml(n.text)}</p>
      <span class="note-timestamp">${n.timestamp}</span>
    `;
    grid.appendChild(div);
  });

  grid.querySelectorAll('.note-del-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      notes = notes.filter(n => n.id !== Number(btn.dataset.id));
      store.set('sph_notes', notes);
      renderNotes();
    });
  });
}

document.getElementById('addNoteBtn')?.addEventListener('click', () => {
  const ta    = document.getElementById('noteTextarea');
  const color = document.getElementById('noteColor').value;
  const text  = ta.value.trim();
  if (!text) { shakeEl(ta); return; }

  const now = new Date();
  notes.push({
    id: Date.now(),
    text, color,
    timestamp: now.toLocaleDateString('en-US', { month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' })
  });
  store.set('sph_notes', notes);
  ta.value = '';
  renderNotes();
});

renderNotes();

// ─── HABIT TRACKER ────────────────────────────────────────────
const DAYS = ['Mo','Tu','We','Th','Fr','Sa','Su'];

function getTodayDayIndex() {
  const d = new Date().getDay(); // 0=Sun
  return d === 0 ? 6 : d - 1;   // convert to Mo=0…Su=6
}

function calcStreak(habit) {
  // Count consecutive days checked ending today
  let streak = 0;
  const today = getTodayDayIndex();
  for (let i = today; i >= 0; i--) {
    if (habit.days[i]) streak++;
    else break;
  }
  return streak;
}

function renderHabits() {
  const container = document.getElementById('habitList');
  const empty     = document.getElementById('habitEmpty');
  container.innerHTML = '';

  empty.style.display = habits.length === 0 ? 'flex' : 'none';

  habits.forEach(h => {
    const streak = calcStreak(h);
    const div = document.createElement('div');
    div.className = 'habit-item';
    div.innerHTML = `
      <span class="habit-name">${escapeHtml(h.name)}</span>
      <div class="habit-days" data-id="${h.id}">
        ${DAYS.map((d, i) => `
          <button class="habit-day${h.days[i] ? ' checked' : ''}" data-day="${i}" title="${d}">
            ${d}
          </button>`).join('')}
      </div>
      <span class="habit-streak">${streak > 0 ? `🔥 ${streak}d` : ''}</span>
      <button class="habit-del" data-id="${h.id}"><i class="ph-bold ph-trash"></i></button>
    `;
    container.appendChild(div);
  });

  container.querySelectorAll('.habit-days button.habit-day').forEach(btn => {
    btn.addEventListener('click', () => {
      const id  = Number(btn.closest('.habit-days').dataset.id);
      const day = Number(btn.dataset.day);
      const h   = habits.find(h => h.id === id);
      if (h) { h.days[day] = !h.days[day]; store.set('sph_habits', habits); renderHabits(); }
    });
  });

  container.querySelectorAll('.habit-del').forEach(btn => {
    btn.addEventListener('click', () => {
      habits = habits.filter(h => h.id !== Number(btn.dataset.id));
      store.set('sph_habits', habits);
      renderHabits();
    });
  });
}

document.getElementById('addHabitBtn')?.addEventListener('click', () => {
  const input = document.getElementById('habitInput');
  const name  = input.value.trim();
  if (!name) { shakeEl(input); return; }

  habits.push({ id: Date.now(), name, days: [false,false,false,false,false,false,false] });
  store.set('sph_habits', habits);
  input.value = '';
  renderHabits();
});

document.getElementById('habitInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('addHabitBtn').click();
});

renderHabits();

// ─── POMODORO TIMER ───────────────────────────────────────────
const TIMER_MODES = {
  pomodoro: { time: 1500, label: 'Focus Time' },
  short:    { time: 300,  label: 'Short Break' },
  long:     { time: 900,  label: 'Long Break' }
};

let timerInterval  = null;
let timerRunning   = false;
let timerTotal     = 1500;
let timerRemaining = 1500;
let timerMode      = 'pomodoro';

const CIRCUMFERENCE = 2 * Math.PI * 116; // r=116

function updateTimerUI() {
  const mins = String(Math.floor(timerRemaining / 60)).padStart(2, '0');
  const secs = String(timerRemaining % 60).padStart(2, '0');
  document.getElementById('timerTime').textContent = `${mins}:${secs}`;
  document.getElementById('timerMode').textContent = TIMER_MODES[timerMode].label;

  // Ring progress
  const pct    = timerRemaining / timerTotal;
  const offset = CIRCUMFERENCE * (1 - pct);
  const ring   = document.getElementById('timerRing');
  if (ring) {
    ring.setAttribute('stroke-dasharray', CIRCUMFERENCE);
    ring.setAttribute('stroke-dashoffset', offset);
  }
}

function startTimer() {
  if (timerRunning) return;
  timerRunning = true;
  document.getElementById('startTimer').innerHTML = '<i class="ph-bold ph-pause"></i> Pause';

  timerInterval = setInterval(() => {
    timerRemaining--;
    updateTimerUI();

    if (timerRemaining <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      document.getElementById('startTimer').innerHTML = '<i class="ph-bold ph-play"></i> Start';
      timerComplete();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  document.getElementById('startTimer').innerHTML = '<i class="ph-bold ph-play"></i> Resume';
}

function resetTimer() {
  clearInterval(timerInterval);
  timerRunning   = false;
  timerRemaining = timerTotal;
  document.getElementById('startTimer').innerHTML = '<i class="ph-bold ph-play"></i> Start';
  updateTimerUI();
}

function skipTimer() {
  clearInterval(timerInterval);
  timerRunning   = false;
  timerRemaining = 0;
  document.getElementById('startTimer').innerHTML = '<i class="ph-bold ph-play"></i> Start';
  updateTimerUI();
}

function timerComplete() {
  // Sound notification using Web Audio API
  playBeep();

  // Increment sessions if it was a pomodoro
  if (timerMode === 'pomodoro') {
    pomoSessions++;
    store.set('sph_pomo_sessions', pomoSessions);
    document.getElementById('pomoCount').textContent = pomoSessions;
    updateStats();
    renderSessionDots();
  }

  // Browser notification
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('⏰ Time\'s up!', {
      body: timerMode === 'pomodoro' ? 'Great focus session! Take a break.' : 'Break over. Back to work!',
      icon: '⚡'
    });
  }
}

function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 150, 300].forEach(delay => {
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime + delay / 1000);
      gain.gain.setValueAtTime(0.3, ctx.currentTime + delay / 1000);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay / 1000 + 0.4);
      osc.start(ctx.currentTime + delay / 1000);
      osc.stop(ctx.currentTime + delay / 1000 + 0.5);
    });
  } catch (e) { /* AudioContext not supported */ }
}

function renderSessionDots() {
  const container = document.getElementById('sessionDots');
  if (!container) return;
  container.innerHTML = '';
  const count = Math.min(pomoSessions, 8);
  for (let i = 0; i < 4; i++) {
    const dot = document.createElement('div');
    dot.className = `session-dot${i < count ? ' filled' : ''}`;
    container.appendChild(dot);
  }
}

// Start/pause toggle
document.getElementById('startTimer')?.addEventListener('click', () => {
  timerRunning ? pauseTimer() : startTimer();
});
document.getElementById('resetTimer')?.addEventListener('click', resetTimer);
document.getElementById('skipTimer')?.addEventListener('click', skipTimer);

// Mode buttons
document.querySelectorAll('.pomo-mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pomo-mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    timerMode      = btn.dataset.mode;
    timerTotal     = TIMER_MODES[timerMode].time;
    timerRemaining = timerTotal;
    resetTimer();
  });
});

// Request notification permission
if ('Notification' in window && Notification.permission === 'default') {
  Notification.requestPermission();
}

document.getElementById('pomoCount').textContent = pomoSessions;
renderSessionDots();
updateTimerUI();

// Inject SVG gradient for timer ring dynamically
const svg = document.querySelector('.timer-svg');
if (svg) {
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = `
    <linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%"   stop-color="#7C6FE0"/>
      <stop offset="100%" stop-color="#5EEAD4"/>
    </linearGradient>`;
  svg.prepend(defs);
  document.getElementById('timerRing').setAttribute('stroke', 'url(#timerGrad)');
}

// ─── FOCUS MODE ───────────────────────────────────────────────
let focusActive = false;
let focusInterval = null;

// Cycle focus tips
let tipIdx = 0;
function cycleTip() {
  tipIdx = (tipIdx + 1) % focusTips.length;
  const el = document.getElementById('focusTip');
  if (el) el.textContent = 'Tip: ' + focusTips[tipIdx];
}

document.getElementById('focusBtn')?.addEventListener('click', () => {
  focusActive = !focusActive;
  const btn = document.getElementById('focusBtn');
  const orb = document.getElementById('focusOrb');
  const status = document.getElementById('focusStatus');
  const desc   = document.getElementById('focusDesc');

  if (focusActive) {
    orb.classList.add('active');
    status.textContent = '🧠 Focus Active';
    desc.textContent   = 'You are in the zone. Keep going!';
    btn.innerHTML      = '<i class="ph-bold ph-stop"></i> End Focus';
    focusInterval      = setInterval(cycleTip, 8000);
  } else {
    orb.classList.remove('active');
    status.textContent = 'Ready to Focus?';
    desc.textContent   = 'Press Start Focus to begin a distraction-free session.';
    btn.innerHTML      = '<i class="ph-bold ph-play"></i> Start Focus';
    clearInterval(focusInterval);
  }
});

// Ambient sounds (using oscillator-based synth tones for demo)
let ambientNode = null;
let ambientCtx  = null;

function stopAmbient() {
  if (ambientNode) {
    try { ambientNode.stop(); } catch {}
    ambientNode = null;
  }
  if (ambientCtx) {
    try { ambientCtx.close(); } catch {}
    ambientCtx = null;
  }
}

function playAmbient(type) {
  stopAmbient();
  if (type === 'none') return;

  try {
    ambientCtx = new (window.AudioContext || window.webkitAudioContext)();
    const masterGain = ambientCtx.createGain();
    masterGain.gain.value = 0.08;
    masterGain.connect(ambientCtx.destination);

    // Create layered noise for each ambient type
    const bufLen = ambientCtx.sampleRate * 4;
    const buf    = ambientCtx.createBuffer(1, bufLen, ambientCtx.sampleRate);
    const data   = buf.getChannelData(0);

    if (type === 'rain') {
      for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * 0.6;
    } else if (type === 'cafe') {
      for (let i = 0; i < bufLen; i++) data[i] = Math.sin(i * 0.003) * 0.3 + (Math.random() * 2 - 1) * 0.15;
    } else if (type === 'forest') {
      for (let i = 0; i < bufLen; i++) data[i] = Math.sin(i * 0.001) * 0.2 + (Math.random() * 2 - 1) * 0.1;
    }

    const filter = ambientCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = type === 'rain' ? 3000 : type === 'cafe' ? 1500 : 800;

    const source = ambientCtx.createBufferSource();
    source.buffer = buf;
    source.loop   = true;
    source.connect(filter);
    filter.connect(masterGain);
    source.start();
    ambientNode = source;
  } catch (e) { console.warn('Web Audio not supported for ambient sounds'); }
}

document.querySelectorAll('.ambient-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ambient-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    playAmbient(btn.dataset.sound);
  });
});

// ─── UTILITY: shake animation for validation ──────────────────
function shakeEl(el) {
  el.style.animation = 'none';
  el.offsetHeight; // reflow
  el.style.animation = 'shake 0.4s ease';
  setTimeout(() => { el.style.animation = ''; }, 450);
}

// Inject shake keyframe
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%,100%{ transform: translateX(0); }
    20%    { transform: translateX(-6px); }
    40%    { transform: translateX(6px); }
    60%    { transform: translateX(-4px); }
    80%    { transform: translateX(4px); }
  }
`;
document.head.appendChild(style);

// ─── UTILITY: HTML escape ─────────────────────────────────────
function escapeHtml(text) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

// ─── KEYBOARD SHORTCUTS ───────────────────────────────────────
document.addEventListener('keydown', e => {
  // Ctrl/Cmd + T = toggle theme
  if ((e.ctrlKey || e.metaKey) && e.key === 't') {
    e.preventDefault();
    toggleTheme();
  }
  // Escape = close modal / sidebar
  if (e.key === 'Escape') {
    document.getElementById('nameModal')?.classList.remove('active');
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebarOverlay')?.classList.remove('active');
  }
});

// ─── INIT: initial stats render ───────────────────────────────
updateStats();

console.log('%c⚡ Student Productivity Hub loaded!', 'color:#7C6FE0;font-weight:bold;font-size:14px');
