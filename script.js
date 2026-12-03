(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;

  const progressBar = document.getElementById('progressBar');
  const slideCounter = document.getElementById('slideCounter');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const overviewBtn = document.getElementById('overviewBtn');
  const gridToggleBtn = document.getElementById('gridToggleBtn');
  const closeOverviewBtn = document.getElementById('closeOverviewBtn');
  const overviewOverlay = document.getElementById('overviewOverlay');
  const overviewGrid = document.getElementById('overviewGrid');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const deckStage = document.getElementById('deckStage');

  // Controles de demonstração ao vivo (scrcpy)
  const phoneScreen = document.getElementById('phoneScreen');
  const phonePlaceholder = document.getElementById('phonePlaceholder');
  const phoneHint = phonePlaceholder?.querySelector('.phone-placeholder__hint');
  const phoneToolbar = document.getElementById('phoneToolbar');
  const zoomOutBtn = document.getElementById('zoomOutBtn');
  const resetViewBtn = document.getElementById('resetViewBtn');
  const zoomInBtn = document.getElementById('zoomInBtn');
  const toggleFitBtn = document.getElementById('toggleFitBtn');
  const demoVideo = document.getElementById('demoVideo');
  const stopShareBtn = document.getElementById('stopShareBtn');

  let currentIndex = 0;
  let exitTimer = null;
  let touchStartX = null;
  let touchStartY = null;
  let activeStream = null;
  let zoomLevel = 1;
  let panX = 0;
  let panY = 0;
  let isCover = false;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragOriginX = 0;
  let dragOriginY = 0;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function pad(num) {
    return String(num).padStart(2, '0');
  }

  function animateCounters(slideEl) {
    const counters = slideEl.querySelectorAll('[data-count]');
    if (!counters.length) return;

    counters.forEach((el) => {
      const target = Number(el.dataset.count);
      if (Number.isNaN(target)) return;

      if (prefersReducedMotion) {
        el.textContent = String(target);
        return;
      }

      const duration = 720;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(eased * target));
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = String(target);
        }
      }

      el.textContent = '0';
      requestAnimationFrame(tick);
    });
  }

  function updateControls() {
    const slideNum = currentIndex + 1;
    slideCounter.textContent = `${pad(slideNum)} / ${pad(totalSlides)}`;
    progressBar.style.width = `${(slideNum / totalSlides) * 100}%`;
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === totalSlides - 1;

    const overviewItems = overviewGrid.querySelectorAll('.overview-item');
    overviewItems.forEach((item, idx) => {
      item.classList.toggle('is-current', idx === currentIndex);
    });
  }

  function goToSlide(targetIndex, { updateHash = true } = {}) {
    const clamped = Math.max(0, Math.min(totalSlides - 1, targetIndex));
    if (clamped === currentIndex && slides[clamped].classList.contains('is-active')) {
      return;
    }

    const prevSlide = slides[currentIndex];
    const nextSlide = slides[clamped];
    const goingForward = clamped >= currentIndex;

    if (exitTimer) {
      clearTimeout(exitTimer);
      slides.forEach((s) => s.classList.remove('is-exiting-left', 'is-exiting-right'));
    }

    if (prevSlide && prevSlide !== nextSlide) {
      prevSlide.classList.remove('is-active');
      prevSlide.classList.add(goingForward ? 'is-exiting-left' : 'is-exiting-right');
      exitTimer = setTimeout(() => {
        prevSlide.classList.remove('is-exiting-left', 'is-exiting-right');
      }, 480);
    }

    // Ajusta posição inicial antes de ativar para respeitar a direção da navegação
    if (!prefersReducedMotion && prevSlide !== nextSlide) {
      nextSlide.style.transition = 'none';
      nextSlide.style.transform = goingForward
        ? 'translate3d(42px, 0, 0) scale(0.988)'
        : 'translate3d(-42px, 0, 0) scale(0.988)';
      void nextSlide.offsetWidth;
      nextSlide.style.transition = '';
      nextSlide.style.transform = '';
    }

    nextSlide.classList.add('is-active');
    currentIndex = clamped;

    animateCounters(nextSlide);
    updateControls();

    if (updateHash) {
      const nextHash = `#${currentIndex + 1}`;
      if (window.location.hash !== nextHash) {
        history.replaceState(null, '', nextHash);
      }
    }
  }

  function nextSlide() {
    if (currentIndex < totalSlides - 1) {
      goToSlide(currentIndex + 1);
    }
  }

  function prevSlide() {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    }
  }

  function buildOverview() {
    const fragment = document.createDocumentFragment();
    slides.forEach((slide, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'overview-item';
      const title = slide.dataset.title || `Slide ${idx + 1}`;
      btn.innerHTML = `
        <span class="overview-item__num">SLIDE ${pad(idx + 1)}</span>
        <span class="overview-item__title">${title}</span>
      `;
      btn.addEventListener('click', () => {
        closeOverview();
        goToSlide(idx);
      });
      fragment.appendChild(btn);
    });
    overviewGrid.appendChild(fragment);
  }

  function openOverview() {
    overviewOverlay.hidden = false;
    updateControls();
  }

  function closeOverview() {
    overviewOverlay.hidden = true;
  }

  function toggleOverview() {
    if (overviewOverlay.hidden) {
      openOverview();
    } else {
      closeOverview();
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function parseHashIndex() {
    const match = window.location.hash.match(/^#(\d+)$/);
    if (!match) return 0;
    const num = Number(match[1]);
    if (num >= 1 && num <= totalSlides) {
      return num - 1;
    }
    return 0;
  }

  // Eventos de UI
  prevBtn.addEventListener('click', prevSlide);
  nextBtn.addEventListener('click', nextSlide);
  overviewBtn.addEventListener('click', toggleOverview);
  gridToggleBtn.addEventListener('click', toggleOverview);
  closeOverviewBtn.addEventListener('click', closeOverview);
  fullscreenBtn.addEventListener('click', toggleFullscreen);

  overviewOverlay.addEventListener('click', (event) => {
    if (event.target === overviewOverlay) {
      closeOverview();
    }
  });

  function applyVideoTransform() {
    if (demoVideo) {
      demoVideo.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomLevel})`;
    }
    if (resetViewBtn) {
      resetViewBtn.textContent = `${Math.round(zoomLevel * 100)}%`;
    }
    if (phoneScreen) {
      phoneScreen.classList.toggle('is-draggable', Boolean(activeStream && zoomLevel > 1));
    }
  }

  function setZoom(nextZoom) {
    zoomLevel = Math.max(1, Math.min(2.5, Math.round(nextZoom * 100) / 100));
    if (zoomLevel === 1) {
      panX = 0;
      panY = 0;
    }
    applyVideoTransform();
  }

  function resetVideoView() {
    zoomLevel = 1;
    panX = 0;
    panY = 0;
    isCover = false;
    isDragging = false;
    if (demoVideo) demoVideo.classList.remove('is-cover');
    if (toggleFitBtn) toggleFitBtn.classList.remove('is-active');
    if (phoneScreen) phoneScreen.classList.remove('is-dragging', 'is-draggable');
    applyVideoTransform();
  }

  function stopScreenShare() {
    if (activeStream) {
      activeStream.getTracks().forEach((track) => track.stop());
      activeStream = null;
    }

    resetVideoView();

    if (demoVideo) {
      demoVideo.srcObject = null;
      demoVideo.hidden = true;
    }

    if (phonePlaceholder) phonePlaceholder.hidden = false;
    if (phoneScreen) phoneScreen.classList.remove('is-live');
    if (phoneToolbar) phoneToolbar.hidden = true;
    if (phoneHint) phoneHint.textContent = 'Clique aqui para compartilhar a tela do aparelho';
  }

  async function startScreenShare() {
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getDisplayMedia !== 'function') {
      if (phoneHint) {
        phoneHint.textContent = 'Disponível apenas via HTTPS ou localhost.';
      }
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { cursor: 'always' },
        audio: false,
      });

      if (activeStream) {
        activeStream.getTracks().forEach((track) => track.stop());
      }

      activeStream = stream;
      resetVideoView();
      if (demoVideo) {
        demoVideo.srcObject = stream;
        demoVideo.hidden = false;
        demoVideo.play?.().catch(() => {});
      }

      if (phonePlaceholder) phonePlaceholder.hidden = true;
      if (phoneScreen) phoneScreen.classList.add('is-live');
      if (phoneToolbar) phoneToolbar.hidden = false;

      const [videoTrack] = stream.getVideoTracks();
      if (videoTrack) {
        videoTrack.addEventListener('ended', stopScreenShare, { once: true });
      }
    } catch (err) {
      if (err && err.name !== 'AbortError' && err.name !== 'NotAllowedError' && phoneHint) {
        phoneHint.textContent = 'Não foi possível iniciar o compartilhamento de tela.';
      }
    }
  }

  if (phoneToolbar) {
    phoneToolbar.addEventListener('click', (event) => event.stopPropagation());
    phoneToolbar.addEventListener('pointerdown', (event) => event.stopPropagation());
  }
  if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => setZoom(zoomLevel - 0.15));
  if (zoomInBtn) zoomInBtn.addEventListener('click', () => setZoom(zoomLevel + 0.15));
  if (resetViewBtn) resetViewBtn.addEventListener('click', resetVideoView);
  if (toggleFitBtn && demoVideo) {
    toggleFitBtn.addEventListener('click', () => {
      isCover = !isCover;
      demoVideo.classList.toggle('is-cover', isCover);
      toggleFitBtn.classList.toggle('is-active', isCover);
    });
  }
  if (stopShareBtn) stopShareBtn.addEventListener('click', stopScreenShare);

  if (phoneScreen) {
    phoneScreen.addEventListener('click', () => {
      if (!activeStream) startScreenShare();
    });
    phoneScreen.addEventListener('keydown', (event) => {
      if ((event.key === 'Enter' || event.key === ' ') && !activeStream) {
        event.preventDefault();
        startScreenShare();
      }
    });
    phoneScreen.addEventListener('wheel', (event) => {
      if (!activeStream) return;
      event.preventDefault();
      setZoom(zoomLevel + (event.deltaY < 0 ? 0.15 : -0.15));
    }, { passive: false });
    phoneScreen.addEventListener('pointerdown', (event) => {
      if (!activeStream || zoomLevel <= 1) return;
      isDragging = true;
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      dragOriginX = panX;
      dragOriginY = panY;
      phoneScreen.classList.add('is-dragging');
      phoneScreen.setPointerCapture?.(event.pointerId);
    });
    phoneScreen.addEventListener('pointermove', (event) => {
      if (!isDragging) return;
      panX = dragOriginX + (event.clientX - dragStartX);
      panY = dragOriginY + (event.clientY - dragStartY);
      applyVideoTransform();
    });
    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      phoneScreen.classList.remove('is-dragging');
    };
    phoneScreen.addEventListener('pointerup', endDrag);
    phoneScreen.addEventListener('pointercancel', endDrag);
  }

  // Navegação por teclado
  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (!overviewOverlay.hidden) {
      if (event.key === 'Escape' || event.key.toLowerCase() === 'g') {
        event.preventDefault();
        closeOverview();
      }
      return;
    }

    if (event.key === ' ' && (tag === 'BUTTON' || event.target === phoneScreen)) {
      return;
    }

    switch (event.key) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
        event.preventDefault();
        nextSlide();
        break;
      case 'ArrowLeft':
      case 'PageUp':
        event.preventDefault();
        prevSlide();
        break;
      case 'Home':
        event.preventDefault();
        goToSlide(0);
        break;
      case 'End':
        event.preventDefault();
        goToSlide(totalSlides - 1);
        break;
      case 'g':
      case 'G':
        event.preventDefault();
        toggleOverview();
        break;
      case 'f':
      case 'F':
        event.preventDefault();
        toggleFullscreen();
        break;
      default:
        break;
    }
  });

  // Suporte a gesto swipe em telas touch
  deckStage.addEventListener('touchstart', (event) => {
    if (event.touches.length !== 1) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
  }, { passive: true });

  deckStage.addEventListener('touchend', (event) => {
    if (touchStartX === null || touchStartY === null) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStartX;
    const dy = touch.clientY - touchStartY;
    touchStartX = null;
    touchStartY = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }, { passive: true });

  window.addEventListener('hashchange', () => {
    const idx = parseHashIndex();
    if (idx !== currentIndex) {
      goToSlide(idx, { updateHash: false });
    }
  });

  // Inicialização
  buildOverview();
  const initialIndex = parseHashIndex();
  slides.forEach((s) => s.classList.remove('is-active'));
  currentIndex = initialIndex;
  slides[currentIndex].classList.add('is-active');
  animateCounters(slides[currentIndex]);
  updateControls();
})();
