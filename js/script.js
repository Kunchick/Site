import { saveApplication } from './firebase.js';

document.addEventListener('DOMContentLoaded', () => {

  /* --- Анимация появления при скролле --- */
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('show'), i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
  reveals.forEach(el => observer.observe(el));

  /* --- Шапка: тень при скролле --- */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 50));

  /* --- Мобильное меню --- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  burger.addEventListener('click', () => { burger.classList.toggle('active'); nav.classList.toggle('active'); });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    burger.classList.remove('active'); nav.classList.remove('active');
  }));

  /* --- Калькулятор --- */
  const calcBtn = document.getElementById('calcBtn');
  const calcResult = document.getElementById('calcResult');
  const calcValue = document.getElementById('calcValue');
  calcBtn.addEventListener('click', () => {
    const area = parseFloat(document.getElementById('area').value);
    const price = parseFloat(document.getElementById('type').value);
    if (area && area > 0) {
      calcValue.textContent = (area * price).toLocaleString('ru-RU') + ' ₽';
      calcResult.style.display = 'block';
    } else { alert('Введите площадь покрытия'); }
  });

  /* --- Форма заявки --- */
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const message = document.getElementById('message').value.trim();
  
  if (!name || !phone) { alert('Заполните имя и телефон'); return; }

  // Сохраняем в Firebase
  const ok = await saveApplication({ name, phone, message });
  
  if (ok) {
    success.style.display = 'block';
    form.reset();
    setTimeout(() => success.style.display = 'none', 5000);
  } else {
    alert('Ошибка при отправке. Попробуйте позже.');
  }
});

  /* ---------- АНИМАЦИЯ СЧЁТЧИКОВ СТАТИСТИКИ ---------- */
  const statNumbers = document.querySelectorAll('.stat-number');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.dataset.target;
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) { el.textContent = target.toLocaleString('ru-RU'); clearInterval(timer); }
          else { el.textContent = Math.floor(current).toLocaleString('ru-RU'); }
        }, 30);
        statObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNumbers.forEach(el => statObserver.observe(el));

  /* ---------- FAQ АККОРДЕОН ---------- */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });

  /* ---------- КНОПКА «НАВЕРХ» ---------- */
  const toTop = document.getElementById('toTop');
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('show', window.scrollY > 400);
  });
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- МОДАЛКА ТОВАРА ---------- */
  const PRODUCTS = {
    1: { name: 'Резиновая крошка', desc: 'Фракция 1–3 мм, любые цвета. Основа для бесшовных покрытий.', price: '60 ₽ <span>/ кг</span>', img: 'img/product-1.jpg' },
    2: { name: 'Полиуретановый клей', desc: 'Прочное связующее для резиновой крошки.', price: '400 ₽ <span>/ кг</span>', img: 'img/product-2.jpg' },
    3: { name: 'Пигмент', desc: 'Стойкие красители для цветных покрытий.', price: '300 ₽ <span>/ кг</span>', img: 'img/product-3.jpg' }
  };

  const modal = document.getElementById('productModal');
  const mTitle = document.getElementById('modalTitle');
  const mName = document.getElementById('modalName');
  const mDesc = document.getElementById('modalDesc');
  const mPrice = document.getElementById('modalPrice');
  const mImg = document.getElementById('modalImg');

  function openModal(id) {
    const p = PRODUCTS[id]; if (!p) return;
    mTitle.textContent = p.name; mName.textContent = p.name;
    mDesc.textContent = p.desc; mPrice.innerHTML = p.price;
    mImg.src = p.img; mImg.alt = p.name;
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.product-card').forEach(card => {
    const id = card.dataset.product;
    card.querySelector('.product-card__more').addEventListener('click', () => openModal(id));
    card.querySelector('.product-card__img').addEventListener('click', () => openModal(id));
  });
  modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ---------- ШАРИНГ ---------- */
  const shareMenu = document.getElementById('shareMenu');
  document.getElementById('shareToggle').addEventListener('click', () => shareMenu.classList.toggle('show'));
  document.addEventListener('click', e => { if (!e.target.closest('.share')) shareMenu.classList.remove('show'); });

  function buildShareLinks(title) {
    const url = encodeURIComponent(location.href);
    const text = encodeURIComponent(title + ' — СпортСтрой12');
    return {
      vk: `https://vk.com/share.php?url=${url}&title=${text}`,
      tg: `https://t.me/share/url?url=${url}&text=${text}`,
      wa: `https://wa.me/?text=${text}%20${url}`,
      ok: `https://connect.ok.ru/offer?url=${url}&title=${text}`
    };
  }
  shareMenu.querySelectorAll('[data-net]').forEach(el => {
    el.addEventListener('click', e => {
      const net = el.dataset.net;
      const links = buildShareLinks(mName.textContent);
      if (net === 'copy') {
        e.preventDefault();
        navigator.clipboard.writeText(location.href).then(() => {
          el.textContent = '✓ Скопировано!';
          setTimeout(() => el.textContent = 'Копировать ссылку', 2000);
        });
      } else { el.href = links[net]; }
    });
  });

  document.querySelectorAll('.product-card .share-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const title = btn.dataset.share;
      if (navigator.share) {
        navigator.share({ title, url: location.href }).catch(() => {});
      } else {
        openModal(btn.closest('.product-card').dataset.product);
        shareMenu.classList.add('show');
      }
    });
  });
});