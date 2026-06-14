# 🌸 HerTime Care — Women's Wellness Web App

> A modern, professional multi-page women's wellness web application built with **HTML5**, **CSS3**, and **Vanilla JavaScript** — no frameworks, no dependencies, no sign-up required.

![HerTime Care](https://img.shields.io/badge/Status-Complete-rose) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## 🚀 Live Demo
Open `index.html` in any modern browser — no build step or server required.

---

## ✨ Features

### 📄 11 Fully-Responsive Pages
| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero, features overview, live dashboard stats, testimonials, CTA |
| About | `about.html` | Mission, vision, project overview, benefits |
| Period Tracker | `period-tracker.html` | Cycle prediction, fertility window, ovulation, interactive calendar |
| Nutrition | `nutrition.html` | 15+ foods, search & filter by category, meal recommendations |
| Exercise | `exercise.html` | 15 exercises, category filter, search, safety tips |
| Hydration | `hydration.html` | Water intake tracker, conic progress circle, daily log, LocalStorage |
| Mood Tracker | `mood.html` | 5 moods, weekly bar chart, history, AI-style insights |
| Self-Care | `selfcare.html` | Daily tip, motivation generator, breathing exercise, wellness checklist |
| Relaxation & Music | `music.html` | Tabbed YouTube playlists (Relax/Focus/Sleep/Meditation) |
| Emergency Support | `emergency.html` | Healthcare helplines, emergency contacts with call buttons |
| Contact | `contact.html` | Validated contact form, 6-item FAQ accordion |

### 🎨 Design System
- **Dark / Light mode** with system preference detection + localStorage persistence
- **Glassmorphism** navbar with blur effect
- **Scroll reveal** animations on all sections
- **Animated counters** on the home page
- **Toast notifications** for all user actions
- **Back-to-top** button
- **Loading screen** on every page
- Professional rose + plum gradient palette
- Playfair Display + DM Sans typography

### 🛠️ JavaScript Features
- LocalStorage persistence for all trackers (period, hydration, mood, checklist)
- Period cycle calculation (next period, fertility window, ovulation)
- Interactive calendar with colour-coded cycle phases
- Conic-gradient water circle that updates live
- Bar chart mood visualizer (last 7 days)
- Search + filter for nutrition and exercise
- Form validation with live error messages
- Box breathing interactive exercise
- Wellness checklist with daily reset
- Music playlist tab switcher with relaxation tip rotator

---

## 📁 Folder Structure

```
hertime/
├── index.html              # Home page
├── about.html              # About page
├── period-tracker.html     # Period Tracker
├── nutrition.html          # Nutrition Guide
├── exercise.html           # Exercise Library
├── hydration.html          # Hydration Tracker
├── mood.html               # Mood Tracker
├── selfcare.html           # Self-Care Hub
├── music.html              # Relaxation & Music
├── emergency.html          # Emergency Support
├── contact.html            # Contact + FAQ
├── css/
│   ├── style.css           # Design system, variables, shared components
│   ├── home.css            # Home page specific styles
│   └── pages.css           # All inner page styles
├── js/
│   ├── main.js             # Core: theme, toast, navbar, scroll reveal, counters
│   ├── components.js       # Navbar + footer injection (shared layout)
│   ├── period-tracker.js   # Cycle calculations + calendar
│   ├── hydration.js        # Water tracking + LocalStorage
│   ├── mood.js             # Mood log, chart, insights
│   ├── nutrition.js        # Food data + search/filter
│   ├── exercise.js         # Exercise data + search/filter
│   ├── selfcare.js         # Tips, motivations, activities
│   ├── music.js            # Playlist tabs + tip rotator
│   └── contact.js          # Form validation
└── README.md
```

---

## 🧑‍💻 Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5 | Semantic markup, accessibility attributes |
| CSS3 | Custom properties, Grid, Flexbox, animations, glassmorphism |
| Vanilla JS | DOM manipulation, LocalStorage, IntersectionObserver, ES6+ |
| Google Fonts | Playfair Display + DM Sans |
| YouTube Embed | Relaxation playlist iframes |

---

## 🏆 Resume Description

> **HerTime Care** — Women's Wellness Web Application | HTML5 · CSS3 · Vanilla JavaScript
>
> Built a comprehensive, multi-page wellness companion featuring period cycle prediction, hydration tracking, mood logging, nutrition guidance, and exercise recommendations. Implemented dark/light mode with localStorage persistence, scroll-reveal animations, animated counters, toast notifications, and a fully responsive design system using CSS custom properties. All data stored locally in the browser — no backend, no sign-up, instant load times.

---

## 📋 Key Technical Highlights (for interviews)

1. **CSS Custom Properties** for a complete design token system with dark mode support
2. **IntersectionObserver API** for performant scroll-reveal animations
3. **localStorage** for persistent data across sessions with daily-reset logic
4. **Conic gradient** CSS technique for the water circle progress indicator
5. **Component injection pattern** — shared navbar/footer rendered once in JS, injected into every page
6. **Form validation** without libraries — regex email check, live error display
7. **Modular JS** — each feature is a self-contained object with `init()`, `save()`, `render()` methods

---

## ⚠️ Disclaimer

HerTime Care provides general wellness information for educational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider.

---

*Made with 💗 · Designed for women's wellness · Open for contributions*
