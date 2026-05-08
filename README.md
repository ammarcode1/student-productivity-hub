# ⚡ Student Productivity Hub

A fully responsive, modern productivity dashboard built for university students — using only **HTML, CSS, and JavaScript**. Zero frameworks. Zero backend. Works 100% offline.

---

## 📁 Folder Structure

```
student-productivity-hub/
├── index.html       ← App structure & all UI sections
├── style.css        ← All styling (themes, animations, layout)
├── script.js        ← All logic (timer, todos, localStorage, etc.)
├── vercel.json      ← Vercel deployment config
└── README.md        ← This file
```

---

## 🚀 Run Locally

**Option 1 – Just double-click:**
Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari).

**Option 2 – With VS Code Live Server (recommended):**
1. Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code
2. Right-click `index.html` → "Open with Live Server"
3. App opens at `http://127.0.0.1:5500`

**Option 3 – Python local server:**
```bash
cd student-productivity-hub
python -m http.server 8000
# Visit http://localhost:8000
```

---

## ✨ Features

### Core Features
| Feature | Description |
|---|---|
| 🍅 Pomodoro Timer | 25/5/15 min modes, circular animated ring, sound alert |
| ✅ Task Manager | Add/delete/complete tasks, priority levels, filters, localStorage |
| 🎯 Daily Goals | Track daily intentions with progress bar |
| 📝 Quick Notes | Sticky-note style cards with 5 color themes |
| 🧠 Focus Mode | Breathing orb animation + ambient sound generator |
| 📅 Habit Tracker | 7-day grid with streak counter |
| 🌗 Dark/Light Mode | Smooth toggle, persists via localStorage |
| 📊 Productivity Stats | Live stats dashboard with completion percentage |
| 💬 Motivational Quotes | Random quotes with fade transitions |
| 🕐 Live Clock | Real-time date/time + context-aware greeting |

### Extra Features
- 🔊 **Web Audio API beep** when Pomodoro ends (3-tone chime)
- 🌊 **Ambient sounds** — Rain, Café, Forest (synthesized via Web Audio)
- ⌨️ **Keyboard shortcut** Ctrl+T to toggle theme, Escape to close modals
- 🔔 **Browser notifications** for Pomodoro completion (if permitted)
- 🏷️ **Task priority badges** — High / Normal / Low
- 📌 **Student name** editable and persisted in localStorage
- 📱 **Fully responsive** — desktop sidebar + mobile bottom nav

---

## 📄 File Explanations

### `index.html`
Semantic HTML5 structure. Divided into sections:
- Sidebar navigation (desktop)
- Mobile topbar + bottom navigation
- Loading screen overlay
- 7 app sections: Dashboard, Pomodoro, Tasks, Goals, Notes, Focus, Habits
- Modal for student name editing

### `style.css`
CSS custom properties (variables) drive both dark and light themes. Key sections:
- `:root` — accent palette, gradients, timing, layout vars
- `[data-theme="dark/light"]` — full theming via CSS variables
- Component styles: cards, buttons, timer, todo items, notes grid
- Responsive breakpoints: 1100px, 768px, 480px

### `script.js`
Vanilla JS with no dependencies. Key modules:
- `store` — localStorage helper (get/set with JSON parse/stringify)
- DateTime & greeting — updates every second
- Section navigation — SPA-like routing without a router
- Pomodoro engine — interval-based timer, Web Audio beeps
- Todo CRUD — full create/read/update/delete with filter
- Goals, Notes, Habits — full CRUD with localStorage persistence
- Focus Mode — breathing animation + ambient audio synthesis

---

## ☁️ Deploy to Vercel

### Method 1: Vercel CLI (Fastest)

```bash
# 1. Install Vercel CLI (requires Node.js)
npm install -g vercel

# 2. Navigate to project folder
cd student-productivity-hub

# 3. Deploy (follow the prompts)
vercel

# 4. For production deployment
vercel --prod
```

### Method 2: Vercel Dashboard (No CLI needed)

1. Go to [vercel.com](https://vercel.com) and create a free account
2. Click **"Add New Project"**
3. **Option A — Upload folder:**
   - Click "Import Git Repository" → then "Browse" to upload files
   - Upload all 4 files: `index.html`, `style.css`, `script.js`, `vercel.json`
4. **Option B — Via GitHub (recommended):**
   - Push your project to a GitHub repo:
     ```bash
     git init
     git add .
     git commit -m "Initial commit: Student Productivity Hub"
     git remote add origin https://github.com/YOUR_USERNAME/student-productivity-hub.git
     git push -u origin main
     ```
   - On Vercel dashboard → "Import Git Repository" → select your repo
   - Click **Deploy** — that's it!

5. Vercel gives you a live URL like:
   `https://student-productivity-hub.vercel.app`

> **Note:** The `vercel.json` file is already configured for static site deployment. No build step or configuration needed.

### Method 3: Drag & Drop on Vercel

1. Visit [vercel.com/new](https://vercel.com/new)
2. Drag and drop your entire project folder
3. Click Deploy

---

## 🔮 Future Improvements

- **Subjects/Courses tracker** — link tasks to specific courses
- **GPA Calculator** — input grades and calculate GPA
- **Google Calendar integration** — sync deadlines
- **Cloud sync** — Firebase for multi-device access
- **Pomodoro statistics chart** — weekly bar chart using Canvas API
- **Export to PDF** — study plan export
- **Assignment deadline reminders** — browser push notifications
- **Dark mode scheduled switching** — auto switch at sunset
- **Drag-and-drop task reordering** — using the HTML5 Drag API
- **Tags/categories for tasks** — filter by subject
- **Offline PWA support** — Service Worker + Web App Manifest

---

## 🛠️ Tech Stack

- HTML5 (semantic elements, Web Notifications API)
- CSS3 (custom properties, grid, flexbox, animations, glassmorphism)
- JavaScript ES6+ (localStorage, Web Audio API, Intersection Observer)
- Google Fonts: [Syne](https://fonts.google.com/specimen/Syne) + [DM Sans](https://fonts.google.com/specimen/DM+Sans)
- Icons: [Phosphor Icons](https://phosphoricons.com/)

---

## 📸 Color Palette

| Name | Hex |
|---|---|
| Primary Purple | `#7C6FE0` |
| Teal Accent | `#5EEAD4` |
| Warning Yellow | `#FFBB33` |
| Danger Red | `#FF6B6B` |
| Success Green | `#43C59E` |

---

Built with ❤️ for students, by a student mindset.
