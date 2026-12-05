{
  const body = document.body;
  // Preview builds switch language in place; the live site uses separate /vi/ URLs (links, not buttons).
  const langBtns = document.querySelectorAll('button[data-lang]');
  if (langBtns.length) {
    const setLang = l => {
      body.classList.toggle('vi', l === 'vi');
      document.documentElement.lang = l;
      langBtns.forEach(b => b.classList.toggle('on', b.dataset.lang === l));
      try { localStorage.setItem('vs-lang', l); } catch (e) {}
    };
    let saved = 'en';
    try { saved = localStorage.getItem('vs-lang') || 'en'; } catch (e) {}
    setLang(saved);
    langBtns.forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  }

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

  document.querySelectorAll('form.cf').forEach(f => f.addEventListener('submit', async e => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const btn = f.querySelector('button[type=submit]'), ok = f.querySelector('.okmsg');
    const v = n => (f.querySelector('[name="' + n + '"]') || {}).value || '';
    const data = {
      access_key: f.dataset.key, subject: 'Sourcing request - ' + v('name'), from_name: 'SourcingInVietnam website',
      replyto: v('email'), name: v('name'), email: v('email'), phone: v('phone'), country: v('country'),
      message: v('message'), page: location.href, botcheck: f.querySelector('[name=botcheck]').checked
    };
    btn.disabled = true; ok.className = 'okmsg';
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      const j = await r.json();
      if (!j.success) throw 0;
      ok.className = 'okmsg is-ok'; f.reset();
    } catch (_) { ok.className = 'okmsg is-err'; }
    btn.disabled = false;
    ok.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }));
  document.querySelectorAll('.pgal').forEach(g => g.querySelectorAll('.pthumbs button').forEach(b => b.addEventListener('click', () => {
    g.querySelector('.pmain img').src = b.dataset.src;
    g.querySelectorAll('.pthumbs button').forEach(x => x.classList.toggle('on', x === b));
  })));
}
