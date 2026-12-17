(() => {
  'use strict';
  const controls = document.querySelector('.filters');
  const rows = [...document.querySelectorAll('.ranking-row')];
  const status = document.getElementById('result-status');
  if (!controls || !status || rows.length === 0) return;
  const buttons = [...controls.querySelectorAll('button[data-filter]')];
  const valid = new Set(buttons.map(button => button.dataset.filter));
  function apply(category) {
    if (!valid.has(category)) return;
    let visible = 0;
    rows.forEach(row => {
      const show = category === 'all' || row.dataset.category === category;
      row.hidden = !show;
      if (show) visible += 1;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    status.textContent = category === 'all'
      ? 'Showing all 19 completed runs'
      : `Showing ${visible} ${category.toLowerCase()} runs · overall ranks preserved`;
  }
  buttons.forEach(button => button.addEventListener('click', () => apply(button.dataset.filter)));
  controls.hidden = false;
  apply('all');
})();
