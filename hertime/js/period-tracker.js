/* ============================================================
   Period Tracker — Cycle prediction, fertility window,
   ovulation tracking, calendar visualization
   ============================================================ */

const PeriodTracker = {
  STORAGE_KEY: 'hertime_period_data',
  calendarDate: new Date(),
  cycleData: null,

  init() {
    const form = document.getElementById('period-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.calculate();
    });

    document.getElementById('cal-prev')?.addEventListener('click', () => {
      this.calendarDate.setMonth(this.calendarDate.getMonth() - 1);
      this.renderCalendar();
    });
    document.getElementById('cal-next')?.addEventListener('click', () => {
      this.calendarDate.setMonth(this.calendarDate.getMonth() + 1);
      this.renderCalendar();
    });

    this.loadSaved();
  },

  loadSaved() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      document.getElementById('last-period').value = data.lastPeriod || '';
      document.getElementById('cycle-length').value = data.cycleLength || 28;
      document.getElementById('period-length').value = data.periodLength || 5;
      if (data.lastPeriod) this.calculate(false);
    }
  },

  calculate(showToast = true) {
    const lastPeriodInput = document.getElementById('last-period').value;
    const cycleLength = parseInt(document.getElementById('cycle-length').value) || 28;
    const periodLength = parseInt(document.getElementById('period-length').value) || 5;

    if (!lastPeriodInput) {
      Toast.show('Please select your last period start date', 'warning');
      return;
    }
    if (cycleLength < 20 || cycleLength > 45) {
      Toast.show('Cycle length should be between 20 and 45 days', 'warning');
      return;
    }

    const lastPeriod = new Date(lastPeriodInput + 'T00:00:00');

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify({ lastPeriod: lastPeriodInput, cycleLength, periodLength }));

    const nextPeriod = new Date(lastPeriod);
    nextPeriod.setDate(nextPeriod.getDate() + cycleLength);

    const ovulation = new Date(nextPeriod);
    ovulation.setDate(ovulation.getDate() - 14);

    const fertileStart = new Date(ovulation);
    fertileStart.setDate(fertileStart.getDate() - 5);
    const fertileEnd = new Date(ovulation);
    fertileEnd.setDate(fertileEnd.getDate() + 1);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const daysUntilNext = Math.ceil((nextPeriod - today) / 86400000);

    // Determine current phase
    const daysSinceLast = Math.ceil((today - lastPeriod) / 86400000);
    let currentPhase = { name: 'Follicular Phase', emoji: '🌱', desc: 'Your body is rebuilding and energy is rising.' };
    if (daysSinceLast >= 0 && daysSinceLast < periodLength) {
      currentPhase = { name: 'Menstrual Phase', emoji: '🩸', desc: 'Rest when you can — your body is working hard.' };
    } else if (today >= fertileStart && today <= fertileEnd) {
      currentPhase = { name: 'Fertile Window', emoji: '🌿', desc: 'Peak fertility days — highest energy levels.' };
    } else if (this.isSameDay(today, ovulation)) {
      currentPhase = { name: 'Ovulation Day', emoji: '🥚', desc: 'Ovulation is happening today — you may feel your best.' };
    } else if (today > ovulation && today < nextPeriod) {
      currentPhase = { name: 'Luteal Phase', emoji: '🌙', desc: 'Wind down and practice extra self-care.' };
    }

    this.renderResults({ nextPeriod, ovulation, fertileStart, fertileEnd, daysUntilNext, lastPeriod, cycleLength, periodLength, currentPhase });

    this.cycleData = { lastPeriod, cycleLength, periodLength, nextPeriod, ovulation, fertileStart, fertileEnd };
    this.renderCalendar();

    if (showToast) Toast.show('✅ Cycle predictions updated!', 'success');
  },

  renderResults(data) {
    const fmt = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const resultsEl = document.getElementById('period-results');
    resultsEl.classList.remove('hidden');

    document.getElementById('result-next').innerHTML = `
      <div class="ri-icon">🩸</div>
      <div class="ri-text">
        <div class="ri-label">Next Period</div>
        <div class="ri-value">${fmt(data.nextPeriod)}</div>
        <div class="ri-sub">${data.daysUntilNext >= 0 ? `In ${data.daysUntilNext} day${data.daysUntilNext === 1 ? '' : 's'}` : `${Math.abs(data.daysUntilNext)} days overdue`}</div>
      </div>`;

    document.getElementById('result-fertile').innerHTML = `
      <div class="ri-icon">🌱</div>
      <div class="ri-text">
        <div class="ri-label">Fertility Window</div>
        <div class="ri-value">${fmt(data.fertileStart)} – ${fmt(data.fertileEnd)}</div>
        <div class="ri-sub">Highest chance of conception</div>
      </div>`;

    document.getElementById('result-ovulation').innerHTML = `
      <div class="ri-icon">🥚</div>
      <div class="ri-text">
        <div class="ri-label">Ovulation Day</div>
        <div class="ri-value">${fmt(data.ovulation)}</div>
        <div class="ri-sub">~14 days before your next period</div>
      </div>`;

    document.getElementById('result-phase').innerHTML = `
      <div class="ri-icon">${data.currentPhase.emoji}</div>
      <div class="ri-text">
        <div class="ri-label">Current Phase</div>
        <div class="ri-value">${data.currentPhase.name}</div>
        <div class="ri-sub">${data.currentPhase.desc}</div>
      </div>`;
  },

  renderCalendar() {
    if (!this.cycleData) return;
    const grid = document.getElementById('calendar-grid');
    const label = document.getElementById('calendar-label');
    if (!grid) return;

    const year = this.calendarDate.getFullYear();
    const month = this.calendarDate.getMonth();
    label.textContent = this.calendarDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let html = '';
    ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(d => html += `<div class="cal-dow">${d}</div>`);
    for (let i = 0; i < firstDay; i++) html += `<div class="cal-day empty"></div>`;

    const today = new Date();
    today.setHours(0,0,0,0);

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      date.setHours(0,0,0,0);
      let classes = 'cal-day';
      let title = date.toDateString();

      if (date.getTime() === today.getTime()) classes += ' today';

      if (this.isInPeriodRange(date)) { classes += ' period'; title += ' — Period'; }
      else if (this.isSameDay(date, this.cycleData.ovulation)) { classes += ' ovulation'; title += ' — Ovulation'; }
      else if (this.isInRange(date, this.cycleData.fertileStart, this.cycleData.fertileEnd)) { classes += ' fertile'; title += ' — Fertile'; }

      html += `<div class="${classes}" title="${title}">${day}</div>`;
    }

    grid.innerHTML = html;
  },

  isSameDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  },

  isInRange(date, start, end) {
    return date >= start && date <= end;
  },

  isInPeriodRange(date) {
    const { lastPeriod, cycleLength, periodLength } = this.cycleData;
    for (let i = -1; i <= 6; i++) {
      const periodStart = new Date(lastPeriod);
      periodStart.setDate(periodStart.getDate() + (cycleLength * i));
      const periodEnd = new Date(periodStart);
      periodEnd.setDate(periodEnd.getDate() + periodLength - 1);
      periodEnd.setHours(23,59,59,999);
      if (date >= periodStart && date <= periodEnd) return true;
    }
    return false;
  }
};

document.addEventListener('DOMContentLoaded', () => PeriodTracker.init());
