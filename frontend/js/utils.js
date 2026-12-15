/* Tiszta segédfüggvények (nincs DOM-hozzáférés), így Node-ban is tesztelhetők.
   Böngészőben: window.Utils, Node-ban: require('../js/utils.js'). */
(function (root) {
  // ---------- Pénz és dátum ----------

  // 12345 → "12 345 Ft" (ezres tagolás szóközzel, egész forintra kerekítve)
  function money(n) {
    const num = Math.round(Number(n) || 0);
    const sign = num < 0 ? '-' : '';
    return sign + String(Math.abs(num)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' Ft';
  }

  // Ezres tagolás mértékegységgel (pl. kcal)
  function formatNumber(n, unit) {
    return money(n).replace(' Ft', unit ? ' ' + unit : '');
  }

  // ---------- Validátorok (a backend szabályaival egyezően) ----------

  function isEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || '').trim());
  }

  function nameError(v) {
    const s = String(v || '').trim();
    if (s.length < 2) return 'Add meg a neved (legalább 2 karakter).';
    if (s.length > 100) return 'A név legfeljebb 100 karakter lehet.';
    return '';
  }

  // ---------- Kosár matematika ----------
  // A kosár egy objektum: { slug: darabszám }. A katalógus: { slug: {name, price, max} }.

  function cartCount(cart) {
    return Object.values(cart || {}).reduce((sum, q) => sum + (Number(q) || 0), 0);
  }

  // Tételek listája; ismeretlen termék is megjelenik (price null), hogy ne „tűnjön el”.
  function cartLines(cart, catalog) {
    return Object.keys(cart || {}).map(slug => {
      const p = (catalog || {})[slug];
      const qty = Number(cart[slug]) || 0;
      return {
        slug,
        name: p ? p.name : slug,
        price: p ? p.price : null,
        max: p ? p.max : qty,
        qty,
        lineTotal: p ? p.price * qty : 0
      };
    }).filter(l => l.qty > 0);
  }

  function cartTotal(cart, catalog) {
    return cartLines(cart, catalog).reduce((sum, l) => sum + l.lineTotal, 0);
  }

  // Egy darab hozzáadása. Új kosár objektumot ad vissza, a régit nem módosítja.
  function addToCart(cart, slug, max) {
    const current = Number((cart || {})[slug]) || 0;
    const limit = Number(max) || 1;
    if (current + 1 > limit) {
      return { cart: Object.assign({}, cart), error: limit === 1 ? 'Már a kosárban van' : 'Legfeljebb ' + limit + ' darab' };
    }
    const next = Object.assign({}, cart);
    next[slug] = current + 1;
    return { cart: next, error: '' };
  }

  // Darabszám beállítása (0 vagy kevesebb = törlés, max fölé nem mehet)
  function setQty(cart, slug, qty, max) {
    const next = Object.assign({}, cart);
    const q = Math.min(Number(max) || 1, Math.floor(Number(qty) || 0));
    if (q <= 0) delete next[slug];
    else next[slug] = q;
    return next;
  }

  const Utils = {
    money, formatNumber,
    isEmail, nameError,
    cartCount, cartLines, cartTotal, addToCart, setQty
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Utils;
  else root.Utils = Utils;
})(typeof window !== 'undefined' ? window : globalThis);
