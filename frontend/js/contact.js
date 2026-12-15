/* Kapcsolati űrlap (kapcsolat.html): kliens oldali ellenőrzés (az üzenetet még nem küldi el sehova). */
(function () {
  const { $, setFieldErrors, showMsg } = window.UI;
  const U = window.Utils;
  const form = $('[data-contact]');
  if (!form) return;
  const msg = $('[data-contact-msg]');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = form.elements;
    const data = { name: f.name.value.trim(), email: f.email.value.trim(), message: f.message.value.trim() };
    const errors = {
      name: U.nameError(data.name),
      email: U.isEmail(data.email) ? '' : 'Adj meg egy érvényes e-mail-címet.',
      message: data.message.length < 10 ? 'Az üzenet legalább 10 karakter legyen.'
        : data.message.length > 5000 ? 'Az üzenet legfeljebb 5000 karakter lehet.' : ''
    };
    const first = setFieldErrors(form, errors);
    if (first) { first.focus(); showMsg(msg, ''); return; }

    showMsg(msg, 'Köszönöm, ' + data.name + '! Az üzenetküldés még nem működik, addig írj nekem Instagramon vagy e-mailben.', 'ok');
    form.reset();
  });
})();
