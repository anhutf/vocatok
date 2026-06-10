/*
TemplateMo 622 Clearwave
https://templatemo.com/tm-622-clearwave
Free for personal and commercial use
*/

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    if (!href) {
      return;
    }
    if (href === '#') {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (!target) {
      return;
    }
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

const nav = document.getElementById('mainNav');
if (nav) {
  window.addEventListener(
    'scroll',
    () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    },
    { passive: true },
  );
}

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
  function openMobileMenu() {
    hamburger.classList.add('open');
    mobileMenu.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    if (mobileMenu.classList.contains('open')) {
      closeMobileMenu();
      return;
    }
    openMobileMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMobileMenu();
    }
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMobileMenu());
  });
}

const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length > 0) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}

const cards = Array.from(document.querySelectorAll('.phone-card'));
const carouselDots = document.getElementById('carouselDots');
const carouselStage = document.getElementById('carouselStage');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const zoomPips = document.getElementById('zoomPips');
const zoomIn = document.getElementById('zoomIn');
const zoomOut = document.getElementById('zoomOut');

if (
  cards.length > 0 &&
  carouselDots &&
  carouselStage &&
  carouselPrev &&
  carouselNext &&
  zoomPips &&
  zoomIn &&
  zoomOut
) {
  const totalCards = cards.length;
  let currentCenter = 2;
  let autoTimer = null;
  let isAnimating = false;

  const zoomSteps = [
    { pw: 160, g1: 178, g2: 316, gh: 450, sh: 420 },
    { pw: 200, g1: 222, g2: 395, gh: 560, sh: 520 },
    { pw: 240, g1: 266, g2: 474, gh: 670, sh: 620 },
    { pw: 280, g1: 310, g2: 553, gh: 780, sh: 720 },
    { pw: 320, g1: 354, g2: 632, gh: 890, sh: 820 },
  ];
  let zoomLevel = 2;

  const posConfig = {
    center: [0, 0, 1, 1],
    left1: [-1, 28, 0.82, 1],
    right1: [1, -28, 0.82, 1],
    left2: [-1, 45, 0.64, 0.55],
    right2: [1, -45, 0.64, 0.55],
    'hidden-left': [-1, 60, 0.48, 0],
    'hidden-right': [1, -60, 0.48, 0],
  };

  const posGap = {
    center: 0,
    left1: 'g1',
    right1: 'g1',
    left2: 'g2',
    right2: 'g2',
    'hidden-left': 'gh',
    'hidden-right': 'gh',
  };

  function applyCardStyles(suppressTransition) {
    const step = zoomSteps[zoomLevel];
    cards.forEach((card) => {
      const position = card.dataset.pos;
      const config = posConfig[position];
      if (!config) {
        return;
      }
      const gapKey = posGap[position];
      const translateX = config[0] * (gapKey ? step[gapKey] : 0);
      const shell = card.querySelector('.phone-shell');

      if (suppressTransition) {
        card.style.transition = 'none';
        if (shell) {
          shell.style.transition = 'none';
        }
      }

      card.style.width = `${step.pw}px`;
      card.style.transform = `translateX(${translateX}px) rotateY(${config[1]}deg) scale(${config[2]})`;
      card.style.opacity = config[3];

      if (shell) {
        shell.style.width = `${step.pw}px`;
        shell.style.boxShadow =
          position === 'center'
            ? '0 0 0 1px rgba(150,175,170,0.6), 0 40px 80px rgba(13,30,28,0.22), 0 0 48px rgba(26,122,110,0.12), inset 0 1px 0 rgba(255,255,255,0.6)'
            : '';
      }

      if (suppressTransition) {
        requestAnimationFrame(() => {
          card.style.transition = '';
          if (shell) {
            shell.style.transition = '';
          }
        });
      }
    });

    carouselStage.style.height = `${step.sh}px`;
  }

  function getPositionForOffset(cardIndex, centerIndex, total) {
    let offset = cardIndex - centerIndex;
    while (offset > Math.floor(total / 2)) {
      offset -= total;
    }
    while (offset < -Math.floor(total / 2)) {
      offset += total;
    }

    const positionMap = {
      '-2': 'left2',
      '-1': 'left1',
      '0': 'center',
      '1': 'right1',
      '2': 'right2',
    };

    return positionMap[String(offset)] || (offset < 0 ? 'hidden-left' : 'hidden-right');
  }

  function updatePositions() {
    cards.forEach((card, index) => {
      card.dataset.pos = getPositionForOffset(index, currentCenter, totalCards);
    });

    carouselDots.querySelectorAll('.carousel-dot').forEach((dot, index) => {
      dot.classList.toggle('active', index === currentCenter);
    });

    applyCardStyles(false);
  }

  function goTo(index) {
    if (isAnimating) {
      return;
    }
    isAnimating = true;
    currentCenter = ((index % totalCards) + totalCards) % totalCards;
    updatePositions();
    setTimeout(() => {
      isAnimating = false;
    }, 700);
  }

  function next() {
    goTo((currentCenter + 1) % totalCards);
  }

  function prev() {
    goTo((currentCenter - 1 + totalCards) % totalCards);
  }

  cards.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.className = index === currentCenter ? 'carousel-dot active' : 'carousel-dot';
    dot.addEventListener('click', () => goTo(index));
    carouselDots.appendChild(dot);
  });

  carouselPrev.addEventListener('click', () => {
    prev();
    resetAuto();
  });

  carouselNext.addEventListener('click', () => {
    next();
    resetAuto();
  });

  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      if (card.dataset.pos === 'center') {
        return;
      }
      goTo(index);
      resetAuto();
    });
  });

  function startAuto() {
    autoTimer = setInterval(next, 3500);
  }

  function stopAuto() {
    clearInterval(autoTimer);
  }

  function resetAuto() {
    stopAuto();
    startAuto();
  }

  carouselStage.addEventListener('mouseenter', stopAuto);
  carouselStage.addEventListener('mouseleave', startAuto);

  let touchStartX = 0;
  carouselStage.addEventListener(
    'touchstart',
    (event) => {
      touchStartX = event.touches[0].clientX;
    },
    { passive: true },
  );

  carouselStage.addEventListener('touchend', (event) => {
    const diff = touchStartX - event.changedTouches[0].clientX;
    if (Math.abs(diff) <= 40) {
      return;
    }
    if (diff > 0) {
      next();
    } else {
      prev();
    }
    resetAuto();
  });

  zoomSteps.forEach((_, index) => {
    const pip = document.createElement('div');
    pip.className = index === zoomLevel ? 'zoom-pip active' : 'zoom-pip';
    pip.addEventListener('click', () => setZoom(index));
    zoomPips.appendChild(pip);
  });

  function setZoom(level) {
    zoomLevel = Math.max(0, Math.min(zoomSteps.length - 1, level));
    applyCardStyles(true);
    zoomPips.querySelectorAll('.zoom-pip').forEach((pip, index) => {
      pip.classList.toggle('active', index === zoomLevel);
    });
    zoomOut.disabled = zoomLevel === 0;
    zoomIn.disabled = zoomLevel === zoomSteps.length - 1;
  }

  zoomIn.addEventListener('click', () => setZoom(zoomLevel + 1));
  zoomOut.addEventListener('click', () => setZoom(zoomLevel - 1));

  updatePositions();
  setZoom(zoomLevel);
  startAuto();
}
