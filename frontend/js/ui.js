/* Közös DOM segédfüggvények minden oldalhoz.
   Fontos: adatot SOHA nem teszünk innerHTML-be, csak textContent-tel / createElement-tel (XSS ellen). */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Elem létrehozása: el('p', { class: 'muted', text: 'Szia' }, [gyerekek...])
  function el(tag, props = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(props).forEach(([key, value]) => {
      if (value === undefined || value === null || value === false) return;
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else if (key === 'on') Object.entries(value).forEach(([ev, fn]) => node.addEventListener(ev, fn));
      else if (key in node && typeof value !== 'string') node[key] = value; // pl. disabled, checked, hidden
      else node.setAttribute(key, value === true ? '' : value);
    });
    [].concat(children).forEach(c => { if (c !== null && c !== undefined && c !== false) node.append(c); });
    return node;
  }

  // Rövid felugró értesítés (a lap alján)
  let toastTimer;
  function toast(text) {
    const box = $('[data-toast]');
    if (!box) return;
    box.textContent = text;
    box.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.remove('show'), 2400);
  }

  // Üzenetdoboz kitöltése (type: 'ok' | 'error' | ''); üres szöveg = elrejtés
  function showMsg(box, text, type) {
    if (!box) return;
    box.hidden = !text;
    box.textContent = text || '';
    box.classList.toggle('ok', type === 'ok');
    box.classList.toggle('bad', type === 'error');
  }

  // Mezőnkénti hibák kiírása. errors: { mezőnév: 'hibaüzenet' | '' }
  // A hibaszöveg a #err-<mezőnév> elembe kerül, a mező aria-invalid-ot kap. Visszaadja az első hibás mezőt.
  function setFieldErrors(form, errors) {
    let first = null;
    Object.entries(errors).forEach(([name, text]) => {
      const field = form.elements[name];
      const errBox = $('#err-' + name, form) || $('#err-' + name);
      if (errBox) errBox.textContent = text || '';
      if (field && field.setAttribute) {
        field.setAttribute('aria-invalid', text ? 'true' : 'false');
        if (text && !first) first = field;
      }
    });
    return first;
  }

  window.UI = { $, $$, el, toast, showMsg, setFieldErrors };
})();
