/* ============================================================
   Mood Tracker — selection, history, weekly chart, insights
   ============================================================ */

const MoodTracker = {
  STORAGE_KEY: 'hertime_mood_log',

  MOODS: [
    { key: 'great',   emoji: '😄', label: 'Great',    value: 5 },
    { key: 'good',    emoji: '🙂', label: 'Good',     value: 4 },
    { key: 'okay',    emoji: '😐', label: 'Okay',     value: 3 },
    { key: 'low',     emoji: '😔', label: 'Low',      value: 2 },
    { key: 'stressed',emoji: '😣', label: 'Stressed', value: 1 }
  ],

  init() {
    if (!document.getElementById('mood-options')) return;
    this.load();
    this.renderOptions();
    this.renderHistory();
    this.renderChart();
    this.renderInsights();
  },

  load() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    this.log = saved ? JSON.parse(saved) : [];
  },

  save() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.log));
  },

  renderOptions() {
    const container = document.getElementById('mood-options');
    const today = new Date().toDateString();
    const todaysEntry = this.log.find(e => e.date === today);

    container.innerHTML = this.MOODS.map(m => `
      <button class="mood-btn ${todaysEntry && todaysEntry.mood === m.key ? 'selected' : ''}" data-mood="${m.key}">
        <span class="mood-emoji">${m.emoji}</span>
        <span>${m.label}</span>
      </button>
    `).join('');

    container.querySelectorAll('.mood-btn').forEach(btn => {
      btn.addEventListener('click', () => this.logMood(btn.dataset.mood));
    });
  },

  logMood(moodKey) {
    const today = new Date().toDateString();
    const existing = this.log.findIndex(e => e.date === today);
    const entry = { date: today, mood: moodKey, timestamp: Date.now() };

    if (existing >= 0) this.log[existing] = entry;
    else this.log.push(entry);

    // Keep only last 60 days
    this.log = this.log.slice(-60);
    this.save();

    this.renderOptions();
    this.renderHistory();
    this.renderChart();
    this.renderInsights();

    const mood = this.MOODS.find(m => m.key === moodKey);
    Toast.show(`Mood logged: ${mood.label} ${mood.emoji}`, 'success');
  },

  renderHistory() {
    const container = document.getElementById('mood-history-list');
    if (!container) return;
    const recent = [...this.log].reverse().slice(0, 7);

    if (!recent.length) {
      container.innerHTML = `<p class="text-muted text-sm">No mood entries yet. Select how you're feeling above to get started.</p>`;
      return;
    }

    container.innerHTML = recent.map(entry => {
      const mood = this.MOODS.find(m => m.key === entry.mood);
      const date = new Date(entry.date);
      const dateStr = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      return `
        <div class="mood-history-item">
          <span class="mhi-emoji">${mood.emoji}</span>
          <div>
            <div class="mhi-mood">${mood.label}</div>
            <div class="mhi-date">${dateStr}</div>
          </div>
        </div>`;
    }).join('');
  },

  renderChart() {
    const container = document.getElementById('mood-chart');
    if (!container) return;

    // Build last 7 days
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push(d);
    }

    container.innerHTML = days.map(d => {
      const entry = this.log.find(e => e.date === d.toDateString());
      const mood = entry ? this.MOODS.find(m => m.key === entry.mood) : null;
      const height = mood ? (mood.value / 5) * 100 : 4;
      const label = d.toLocaleDateString('en-US', { weekday: 'short' })[0];

      return `
        <div class="mood-bar-col">
          <span class="mb-emoji">${mood ? mood.emoji : ''}</span>
          <div class="mood-bar" style="height:${height}%"></div>
          <span class="mb-label">${label}</span>
        </div>`;
    }).join('');
  },

  renderInsights() {
    const container = document.getElementById('mood-insight');
    if (!container) return;

    if (this.log.length < 2) {
      container.innerHTML = `<strong>💡 Insight:</strong> Log your mood daily for at least a week to unlock personalized insights about your emotional patterns.`;
      return;
    }

    const recent = this.log.slice(-7);
    const avg = recent.reduce((sum, e) => sum + this.MOODS.find(m => m.key === e.mood).value, 0) / recent.length;

    let insight;
    if (avg >= 4) {
      insight = `You've been feeling great this week! Your average mood score is ${avg.toFixed(1)}/5. Keep up whatever you're doing — it's working. 🌟`;
    } else if (avg >= 3) {
      insight = `Your mood has been fairly balanced this week (avg ${avg.toFixed(1)}/5). Consider adding a short walk or relaxation session to boost your wellbeing.`;
    } else {
      insight = `Your mood has been on the lower side this week (avg ${avg.toFixed(1)}/5). Be gentle with yourself — check out our Self-Care page for some quick mood-lifting activities. 💗`;
    }

    container.innerHTML = `<strong>💡 Insight:</strong> ${insight}`;
  }
};

document.addEventListener('DOMContentLoaded', () => MoodTracker.init());
