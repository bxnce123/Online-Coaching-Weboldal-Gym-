/* Kosár a böngészőben (localStorage 'oc-kosar' = { slug: darab }).
   Árak/nevek forrása: a data.js termékei. */
(function () {
  const { $, el, toast } = window.UI;
  const U = window.Utils;
  const KEY = 'oc-kosar';

  const load = (key, def) => { try { return JSON.parse(localStorage.getItem(key)) || def; } catch (e) { return def; } };
  const store = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* privát mód */ } };

  const Cart = {
    read: () => load(KEY, {}),
    write(cart) { store(KEY, cart); Cart.updateBadge(); },
    clear() { Cart.write({}); },

    // Katalógus: a data.js termékei (név, ár, max darab)
    catalog() {
      return window.PRODUCTS || {};
    },

    add(slug) {
      const p = Cart.catalog()[slug];
      if (!p) { toast('Ez a termék most nem rendelhető'); return; }
      const result = U.addToCart(Cart.read(), slug, p.max);
      if (result.error) { toast(result.error); return; }
      Cart.write(result.cart);
      toast('Hozzáadva a kosárhoz');
    },

    updateBadge() {
      const n = U.cartCount(Cart.read());
      document.querySelectorAll('[data-cart-count]').forEach(b => { b.textContent = n; });
      document.querySelectorAll('[data-cart-link]').forEach(a => a.setAttribute('aria-label', 'Kosár, ' + n + ' tétel'));
    }
  };
  window.Cart = Cart;

  // Minden „Kosárba rakom” gomb (data-add="slug") – egy közös eseménykezelő
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-add]');
    if (btn) Cart.add(btn.dataset.add);
  });
  Cart.updateBadge();

  // ---------- Kosár oldal (kosar.html) ----------
  const root = $('[data-cart]');
  if (!root) return;

  function changeQty(slug, qty, max) {
    Cart.write(U.setQty(Cart.read(), slug, qty, max));
    render();
  }

  function renderLine(line) {
    const info = el('div', {}, [
      el('p', { text: line.name, style: 'font-weight:600' }),
      el('p', { class: 'muted', text: line.price === null ? 'Nem rendelhető' : U.money(line.price) + ' / db' })
    ]);
    const minus = el('button', { type: 'button', text: '−', 'aria-label': 'Kevesebb: ' + line.name });
    const plus = el('button', { type: 'button', text: '+', 'aria-label': 'Több: ' + line.name });
    plus.disabled = line.qty >= line.max;
    minus.addEventListener('click', () => changeQty(line.slug, line.qty - 1, line.max));
    plus.addEventListener('click', () => changeQty(line.slug, line.qty + 1, line.max));
    const qty = el('div', { class: 'qty' }, [minus, el('span', { text: String(line.qty), 'aria-label': line.qty + ' darab' }), plus]);
    const price = el('p', { class: 'price', text: line.price === null ? '–' : U.money(line.lineTotal) });
    return el('li', { class: 'cart-item' }, [info, qty, price]);
  }

  function render() {
    const cart = Cart.read();
    const lines = U.cartLines(cart, Cart.catalog());
    $('[data-cart-empty]', root).hidden = lines.length > 0;
    $('[data-cart-summary]', root).hidden = lines.length === 0;
    $('[data-cart-list]', root).replaceChildren(...lines.map(renderLine));
    $('[data-cart-total]', root).textContent = U.money(U.cartTotal(cart, Cart.catalog()));
  }

  render();
  $('[data-cart-clear]', root).addEventListener('click', () => { Cart.clear(); render(); });
})();
