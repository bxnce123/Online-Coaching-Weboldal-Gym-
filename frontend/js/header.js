/* Fejléc: mobil menü + év a láblécben. */
(function () {
  const { $, $$ } = window.UI;

  // ---------- Mobil menü ----------
  const menuBtn = $('[data-menu-btn]');
  const nav = $('[data-nav]');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? 'Bezárás' : 'Menü';
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    // Esc bezárja a menüt, a fókusz visszakerül a gombra
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
    });
  }

  // Év a láblécben
  $$('[data-year]').forEach(n => { n.textContent = new Date().getFullYear(); });
})();
