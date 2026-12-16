const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? 'Close' : 'Menu';
});

navLinks.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = 'Menu';
});

document.querySelector('#year').textContent = new Date().getFullYear();

const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme) {
  document.documentElement.dataset.theme = savedTheme;
}

function updateThemeButton() {
  const isLight = document.documentElement.dataset.theme === 'light';
  themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  themeToggle.title = isLight ? 'Switch to dark theme' : 'Switch to light theme';
  themeToggle.querySelector('.theme-icon').textContent = isLight ? '◑' : '◐';
}

updateThemeButton();

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  if (nextTheme === 'dark') {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = 'light';
  }
  localStorage.setItem('portfolio-theme', nextTheme);
  updateThemeButton();
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

if (!reducedMotion) {
  document.querySelectorAll('.project, .section-heading, .about-content, .contact').forEach((element) => {
    element.classList.add('reveal');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

if (finePointer && !reducedMotion) {
  const glow = document.querySelector('.cursor-glow');
  document.body.classList.add('pointer-active');

  window.addEventListener('pointermove', (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  });

  document.querySelectorAll('.project').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -3}deg) rotateY(${x * 3}deg) translateY(-2px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

if (!reducedMotion) {
  const canvas = document.querySelector('#tech-field');
  const context = canvas.getContext('2d');
  const code = '0101<>/{}[]()=+*;constletdefreturnAIMLRAGLLMTENSORFLOWPYTHON';
  let columns = [];
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  window.addEventListener('pointermove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  });

  function resizeField() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const columnWidth = window.innerWidth < 760 ? 34 : 24;
    columns = Array.from({ length: Math.ceil(window.innerWidth / columnWidth) }, (_, index) => ({
      x: index * columnWidth + 8,
      y: Math.random() * window.innerHeight,
      speed: 0.55 + Math.random() * 1.25,
      length: 7 + Math.floor(Math.random() * 12),
      offset: Math.floor(Math.random() * 20)
    }));
  }

  function drawField() {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);

    context.font = '10px Consolas, monospace';
    context.textAlign = 'left';

    for (const column of columns) {
      const mouseDistance = Math.abs(column.x - mouseX);
      const mouseInfluence = mouseDistance < 210 ? 1 - mouseDistance / 210 : 0;

      for (let index = 0; index < column.length; index += 1) {
        const y = column.y - index * 18;
        if (y < -20 || y > window.innerHeight + 20) continue;

        const symbolIndex = Math.abs(Math.floor(y / 18 + column.offset + index));
        const symbol = code[symbolIndex % code.length];
        const distanceToMouse = Math.hypot(column.x - mouseX, y - mouseY);
        const bright = distanceToMouse < 150;
        const alpha = (1 - index / column.length) * (bright ? 0.48 : 0.16 + mouseInfluence * 0.11);

        context.fillStyle = bright
          ? `rgba(182, 239, 112, ${Math.max(alpha, 0.36)})`
          : `rgba(100, 219, 232, ${alpha})`;
        context.fillText(symbol, column.x + mouseInfluence * 4, y);
      }

      column.y += column.speed;
      if (column.y - column.length * 18 > window.innerHeight) {
        column.y = -Math.random() * 260;
        column.speed = 0.55 + Math.random() * 1.25;
        column.length = 7 + Math.floor(Math.random() * 12);
      }
    }

    const glow = context.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 220);
    glow.addColorStop(0, 'rgba(100, 219, 232, 0.075)');
    glow.addColorStop(0.48, 'rgba(100, 219, 232, 0.025)');
    glow.addColorStop(1, 'rgba(100, 219, 232, 0)');
    context.fillStyle = glow;
    context.fillRect(mouseX - 220, mouseY - 220, 440, 440);

    requestAnimationFrame(drawField);
  }

  resizeField();
  window.addEventListener('resize', resizeField);
  requestAnimationFrame(drawField);
}

if (finePointer && !reducedMotion) {
  const hero = document.querySelector('.hero');
  const codeStage = document.querySelector('.code-stage');

  hero.addEventListener('pointermove', (event) => {
    if (!codeStage) return;
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    codeStage.style.transform = `rotate(-2deg) translate(${x * 18}px, ${y * 12}px)`;
  });

  hero.addEventListener('pointerleave', () => {
    if (codeStage) codeStage.style.transform = 'rotate(-2deg)';
  });
}
