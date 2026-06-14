/* ============================================================
   Hydration Tracker — Daily water goal, progress, history
   ============================================================ */

const Hydration = {
  STORAGE_KEY: 'hertime_hydration',

  init() {
    if (!document.getElementById('water-circle')) return;
    this.load();
    this.render();

    document.querySelectorAll('[data-add-water]').forEach(btn => {
      btn.addEventListener('click', () => this.addWater(parseInt(btn.dataset.addWater)));
    });

    document.getElementById('reset-water')?.addEventListener('click', () => this.reset());

    document.getElementById('save-goal')?.addEventListener('click', () => {
      const goal = parseInt(document.getElementById('water-goal-input').value);
      if (goal > 0) {
        this.data.goal = goal;
        this.save();
        this.render();
        Toast.show('Daily goal updated!', 'success');
      }
    });
  },

  load() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    const today = new Date().toDateString();
    if (saved) {
      this.data = JSON.parse(saved);
      // Reset if it's a new day
      if (this.data.date !== today) {
        this.data = { date: today, intake: 0, goal: this.data.goal || 2000, history: [] };
        this.save();
      }
    } else {
      this.data = { date: today, intake: 0, goal: 2000, history: [] };
      this.save();
    }
  },

  save() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.data));
  },

  addWater(amount) {
    this.data.intake += amount;
    this.data.history.push(amount);
    this.save();
    this.render();
    const pct = Math.round((this.data.intake / this.data.goal) * 100);
    if (pct >= 100 && pct - Math.round((amount/this.data.goal)*100) < 100) {
      Toast.show('🎉 Daily water goal reached! Great job!', 'success', 4000);
    } else {
      Toast.show(`+${amount}ml added`, 'success');
    }
  },

  reset() {
    this.data.intake = 0;
    this.data.history = [];
    this.save();
    this.render();
    Toast.show('Water intake reset for today', 'info');
  },

  render() {
    const pct = Math.min(Math.round((this.data.intake / this.data.goal) * 100), 100);
    document.documentElement.style.setProperty('--pct', pct);
    document.getElementById('water-circle')?.style.setProperty('--pct', pct);

    document.getElementById('water-pct').textContent = `${pct}%`;
    document.getElementById('water-amount').textContent =
      `${this.data.intake} ml / ${this.data.goal} ml`;

    const goalInput = document.getElementById('water-goal-input');
    if (goalInput) goalInput.value = this.data.goal;

    const fill = document.getElementById('water-progress-fill');
    if (fill) fill.style.width = pct + '%';

    // Render glass history
    const historyEl = document.getElementById('water-history');
    if (historyEl) {
      historyEl.innerHTML = this.data.history.map(amt =>
        `<div class="water-glass-icon" title="${amt}ml"><div class="fill" style="height:${Math.min(amt/4, 100)}%"></div></div>`
      ).join('') || `<p class="text-muted text-sm">No entries yet today — tap a button above to log water.</p>`;
    }
  }
};

document.addEventListener('DOMContentLoaded', () => Hydration.init());
