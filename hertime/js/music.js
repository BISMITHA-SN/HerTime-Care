/* ============================================================
   Music & Relaxation page — playlist tabs, tip rotator
   ============================================================ */

const MusicPage = {
  tips: [
    'Try 4-7-8 breathing: inhale for 4 counts, hold for 7, exhale for 8. Repeat 4 times.',
    'Close your eyes and focus only on the sounds — let thoughts drift past like clouds.',
    'Progressive muscle relaxation: tense then release each muscle group from toes to head.',
    'Put on lo-fi music and just let your body unwind — no goals, no tasks.',
    'Nature sounds like rain or ocean waves are scientifically linked to reduced anxiety.',
    'Listening to music you love releases dopamine — it\'s literally good medicine.',
    'Pair calming music with a warm herbal tea for a full sensory relaxation ritual.',
  ],
  currentTip: 0,

  init() {
    this.rotateTips();
    this.bindPlaylistTabs();
  },

  rotateTips() {
    const el = document.getElementById('relax-tip');
    if (!el) return;
    el.textContent = this.tips[0];
    setInterval(() => {
      this.currentTip = (this.currentTip + 1) % this.tips.length;
      el.style.opacity = 0;
      setTimeout(() => {
        el.textContent = this.tips[this.currentTip];
        el.style.opacity = 1;
      }, 300);
    }, 7000);
  },

  bindPlaylistTabs() {
    document.querySelectorAll('.playlist-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.playlist-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.playlist;
        document.querySelectorAll('.playlist-panel').forEach(p => {
          p.classList.toggle('hidden', p.dataset.panel !== target);
        });
      });
    });
  }
};

document.addEventListener('DOMContentLoaded', () => MusicPage.init());
