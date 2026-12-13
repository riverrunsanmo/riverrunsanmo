// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Close' : 'Menu';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
    toggle.textContent = 'Menu';
  }));
}

// Tabs (gallery on home, categories on guide)
document.querySelectorAll('[role="tablist"]').forEach(list => {
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const select = tab => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      const ids = (t.getAttribute('aria-controls') || '').split(' ');
      ids.forEach(id => {
        const panel = document.getElementById(id);
        if (!panel) return;
        if (list.dataset.mode === 'filter') {
          // "All" tab controls every panel; others control one
          const target = tab.dataset.show;
          panel.hidden = !(target === 'all' || target === id);
        } else {
          panel.hidden = !on;
        }
      });
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      const next = tabs[(i + d + tabs.length) % tabs.length];
      next.focus(); select(next);
    });
  });
});

// Lightbox
const lb = document.querySelector('.lightbox');
if (lb) {
  const img = lb.querySelector('img');
  const cap = lb.querySelector('p');
  let items = [], idx = 0, opener = null;
  const show = () => {
    const b = items[idx];
    img.src = b.dataset.full;
    img.alt = b.querySelector('img').alt;
    cap.textContent = b.querySelector('img').alt;
  };
  document.querySelectorAll('.gallery button').forEach(b => {
    b.addEventListener('click', () => {
      items = [...b.closest('.gallery').querySelectorAll('button')];
      idx = items.indexOf(b); opener = b;
      show(); lb.classList.add('open'); document.body.style.overflow = 'hidden';
      lb.querySelector('.lb-close').focus();
    });
  });
  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; opener && opener.focus(); };
  const step = d => { idx = (idx + d + items.length) % items.length; show(); };
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', () => step(-1));
  lb.querySelector('.lb-next').addEventListener('click', () => step(1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
}

const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
