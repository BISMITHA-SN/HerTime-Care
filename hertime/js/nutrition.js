/* ============================================================
   Nutrition — healthy foods, search, filtering, meal ideas
   ============================================================ */

const FOODS = [
  { name: 'Leafy Greens', category: 'iron', emoji: '🥬',
    desc: 'Spinach, kale, and chard help replenish iron lost during your period.' },
  { name: 'Lean Red Meat', category: 'iron', emoji: '🥩',
    desc: 'A rich source of easily-absorbed heme iron to combat fatigue.' },
  { name: 'Lentils & Beans', category: 'iron', emoji: '🫘',
    desc: 'Plant-based iron and fiber that support steady energy levels.' },
  { name: 'Salmon', category: 'omega3', emoji: '🐟',
    desc: 'Omega-3 fatty acids help reduce inflammation and ease cramps.' },
  { name: 'Walnuts & Flaxseed', category: 'omega3', emoji: '🌰',
    desc: 'Plant-based omega-3s that support hormone balance.' },
  { name: 'Dark Chocolate', category: 'magnesium', emoji: '🍫',
    desc: 'Magnesium-rich treat that may help reduce mood swings (enjoy in moderation).' },
  { name: 'Bananas', category: 'magnesium', emoji: '🍌',
    desc: 'High in magnesium and potassium — great for reducing bloating.' },
  { name: 'Avocado', category: 'magnesium', emoji: '🥑',
    desc: 'Healthy fats and magnesium that help ease muscle tension.' },
  { name: 'Brown Rice & Quinoa', category: 'carbs', emoji: '🍚',
    desc: 'Complex carbohydrates provide sustained energy throughout the day.' },
  { name: 'Oats', category: 'carbs', emoji: '🥣',
    desc: 'A fiber-rich breakfast that helps stabilize blood sugar and mood.' },
  { name: 'Sweet Potatoes', category: 'carbs', emoji: '🍠',
    desc: 'Nutrient-dense complex carbs packed with vitamin A and fiber.' },
  { name: 'Ginger Tea', category: 'hydration', emoji: '🍵',
    desc: 'Soothing and may help reduce nausea and menstrual cramping.' },
  { name: 'Watermelon & Cucumber', category: 'hydration', emoji: '🍉',
    desc: 'Water-rich foods that help reduce bloating and keep you hydrated.' },
  { name: 'Greek Yogurt', category: 'protein', emoji: '🥣',
    desc: 'Probiotic-rich protein source that supports gut health and satiety.' },
  { name: 'Eggs', category: 'protein', emoji: '🥚',
    desc: 'A versatile, nutrient-dense protein source with vitamin B6 and iron.' }
];

const MEALS = [
  { title: 'Iron-Boost Breakfast Bowl', emoji: '🍳', items: 'Spinach & egg scramble + whole-grain toast + orange slices' },
  { title: 'Anti-Inflammatory Lunch', emoji: '🥗', items: 'Grilled salmon, quinoa, roasted vegetables, and a lemon-tahini dressing' },
  { title: 'Cramp-Easing Dinner', emoji: '🍲', items: 'Lentil soup with ginger, turmeric, and dark leafy greens' },
  { title: 'Soothing Snack Pack', emoji: '🍫', items: 'Dark chocolate squares, banana, and a handful of walnuts' }
];

const Nutrition = {
  init() {
    const grid = document.getElementById('food-grid');
    if (!grid) return;

    this.activeCategory = 'all';
    this.searchTerm = '';

    document.getElementById('food-search')?.addEventListener('input', (e) => {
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
    this.renderMeals();
  },

  render() {
    const grid = document.getElementById('food-grid');
    let items = FOODS;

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
      grid.innerHTML = `<p class="text-muted text-center" style="grid-column:1/-1;">No foods found. Try a different search or category.</p>`;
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
            <span class="badge badge-teal">${this.categoryLabel(i.category)}</span>
          </div>
        </div>
      </div>
    `).join('');

    if (typeof ScrollReveal !== 'undefined') ScrollReveal.init();
  },

  renderMeals() {
    const container = document.getElementById('meal-suggestions');
    if (!container) return;
    container.innerHTML = MEALS.map(m => `
      <div class="card reveal">
        <div class="item-emoji">${m.emoji}</div>
        <h3>${m.title}</h3>
        <p>${m.items}</p>
      </div>
    `).join('');
    if (typeof ScrollReveal !== 'undefined') ScrollReveal.init();
  },

  categoryLabel(cat) {
    const map = {
      iron: 'Iron-Rich', omega3: 'Omega-3', magnesium: 'Magnesium',
      carbs: 'Complex Carbs', hydration: 'Hydrating', protein: 'Protein'
    };
    return map[cat] || cat;
  }
};

document.addEventListener('DOMContentLoaded', () => Nutrition.init());
