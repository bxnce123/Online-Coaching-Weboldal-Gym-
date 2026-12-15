/* Termékek oldal (termekek.html): kategória szűrő a kártyákhoz (a kártyák data-cat attribútuma alapján). */
(function () {
  const { $, $$ } = window.UI;
  const filter = $('[data-filter]');
  if (!filter) return;

  filter.addEventListener('click', e => {
    const b = e.target.closest('button[data-f]');
    if (!b) return;
    $$('button[data-f]', filter).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const f = b.dataset.f;
    $$('[data-cat]').forEach(card => { card.hidden = f !== 'all' && !card.dataset.cat.split(' ').includes(f); });
  });
})();
