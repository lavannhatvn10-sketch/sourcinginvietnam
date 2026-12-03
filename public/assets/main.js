{
  const body = document.body;
  function setLang(l) {
    body.classList.toggle('vi', l === 'vi');
    document.documentElement.lang = l;
    document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
    try { localStorage.setItem('vs-lang', l); } catch (e) {}
  }
  let saved = 'en';
  try { saved = localStorage.getItem('vs-lang') || 'en'; } catch (e) {}
  setLang(saved);
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  const nav = document.getElementById('mainnav');
  const burger = document.querySelector('.burger');
  if (burger) burger.addEventListener('click', () => nav.classList.toggle('open'));

  const modal = document.getElementById('rfq');
  const open = () => { modal.classList.add('open'); const f = modal.querySelector('input'); if (f) f.focus(); };
  const close = () => modal.classList.remove('open');
  document.querySelectorAll('[data-rfq]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); if (nav) nav.classList.remove('open'); open(); }));
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  modal.querySelector('.close').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  document.querySelectorAll('form.cf').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const v = n => (f.querySelector('[name="' + n + '"]') || {}).value || '-';
    const body = 'Name: ' + v('name') + '\nEmail: ' + v('email') + '\nPhone / WhatsApp: ' + v('phone') + '\nCountry: ' + v('country') + '\nPage: ' + location.href + '\n\nRequest:\n' + v('message');
    location.href = 'mailto:' + f.dataset.mail + '?subject=' + encodeURIComponent('Sourcing request - ' + v('name')) + '&body=' + encodeURIComponent(body);
    const ok = f.querySelector('.okmsg');
    ok.style.display = 'block';
    ok.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }));
}
