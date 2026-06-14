/* ============================================================
   Exercise Library — categories, search, filtering
   ============================================================ */

const EXERCISES = [
  { name: 'Child\'s Pose', category: 'yoga', level: 'Beginner', emoji: '🧘‍♀️',
    desc: 'A gentle resting yoga pose that stretches the lower back and relieves period cramps.' },
  { name: 'Cat-Cow Stretch', category: 'yoga', level: 'Beginner', emoji: '🐈',
    desc: 'Improves spinal flexibility and eases lower back tension during your cycle.' },
  { name: 'Supine Twist', category: 'yoga', level: 'Beginner', emoji: '🌀',
    desc: 'A relaxing twist that helps relieve bloating and digestive discomfort.' },
  { name: 'Light Walking', category: 'cardio', level: 'Beginner', emoji: '🚶‍♀️',
    desc: '15–20 minutes of brisk walking boosts circulation and reduces fatigue.' },
  { name: 'Swimming', category: 'cardio', level: 'Intermediate', emoji: '🏊‍♀️',
    desc: 'Low-impact full-body exercise that can ease cramps and improve mood.' },
  { name: 'Cycling (Easy Pace)', category: 'cardio', level: 'Intermediate', emoji: '🚴‍♀️',
    desc: 'Gentle cycling improves blood flow without putting strain on joints.' },
  { name: 'Pelvic Floor Exercises', category: 'strength', level: 'Beginner', emoji: '💪',
    desc: 'Strengthens pelvic muscles and can help reduce menstrual discomfort over time.' },
  { name: 'Bodyweight Squats', category: 'strength', level: 'Beginner', emoji: '🏋️‍♀️',
    desc: 'Builds lower body strength — reduce reps or intensity during heavy flow days.' },
  { name: 'Resistance Band Rows', category: 'strength', level: 'Intermediate', emoji: '🎗️',
    desc: 'Gentle upper-body strengthening that can be done seated or standing.' },
  { name: 'Gentle Full-Body Stretch', category: 'stretching', level: 'Beginner', emoji: '🤸‍♀️',
    desc: 'A 10-minute full-body stretching routine to release tension and improve mobility.' },
  { name: 'Hamstring Stretch', category: 'stretching', level: 'Beginner', emoji: '🦵',
    desc: 'Targets tight hamstrings, which can relieve referred lower-back pain.' },
  { name: 'Deep Breathing & Relaxation', category: 'stretching', level: 'Beginner', emoji: '🌬️',
    desc: 'Combines breathwork with gentle stretches to calm the nervous system.' },
  { name: 'Pilates Core Basics', category: 'strength', level: 'Intermediate', emoji: '🤍',
    desc: 'Low-intensity core work that improves posture and supports the pelvic region.' },
  { name: 'Restorative Yoga Flow', category: 'yoga', level: 'Beginner', emoji: '🕯️',
    desc: 'A slow-paced sequence focused on relaxation, ideal for heavy flow days.' },
  { name: 'Dance Cardio (Low Impact)', category: 'cardio', level: 'Beginner', emoji: '💃',
    desc: 'Fun, mood-boosting movement at your own pace — modify intensity as needed.' }
];

const ExerciseLibrary = {
  init() {
    const grid = document.getElementById('exercise-grid');
    if (!grid) return;

    this.allItems = EXERCISES;
    this.activeCategory = 'all';
    this.searchTerm = '';

    document.getElementById('exercise-search')?.addEventListener('input', (e) => {
      this.searchTerm = e.target.value.toLowerCase();
      this.render();
    });

    document.querySelectorAll('.filter-chip[data-category]').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.filter-chip[data-category]').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        this.activeCategory = chip.dataset.category;
        this.render();
      });
    });

    this.render();
  },

  render() {
    const grid = document.getElementById('exercise-grid');
    let items = this.allItems;

    if (this.activeCategory !== 'all') {
      items = items.filter(i => i.category === this.activeCategory);
    }
    if (this.searchTerm) {
      items = items.filter(i =>
        i.name.toLowerCase().includes(this.searchTerm) ||
        i.desc.toLowerCase().includes(this.searchTerm)
      );
    }

    if (!items.length) {
      grid.innerHTML = `<p class="text-muted text-center" style="grid-column:1/-1;">No exercises found. Try a different search or category.</p>`;
      return;
    }

    grid.innerHTML = items.map(i => `
      <div class="item-card reveal">
        <div class="item-banner"></div>
        <div class="item-body">
          <div class="item-emoji">${i.emoji}</div>
          <h3>${i.name}</h3>
          <p>${i.desc}</p>
          <div class="item-tags">
            <span class="badge badge-rose">${this.categoryLabel(i.category)}</span>
            <span class="badge badge-plum">${i.level}</span>
          </div>
        </div>
      </div>
    `).join('');

    if (typeof ScrollReveal !== 'undefined') ScrollReveal.init();
  },

  categoryLabel(cat) {
    const map = { yoga: 'Yoga', cardio: 'Cardio', strength: 'Strength', stretching: 'Stretching' };
    return map[cat] || cat;
  }
};

document.addEventListener('DOMContentLoaded', () => ExerciseLibrary.init());
