/* ============================================================
   Self-Care — daily tips, motivation generator, activities
   ============================================================ */

const DAILY_TIPS = [
  'Take a warm bath with Epsom salts to ease muscle tension and cramps.',
  'Practice 5 minutes of deep breathing whenever you feel overwhelmed.',
  'Use a heating pad on your lower abdomen for natural cramp relief.',
  'Prioritize 7–9 hours of sleep — your body repairs itself best at rest.',
  'Journal three things you\'re grateful for before bed tonight.',
  'Step outside for 10 minutes of fresh air and natural light.',
  'Treat yourself to a favorite snack without guilt — your body needs fuel.',
  'Try a calming herbal tea like chamomile or peppermint this evening.',
  'Say no to something that drains you — protecting your energy is strength.',
  'Put on a comfort show, wrap in a blanket, and allow yourself to just rest.',
  'Call or text someone who makes you feel safe and cared for.',
  'Unplug from social media for just one hour and see how you feel.',
];

const MOTIVATIONS = [
  'Your body is doing incredible work — be patient and kind with it. 💗',
  'Rest is productive. Taking time for yourself is never wasted time.',
  'You are allowed to slow down. The world can wait.',
  'Small steps count. Today, just focus on getting through gently.',
  'You\'ve survived 100% of your hardest days. You\'ve got this one too.',
  'Self-care isn\'t selfish — it\'s essential maintenance for the only body you have.',
  'Progress isn\'t always visible. Trust the process and keep going.',
  'It\'s okay to say no today. Protecting your energy is a form of self-respect.',
  'You are worthy of comfort, rest, and softness — especially today.',
  'Be as gentle with yourself as you would be with someone you love.',
  'Your feelings are valid. All of them.',
  'Healing isn\'t linear. Be proud of every small win. 🌸',
];

const ACTIVITIES = [
  { title: 'Warm Bath Ritual', emoji: '🛁', desc: 'Soak in warm water with Epsom salts for 15–20 minutes to relax muscles and ease cramps.' },
  { title: 'Guided Meditation', emoji: '🧘', desc: 'A 10-minute guided meditation can lower stress hormones and genuinely improve mood.' },
  { title: 'Heat Therapy', emoji: '🔥', desc: 'Apply a heating pad to your lower abdomen or back for fast, natural cramp relief.' },
  { title: 'Cozy Reading Time', emoji: '📖', desc: 'Curl up with a good book and a warm drink — give your mind a break from screens.' },
  { title: 'Gentle Stretching', emoji: '🤸', desc: 'A short 10-min stretching routine can release tension built up from cramping and fatigue.' },
  { title: 'Skincare Self-Date', emoji: '🧖', desc: 'Take time for a calming skincare routine — face mask, moisturizer, and a little pampering.' },
  { title: 'Digital Detox Hour', emoji: '📵', desc: 'Put your phone away for an hour and notice how much calmer your mind feels afterward.' },
  { title: 'Creative Outlet', emoji: '🎨', desc: 'Draw, write, or craft something — creative expression can be deeply soothing and grounding.' },
];

const SelfCare = {
  init() {
    if (!document.getElementById('daily-tip')) return;
    this.renderDailyTip();
    this.renderActivities();
    document.getElementById('motivation-btn')?.addEventListener('click', () => this.generateMotivation());
    this.generateMotivation(true);
  },

  renderDailyTip() {
    const dayIndex = new Date().getDate() % DAILY_TIPS.length;
    document.getElementById('daily-tip').textContent = DAILY_TIPS[dayIndex];
  },

  generateMotivation(initial = false) {
    const el = document.getElementById('motivation-text');
    let random;
    do {
      random = MOTIVATIONS[Math.floor(Math.random() * MOTIVATIONS.length)];
    } while (random === el.textContent && MOTIVATIONS.length > 1 && !initial);

    el.style.opacity = 0;
    setTimeout(() => {
      el.textContent = random;
      el.style.opacity = 1;
    }, 200);

    if (!initial) Toast.show('New motivation generated 🌸', 'success');
  },

  renderActivities() {
    const grid = document.getElementById('activity-grid');
    if (!grid) return;
    grid.innerHTML = ACTIVITIES.map(a => `
      <div class="item-card reveal">
        <div class="item-banner"></div>
        <div class="item-body">
          <div class="item-emoji">${a.emoji}</div>
          <h3>${a.title}</h3>
          <p>${a.desc}</p>
        </div>
      </div>
    `).join('');
    if (typeof ScrollReveal !== 'undefined') ScrollReveal.init();
  }
};

document.addEventListener('DOMContentLoaded', () => SelfCare.init());
