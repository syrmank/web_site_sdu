/* ============================================================
   ТЕМА (светлая / тёмная) с сохранением в localStorage
   ============================================================ */
(function initTheme() {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
  }
  toggle?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', current);
    localStorage.setItem('theme', current);
  });
})();

/* ============================================================
   МОБИЛЬНОЕ МЕНЮ
   ============================================================ */
(function initBurger() {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (!burger || !nav) return;

  const close = () => {
    burger.classList.remove('is-open');
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  };

  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', close);
  });

  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target) && nav.classList.contains('is-open')) {
      close();
    }
  });
})();

/* ============================================================
   ПРОГРЕСС ПРОКРУТКИ + КНОПКА "НАВЕРХ" + ТЕНЬ У ХЕДЕРА
   ============================================================ */
(function initScroll() {
  const progress = document.getElementById('progress');
  const header = document.getElementById('header');
  const toTop = document.getElementById('toTop');

  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progress) progress.style.width = percent + '%';
    if (header) header.classList.toggle('is-scrolled', scrollTop > 10);
    if (toTop) toTop.classList.toggle('is-visible', scrollTop > 500);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ============================================================
   REVEAL-АНИМАЦИЯ ПРИ ПРОКРУТКЕ
   ============================================================ */
(function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  items.forEach((el) => observer.observe(el));
})();

/* ============================================================
   ГОД В ФУТЕРЕ
   ============================================================ */
(function initYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

/* ============================================================
   МЕДИА: СПОЙЛЕРЫ (ленивая загрузка iframe + аккордеон)
   (добавить в самый конец script.js)
   ============================================================ */
(function initMedia() {
  const spoilers = document.querySelectorAll('#media .spoiler');
  if (!spoilers.length) return;

  spoilers.forEach((spoiler) => {
    spoiler.addEventListener('toggle', () => {
      if (!spoiler.open) return;

      // Подгружаем iframe только при первом раскрытии спойлера
      spoiler.querySelectorAll('iframe[data-src]').forEach((frame) => {
        frame.src = frame.dataset.src;
        frame.removeAttribute('data-src');
      });

      // Аккордеон: закрываем остальные спойлеры в той же группе,
      // чтобы одновременно играло не больше одного видео
      const group = spoiler.closest('.spoilers');
      if (group) {
        group.querySelectorAll('details.spoiler').forEach((other) => {
          if (other !== spoiler) other.open = false;
        });
      }
    });
  });
})();
