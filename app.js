// Small progressive enhancements: no dependencies.
document.documentElement.classList.add('js');

const header = document.querySelector('.top');
const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 10);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
const menuBtn = document.querySelector('.menu');
const nav = document.getElementById('nav');
if (menuBtn && nav) {
  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}

// Suggest the download that matches the visitor's device
const ua = String(
  (navigator.userAgentData && navigator.userAgentData.platform) ||
    navigator.platform ||
    navigator.userAgent ||
    ''
).toLowerCase();
let os = '';
if (/android/.test(ua)) os = 'android';
else if (/iphone|ipad|ipod|\bios\b/.test(ua) || (/mac/.test(ua) && navigator.maxTouchPoints > 1)) os = 'ios';
else if (/win/.test(ua)) os = 'windows';
else if (/mac/.test(ua)) os = 'macos';
else if (/linux|x11|cros/.test(ua)) os = 'linux';
if (os) {
  document.querySelectorAll('.pick-card[data-os="' + os + '"], .os[data-os="' + os + '"], .apk-badge[data-os="' + os + '"]').forEach((el) => el.classList.add('detected'));
  const pick = document.querySelector('.pick-card[data-os="' + os + '"]');
  const first = document.querySelector('.pick');
  if (pick && first) first.prepend(pick);
}

// Reveal sections as they scroll into view
const reveal = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -7% 0px', threshold: 0.05 }
  );
  reveal.forEach((el) => io.observe(el));
} else {
  reveal.forEach((el) => el.classList.add('in'));
}

// Lightbox for the screenshots
const dlg = document.getElementById('lightbox');
if (dlg) {
  const img = dlg.querySelector('img');
  const cap = dlg.querySelector('figcaption');
  document.querySelectorAll('.shot').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.querySelector('img');
      if (!src) return;
      img.src = src.currentSrc || src.src;
      img.alt = src.alt || '';
      cap.textContent = btn.dataset.caption || '';
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
    });
  });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.querySelector('.lightbox-close')?.addEventListener('click', () => dlg.close());
}
