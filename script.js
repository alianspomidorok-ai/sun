// ====== НАСТРОЙКИ — МЕНЯЙ ЗДЕСЬ ======
const HER_NAME = 'Солнышко';
const START_DATE = '2026-11-12T00:00:00';
const SECRET_WORD = 'love';

// ====== ИМЯ ======
document.getElementById('herName').textContent = HER_NAME;

// ====== ТАЙМЕР ======
const start = new Date(START_DATE).getTime();

function updateTimer() {
  const now = Date.now();
  const diff = now - start;

  const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent    = days;
  document.getElementById('hours').textContent   = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateTimer();
setInterval(updateTimer, 1000);

// ====== КНОПКА-СЮРПРИЗ ======
const revealBtn = document.getElementById('revealBtn');
const secret    = document.getElementById('secret');
const bgMusic   = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

revealBtn.addEventListener('click', () => {
  secret.classList.remove('hidden');
  revealBtn.style.display = 'none';

  const video = document.getElementById('loveVideo');
  if (video) {
    video.play().catch(() => {});
  }

  // Музыка запускается здесь — браузер разрешает после клика

  secret.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ====== МУЗЫКА ======
bgMusic.volume = 0.4;

musicToggle.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play().catch(err => console.warn('Не удалось включить музыку:', err));
    musicToggle.textContent = '⏸ Пауза';
  } else {
    bgMusic.pause();
    musicToggle.textContent = '🎵 Включить музыку';
  }
});

// Приглушаем музыку, когда играет видео
const loveVideo = document.getElementById('loveVideo');
if (loveVideo) {
  loveVideo.addEventListener('play',  () => { bgMusic.volume = 0.1; });
  loveVideo.addEventListener('pause', () => { bgMusic.volume = 0.4; });
  loveVideo.addEventListener('ended', () => { bgMusic.volume = 0.4; });
}

// ====== РОМАШКИ ВМЕСТО СЕРДЕЦ ======
const canvas = document.getElementById('hearts');
const ctx = canvas.getContext('2d');

let W, H;
function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const daisies = [];
const DAISY_COUNT = 30;

function randomDaisy() {
  return {
    x: Math.random() * W,
    y: Math.random() * -H,
    size: 10 + Math.random() * 16,
    speed: 0.4 + Math.random() * 1.2,
    sway: Math.random() * Math.PI * 2,
    swaySpeed: 0.01 + Math.random() * 0.02,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.02,
    opacity: 1
  };
}

for (let i = 0; i < DAISY_COUNT; i++) {
  const d = randomDaisy();
  d.y = Math.random() * H;
  daisies.push(d);
}

// Рисуем ромашку: белые лепестки + жёлтая серединка
function drawDaisy(x, y, size, rotation, opacity) {
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.translate(x, y);
  ctx.rotate(rotation);

  const petals = 8;
  const petalLength = size;
  const petalWidth = size * 0.45;

  // Лепестки
  ctx.fillStyle = '#fdf6ff';
  ctx.shadowColor = '#fdf6ff';
  ctx.shadowBlur = 6;

  for (let i = 0; i < petals; i++) {
    const angle = (Math.PI * 2 * i) / petals;
    ctx.save();
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(0, -petalLength * 0.55, petalWidth * 0.5, petalLength * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Серединка
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffd54a';
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.32, 0, Math.PI * 2);
  ctx.fill();

  // Блик на серединке
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.beginPath();
  ctx.arc(-size * 0.08, -size * 0.08, size * 0.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function animate() {
  ctx.clearRect(0, 0, W, H);

  daisies.forEach(d => {
    d.y += d.speed;
    d.sway += d.swaySpeed;
    d.rotation += d.rotationSpeed;
    const x = d.x + Math.sin(d.sway) * 24;

    drawDaisy(x, d.y, d.size, d.rotation, d.opacity);

    if (d.y > H + 50) {
      Object.assign(d, randomDaisy());
      d.y = -50;
    }
  });

  requestAnimationFrame(animate);
}
animate();

// ====== ГАЛЕРЕЯ / ЛАЙТБОКС ======
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightbox.classList.remove('hidden');
  });
});

function closeLightbox() {
  lightbox.classList.add('hidden');
  lightboxImg.src = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
    closeLightbox();
  }
});

// ====== ПАСХАЛКА ======
let buffer = '';
document.addEventListener('keydown', (e) => {
  if (e.key.length !== 1) return;
  buffer = (buffer + e.key.toLowerCase()).slice(-SECRET_WORD.length);
  if (buffer === SECRET_WORD) {
    document.getElementById('easterEgg').classList.remove('hidden');
    buffer = '';
  }
});

document.getElementById('closeEgg').addEventListener('click', () => {
  document.getElementById('easterEgg').classList.add('hidden');
});