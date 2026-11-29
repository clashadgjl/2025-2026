// База всех 40 фотографий с привязкой к главам и подписям
const PHOTOS = [
  { file: '1393.jpg', cat: 'vibe', title: 'Вверх ногами', desc: 'Начало вечера, разгон на диване и проверка связи.' },
  { file: '1394.jpg', cat: 'vibe', title: 'Паутина на руке', desc: 'Максимальный настрой перед новогодним отсчётом.' },
  { file: '1395.jpg', cat: 'love', title: 'Тёплый момент', desc: 'Поцелуй в щёку посреди новогодней суеты.' },
  { file: '1396.jpg', cat: 'vibe', title: 'Хитрая ухмылка', desc: 'Когда план на ночь уже придуман.' },
  { file: '1397.jpg', cat: 'vibe', title: 'На стиле', desc: 'Серьёзный взгляд и фирменный жест.' },
  { file: '1398.jpg', cat: 'vibe', title: 'Рок-н-ролл', desc: 'Коза в кадр и оранжевый браслет.' },
  { file: '1399.jpg', cat: 'love', title: 'В полумраке', desc: 'Тихая секунда вдвоём вдали от шума.' },
  { file: '1400.jpg', cat: 'vibe', title: 'Взгляд в объектив', desc: 'Лампа для маникюра и новогодний вайб.' },
  { file: '1401.jpg', cat: 'vibe', title: 'Две руки', desc: 'Симметрия тату и чёрный тотал-лук.' },
  { file: '1388.jpg', cat: 'vibe', title: 'Профиль', desc: 'Поймали в моменте со вспышкой.' },

  { file: '1389.jpg', cat: 'afterparty', title: 'Общий сбор на кровати', desc: 'Кепка REHAB, пис в камеру и полный хаос.' },
  { file: '1390.jpg', cat: 'afterparty', title: 'Дубль два', desc: 'Никто не собирается сидеть смирно.' },
  { file: '1391.jpg', cat: 'afterparty', title: 'Глоток энергии', desc: 'Братский кадр на фоне ковра.' },
  { file: '1392.jpg', cat: 'afterparty', title: 'Плед со звёздами', desc: 'Размытое движение — лучший показатель хорошей тусовки.' },
  { file: '1378.jpg', cat: 'love', title: 'На часах 03:37', desc: 'Самое ламповое время новогодней ночи.' },
  { file: '1379.jpg', cat: 'love', title: '03:37 // Вдвоём', desc: 'Время остановилось.' },
  { file: '1380.jpg', cat: 'vibe', title: 'Двойной язык', desc: 'Селфи без фильтров и лишнего пафоса.' },
  { file: '1381.jpg', cat: 'vibe', title: 'Подмигивание', desc: 'Крупный план под вспышку мыльницы.' },
  { file: '1382.jpg', cat: 'love', title: 'Подруги', desc: 'Тёплый кадр на фоне узора.' },
  { file: '1383.jpg', cat: 'love', title: 'Близко', desc: 'Ещё один дубль из той же серии.' },

  { file: '1384.jpg', cat: 'vibe', title: 'Серьёзные щи', desc: 'Крупный портрет с максимальной харизмой.' },
  { file: '1385.jpg', cat: 'vibe', title: 'Смазанный фокус', desc: 'Когда камера не успевает за эмоциями.' },
  { file: '1386.jpg', cat: 'afterparty', title: 'Реакция дня', desc: 'Лицо, которое описывает весь 2025-й.' },
  { file: '1387.jpg', cat: 'love', title: 'Объятия в куче', desc: 'Все рядом, и больше ничего не нужно.' },
  { file: '1377.jpg', cat: 'street', title: 'Ночной двор', desc: 'Вышли подышать морозным воздухом.' },
  { file: '1370.jpg', cat: 'street', title: 'Ч/Б на площадке', desc: 'Контрастная ночная прогулка.' },
  { file: '1371.jpg', cat: 'street', title: 'Монохром вдвоём', desc: 'Чёрно-белая эстетика как с обложки альбома.' },
  { file: '1372.jpg', cat: 'street', title: 'На руках посреди ночи', desc: 'Ночная парковка и абсолютная свобода.' },
  { file: '1373.jpg', cat: 'vibe', title: 'Безумный селфи-кадр', desc: 'Энергия через край.' },
  { file: '1374.jpg', cat: 'street', title: 'У пешеходного перехода', desc: 'Ночной город, бомбер и кепка REHAB.' },

  { file: '1375.jpg', cat: 'street', title: 'Плечом к плечу', desc: 'Уличные огни на фоне.' },
  { file: '1376.jpg', cat: 'afterparty', title: 'Передышка в кепке', desc: 'Короткий привал перед новым раундом.' },
  { file: '1366.jpg', cat: 'afterparty', title: 'Коридорный движ', desc: 'Все в сборе, камера едва ловит фокус.' },
  { file: '1367.jpg', cat: 'afterparty', title: 'Крик в потолок', desc: 'Эмоции на пике громкости.' },
  { file: '1368.jpg', cat: 'afterparty', title: 'Тяжёлое утро 1 января', desc: 'Классика жанра, без которой Новый год не считается.' },
  { file: '1369.jpg', cat: 'afterparty', title: 'Руки вверх!', desc: 'Главный общий кадр всей тусовки.' },
  { file: '1364.jpg', cat: 'afterparty', title: 'Утренняя причёска', desc: 'Когда проснулись уже в 2026 году.' },
  { file: '1363.jpg', cat: 'afterparty', title: 'Крепкий сон', desc: 'Телефон на груди, батарейка на нуле.' },
  { file: '1362.jpg', cat: 'afterparty', title: 'Выживший', desc: 'Селфи на фоне спящего дивана.' },
  { file: '1361.jpg', cat: 'afterparty', title: 'Финальный аккорд', desc: 'Отражение в зеркале и последний кадр архива.' }
];

const QUOTES = [
  '«Кепка REHAB, вспышка в упор и музыка на полную громкость — идеальный переход в 2026-й».',
  '«03:37 на электронных часах — время, когда все самые честные разговоры только начинаются».',
  '«Чёрно-белые кадры на ночной улице выглядят как обложка андеграунд-релиза».',
  '«Главное правило этой ночи: никаких постановочных поз, только живой хаос».',
  '«1 января измеряется не часами, а количеством спящих людей на одном диване».'
];

const CAT_LABELS = {
  vibe: '01/ВАЙБ',
  street: '02/ЧБ',
  love: '03/ТЕПЛО',
  afterparty: '04/НОЧЬ'
};

// Состояние приложения
let currentPhotos = [...PHOTOS];
let activeFilter = 'all';
let currentModalIndex = 0;
let currentQuoteIndex = 0;
let viewedSet = new Set(JSON.parse(localStorage.getItem('ny26_viewed') || '[]'));
let reactionsData = JSON.parse(localStorage.getItem('ny26_reactions') || '{}');
let notesData = JSON.parse(localStorage.getItem('ny26_notes') || '{}');

// DOM элементы
const galleryEl = document.getElementById('gallery');
const photoCounterEl = document.getElementById('photoCounter');
const viewedStatEl = document.getElementById('viewedStat');
const totalLikesStatEl = document.getElementById('totalLikesStat');
const cameraFlashEl = document.getElementById('cameraFlash');

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
  renderGallery();
  updateStats();
  initScratchCard();
  initSnow();
  bindEvents();
});

// Отрисовка галереи
function renderGallery() {
  galleryEl.innerHTML = '';
  const filtered = activeFilter === 'all'
    ? currentPhotos
    : currentPhotos.filter(p => p.cat === activeFilter);

  photoCounterEl.textContent = `${filtered.length} КАДРОВ`;

  filtered.forEach((photo, idx) => {
    const card = document.createElement('article');
    card.className = 'photo-card';
    card.dataset.file = photo.file;

    // Если включен режим СТОЛ, задаём случайные координаты и наклон
    if (galleryEl.classList.contains('scatter-mode')) {
      const maxX = Math.max(200, galleryEl.clientWidth - 230);
      const maxY = 820;
      const randX = Math.floor(Math.random() * maxX);
      const randY = Math.floor(Math.random() * maxY);
      const randRot = (Math.random() * 24 - 12).toFixed(1);
      card.style.left = `${randX}px`;
      card.style.top = `${randY}px`;
      card.style.transform = `rotate(${randRot}deg)`;
      card.style.zIndex = idx + 1;
      makeDraggable(card, photo);
    }

    const img = document.createElement('img');
    img.src = `images/${photo.file}`;
    img.alt = photo.title;
    img.loading = 'lazy';
    img.onerror = () => {
      img.replaceWith(createFallback(photo.file));
    };

    const meta = document.createElement('div');
    meta.className = 'photo-card__meta';
    meta.innerHTML = `
      <span class="photo-card__title">${photo.title}</span>
      <span class="photo-card__tag">${CAT_LABELS[photo.cat]}</span>
    `;

    card.appendChild(img);
    card.appendChild(meta);

    if (!galleryEl.classList.contains('scatter-mode')) {
      card.addEventListener('click', () => openModalByFile(photo.file));
    }

    galleryEl.appendChild(card);
  });
}

function createFallback(filename) {
  const div = document.createElement('div');
  div.className = 'img-fallback';
  div.innerHTML = `Файл не найден:<br><strong>images/${filename}</strong>`;
  return div;
}

// Перетаскивание фото в режиме "СТОЛ"
function makeDraggable(el, photo) {
  let isDragging = false;
  let moved = false;
  let startX, startY, origX, origY;

  const onDown = (e) => {
    isDragging = true;
    moved = false;
    const pt = e.touches ? e.touches[0] : e;
    startX = pt.clientX;
    startY = pt.clientY;
    origX = parseFloat(el.style.left) || 0;
    origY = parseFloat(el.style.top) || 0;
    el.style.zIndex = 50;
  };

  const onMove = (e) => {
    if (!isDragging) return;
    const pt = e.touches ? e.touches[0] : e;
    const dx = pt.clientX - startX;
    const dy = pt.clientY - startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
    el.style.left = `${origX + dx}px`;
    el.style.top = `${origY + dy}px`;
  };

  const onUp = () => {
    if (!isDragging) return;
    isDragging = false;
    el.style.zIndex = 10;
    if (!moved) {
      openModalByFile(photo.file);
    }
  };

  el.addEventListener('mousedown', onDown);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onUp);

  el.addEventListener('touchstart', onDown, { passive: true });
  window.addEventListener('touchmove', onMove, { passive: true });
  window.addEventListener('touchend', onUp);
}

// Вспышка камеры
function triggerFlash() {
  cameraFlashEl.classList.add('active');
  setTimeout(() => cameraFlashEl.classList.remove('active'), 60);
}

// Лайтбокс
const lightbox = document.getElementById('lightbox');
const card3d = document.getElementById('card3d');
const modalImg = document.getElementById('modalImg');
const modalIndex = document.getElementById('modalIndex');
const modalFileName = document.getElementById('modalFileName');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const customNoteInput = document.getElementById('customNoteInput');

function openModalByFile(file) {
  const index = PHOTOS.findIndex(p => p.file === file);
  if (index === -1) return;
  openModal(index);
}

function openModal(index) {
  currentModalIndex = (index + PHOTOS.length) % PHOTOS.length;
  const photo = PHOTOS[currentModalIndex];

  card3d.classList.remove('flipped');
  modalImg.src = `images/${photo.file}`;
  modalIndex.textContent = `${String(currentModalIndex + 1).padStart(2, '0')} / ${PHOTOS.length}`;
  modalFileName.textContent = `FILE: ${photo.file}`;
  modalTitle.textContent = photo.title;
  modalDesc.textContent = photo.desc;
  customNoteInput.value = notesData[photo.file] || '';

  // Отмечаем как просмотренное
  viewedSet.add(photo.file);
  localStorage.setItem('ny26_viewed', JSON.stringify([...viewedSet]));
  updateStats();
  renderReactions(photo.file);

  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

function renderReactions(file) {
  const photoReacts = reactionsData[file] || { '🔥': 0, '💀': 0, '❤️': 0, '🥂': 0 };
  document.querySelectorAll('.react-btn').forEach(btn => {
    const emoji = btn.dataset.emoji;
    btn.querySelector('span').textContent = photoReacts[emoji] || 0;
  });
}

function updateStats() {
  viewedStatEl.textContent = `${viewedSet.size}/${PHOTOS.length}`;
  let total = 0;
  Object.values(reactionsData).forEach(obj => {
    Object.values(obj).forEach(count => total += count);
  });
  totalLikesStatEl.textContent = total;
}

// Скретч-карта
function initScratchCard() {
  const canvas = document.getElementById('scratchCanvas');
  const ctx = canvas.getContext('2d');
  const container = document.getElementById('scratchContainer');
  const scratchImg = document.getElementById('scratchImg');
  const scratchCaption = document.getElementById('scratchCaption');

  const pickRandomSecret = () => {
    const item = PHOTOS[Math.floor(Math.random() * PHOTOS.length)];
    scratchImg.src = `images/${item.file}`;
    scratchCaption.textContent = `${item.title} — ${item.desc}`;
  };

  const fillCover = () => {
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#222227';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Текст на защитном слое
    ctx.fillStyle = '#8a8a93';
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('СТЕРЕТЬ ЗАЩИТНЫЙ СЛОЙ // 2026', canvas.width / 2, canvas.height / 2);
  };

  pickRandomSecret();
  fillCover();

  let scratching = false;
  const scratch = (e) => {
    if (!scratching) return;
    const rect = canvas.getBoundingClientRect();
    const pt = e.touches ? e.touches[0] : e;
    const x = pt.clientX - rect.left;
    const y = pt.clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
  };

  canvas.addEventListener('mousedown', () => scratching = true);
  window.addEventListener('mouseup', () => scratching = false);
  canvas.addEventListener('mousemove', scratch);

  canvas.addEventListener('touchstart', (e) => { scratching = true; scratch(e); }, { passive: true });
  window.addEventListener('touchend', () => scratching = false);
  canvas.addEventListener('touchmove', scratch, { passive: true });

  document.getElementById('resetScratch').addEventListener('click', () => {
    pickRandomSecret();
    fillCover();
  });
}

// События кнопок
function bindEvents() {
  // Переключение вида (Сетка / Стол)
  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-view]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (btn.dataset.view === 'scatter') {
        galleryEl.classList.add('scatter-mode');
      } else {
        galleryEl.classList.remove('scatter-mode');
      }
      renderGallery();
    });
  });

  // Режим 35MM
  const flashToggle = document.getElementById('flashToggle');
  flashToggle.addEventListener('click', () => {
    document.body.classList.toggle('mode-35mm');
    flashToggle.classList.toggle('active');
    triggerFlash();
  });

  // Случайный кадр
  document.getElementById('randomBtn').addEventListener('click', () => {
    triggerFlash();
    const randIndex = Math.floor(Math.random() * PHOTOS.length);
    setTimeout(() => openModal(randIndex), 120);
  });

  // Фильтры глав
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderGallery();
    });
  });

  // Перемешать порядок
  document.getElementById('shuffleGridBtn').addEventListener('click', () => {
    currentPhotos.sort(() => Math.random() - 0.5);
    renderGallery();
  });

  // Цитаты хроники
  document.getElementById('nextQuoteBtn').addEventListener('click', () => {
    currentQuoteIndex = (currentQuoteIndex + 1) % QUOTES.length;
    document.getElementById('oracleText').textContent = QUOTES[currentQuoteIndex];
  });

  // Модалка
  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('modalBackdrop').addEventListener('click', closeModal);
  document.getElementById('flipCardBtn').addEventListener('click', () => {
    card3d.classList.toggle('flipped');
  });

  document.getElementById('prevPhotoBtn').addEventListener('click', () => openModal(currentModalIndex - 1));
  document.getElementById('nextPhotoBtn').addEventListener('click', () => openModal(currentModalIndex + 1));

  // Сохранение заметки на обороте
  document.getElementById('saveNoteBtn').addEventListener('click', (e) => {
    const file = PHOTOS[currentModalIndex].file;
    notesData[file] = customNoteInput.value.trim();
    localStorage.setItem('ny26_notes', JSON.stringify(notesData));
    const originalText = e.target.textContent;
    e.target.textContent = '✓ Сохранено';
    setTimeout(() => e.target.textContent = originalText, 1200);
  });

  // Реакции
  document.querySelectorAll('.react-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const file = PHOTOS[currentModalIndex].file;
      const emoji = btn.dataset.emoji;
      if (!reactionsData[file]) reactionsData[file] = { '🔥': 0, '💀': 0, '❤️': 0, '🥂': 0 };
      reactionsData[file][emoji] = (reactionsData[file][emoji] || 0) + 1;
      localStorage.setItem('ny26_reactions', JSON.stringify(reactionsData));

      renderReactions(file);
      updateStats();
      spawnFloatingEmoji(emoji, e.clientX, e.clientY);
    });
  });

  // Клавиатура
  window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') openModal(currentModalIndex - 1);
    if (e.key === 'ArrowRight') openModal(currentModalIndex + 1);
  });

  // Наверх
  document.getElementById('scrollTopBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function spawnFloatingEmoji(emoji, x, y) {
  const el = document.createElement('div');
  el.className = 'floating-emoji';
  el.textContent = emoji;
  el.style.left = `${x - 10}px`;
  el.style.top = `${y - 20}px`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

// Лёгкий фоновый снег
function initSnow() {
  const canvas = document.getElementById('snowCanvas');
  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const flakes = Array.from({ length: 45 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.8 + 0.6,
    speed: Math.random() * 0.6 + 0.2,
    drift: Math.random() * 0.4 - 0.2
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#ffffff';
    flakes.forEach(f => {
      f.y += f.speed;
      f.x += f.drift;
      if (f.y > height) f.y = -5;
      if (f.x > width) f.x = 0;
      if (f.x < 0) f.x = width;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}
