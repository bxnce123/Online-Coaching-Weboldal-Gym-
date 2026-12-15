/* Kalóriakalkulátor oldal (kalkulator.html). A számítás a calc-core.js-ben van (tiszta függvény, DOM nélkül). */
(function () {
  const { $, $$, el } = window.UI;
  const U = window.Utils;
  const form = $('[data-calc]');
  if (!form) return;

  let sex = 'm';
  const out = $('[data-calc-out]');
  const err = $('[data-calc-err]');
  const goalSel = form.elements.goal;

  window.CalcCore.GOALS.forEach(([text, delta]) => {
    goalSel.append(el('option', { value: String(delta), text, selected: delta === 0 }));
  });

  $$('[data-sex]', form).forEach(b => b.addEventListener('click', () => {
    sex = b.dataset.sex;
    $$('[data-sex]', form).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    run();
  }));

  function run() {
    const f = form.elements;
    const r = window.CalcCore.calculate({
      sex, age: f.age.value, weight: f.weight.value, height: f.height.value,
      activity: f.activity.value, delta: goalSel.value
    });
    if (r.error) { err.textContent = r.error; out.hidden = true; return; }
    err.textContent = '';
    $('[data-out-tdee]').textContent = U.formatNumber(r.tdee, 'kcal');
    $('[data-out-kcal]').textContent = U.formatNumber(r.kcal, 'kcal');
    $('[data-out-p]').textContent = r.protein + ' g';
    $('[data-out-c]').textContent = r.carbs + ' g';
    $('[data-out-f]').textContent = r.fat + ' g';
    out.hidden = false;
  }
  form.addEventListener('input', run);
  form.addEventListener('submit', e => { e.preventDefault(); run(); });
})();
