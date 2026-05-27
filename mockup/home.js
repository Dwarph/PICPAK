/**
 * PicPak Home mockup — draggable hero carousel, view toggle, dev state picker
 */

(function () {
  const SYNCED_DEVICES = [
    {
      id: 'desk',
      title: 'PicPak',
      colorway: 'red',
      connected: true,
      stats: '0 photos · 79% battery',
    },
    {
      id: 'kitchen',
      title: 'PicPak · Kitchen',
      colorway: 'white',
      connected: false,
      stats: '0 photos',
    },
    {
      id: 'office',
      title: 'PicPak · Office',
      colorway: 'teal',
      connected: false,
      stats: '0 photos',
    },
  ];

  const DEVICE_MARKUP = `
    <div class="picpak-device__screen"></div>
    <div class="picpak-device__chin">
      <div class="picpak-device__button"></div>
      <span class="picpak-device__label">PICPAK</span>
    </div>
  `;

  const SNAP_DEADZONE = 0.14;
  const PAIR_OVERSCROLL = 0.38;

  const app = document.getElementById('app');
  const homeTop = document.getElementById('home-top');
  const homeScroll = document.getElementById('home-scroll');
  const moreStub = document.getElementById('more-stub');

  const panels = {
    hero: document.getElementById('panel-hero'),
    'pair-new': document.getElementById('panel-pair-new'),
    list: document.getElementById('panel-list'),
  };

  const carouselEl = document.getElementById('hero-carousel');
  const viewportEl = document.getElementById('hero-carousel-viewport');
  const trackEl = document.getElementById('hero-carousel-track');
  const heroName = document.getElementById('hero-name');
  const heroChip = document.getElementById('hero-chip');
  const heroStats = document.getElementById('hero-stats');
  const heroUpload = document.getElementById('hero-upload');
  const heroConnect = document.getElementById('hero-connect');
  const pagerDots = document.getElementById('hero-pager-dots');
  const pagerPrev = document.getElementById('hero-pager-prev');
  const pagerNext = document.getElementById('hero-pager-next');

  const viewToggleBtns = document.querySelectorAll('.picpak-view-toggle__btn');
  const devBtns = document.querySelectorAll('.picpak-dev-bar__btn');
  const navTabs = document.querySelectorAll('.picpak-nav__tab');

  const heroStates = new Set(['connected', 'disconnected']);
  let homeState = 'connected';
  let view = 'hero';
  let carouselIndex = 0;
  /** Fractional scroll position while dragging */
  let scrollPos = 0;
  let dragStartX = 0;
  let dragStartPos = 0;
  let isDragging = false;
  let stepPx = 253;
  let viewportCenterPx = 179;

  const slideEls = [];

  function lastDeviceIndex() {
    return SYNCED_DEVICES.length - 1;
  }

  function clampIndex(index) {
    const last = lastDeviceIndex();
    const n = Math.round(Number(index));
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(last, n));
  }

  function readCarouselMetrics() {
    if (!carouselEl || !viewportEl) return;

    const viewportW = viewportEl.clientWidth;
    if (viewportW <= 0) return;

    carouselEl.style.setProperty('--picpak-hero-viewport-w', `${viewportW}px`);
    trackEl.style.transition = 'none';
    void trackEl.offsetWidth;

    if (slideEls[0]) {
      const measured = slideEls[0].offsetWidth;
      if (measured > 0) stepPx = measured;
    }
    viewportCenterPx = viewportW / 2;

    if (!Number.isFinite(stepPx) || stepPx <= 0) stepPx = 253;
    if (!Number.isFinite(viewportCenterPx)) viewportCenterPx = viewportW / 2;
  }

  function centerOffsetForIndex(index) {
    const slide = slideEls[clampIndex(index)];
    if (!slide || !viewportEl) return 0;
    const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
    return viewportEl.clientWidth / 2 - slideCenter;
  }

  function centerOffsetForPosition(pos) {
    const last = lastDeviceIndex();
    const i0 = Math.max(0, Math.min(last, Math.floor(pos)));
    const i1 = Math.max(0, Math.min(last, Math.ceil(pos)));
    if (i0 === i1) return centerOffsetForIndex(i0);
    const t = pos - i0;
    return (
      centerOffsetForIndex(i0) +
      (centerOffsetForIndex(i1) - centerOffsetForIndex(i0)) * t
    );
  }

  function createDeviceEl(device, { focus = false } = {}) {
    const el = document.createElement('div');
    el.className = `picpak-device picpak-device--${device.colorway}`;
    if (focus) el.classList.add('picpak-device--hero-focus');
    el.dataset.size = '220';
    el.innerHTML = DEVICE_MARKUP;
    return el;
  }

  function buildCarouselTrack() {
    trackEl.replaceChildren();
    slideEls.length = 0;
    SYNCED_DEVICES.forEach((device) => {
      const slide = document.createElement('div');
      slide.className = 'picpak-hero-carousel__slide';
      slide.appendChild(createDeviceEl(device));
      trackEl.appendChild(slide);
      slideEls.push(slide);
    });
    trackEl.style.transition = 'none';
    trackEl.style.transform = 'translate3d(0, 0, 0)';
    readCarouselMetrics();
    applyTrackTransform(scrollPos, false);
    updateActiveSlides();
  }

  function applyTrackTransform(pos, animate) {
    trackEl.style.transition = animate
      ? 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)'
      : 'none';
    const x = centerOffsetForPosition(pos);
    trackEl.style.transform = `translate3d(${x}px, 0, 0)`;
  }

  function updateActiveSlides() {
    const nearest = clampIndex(scrollPos);
    slideEls.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === nearest);
      const device = slide.querySelector('.picpak-device');
      device?.classList.toggle('picpak-device--hero-focus', i === nearest);
    });
  }

  function renderMeta(index) {
    const safeIndex = clampIndex(index);
    const device = SYNCED_DEVICES[safeIndex];
    if (!device) return;
    heroName.textContent = device.title;
    heroStats.textContent = device.stats;

    if (device.connected) {
      heroChip.textContent = 'Connected';
      heroChip.className = 'picpak-chip picpak-chip--filled';
      heroUpload.hidden = false;
      heroUpload.disabled = false;
      heroUpload.className =
        'picpak-btn picpak-btn--icon picpak-btn--primary btn-icon';
      heroUpload.setAttribute('aria-label', 'Upload');
      heroConnect.hidden = true;
      carouselEl.classList.remove('picpak-hero-carousel--faded');
    } else {
      heroChip.textContent = 'Not connected';
      heroChip.className = 'picpak-chip picpak-chip--soft';
      heroUpload.hidden = false;
      heroUpload.disabled = true;
      heroUpload.className =
        'picpak-btn picpak-btn--icon picpak-btn--disabled btn-icon';
      heroUpload.setAttribute('aria-label', 'Upload disabled');
      heroConnect.hidden = false;
      carouselEl.classList.add('picpak-hero-carousel--faded');
    }
  }

  function renderPagerDots() {
    pagerDots.replaceChildren();
    SYNCED_DEVICES.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'picpak-pager__dot';
      if (i === carouselIndex) dot.classList.add('picpak-pager__dot--active');
      dot.setAttribute('aria-label', `PicPak ${i + 1}`);
      dot.addEventListener('click', () => goToIndex(i));
      pagerDots.appendChild(dot);
    });
    const pair = document.createElement('button');
    pair.type = 'button';
    pair.className = 'picpak-pager__pair';
    pair.textContent = '+';
    pair.setAttribute('aria-label', 'Pair new PicPak');
    pair.addEventListener('click', () => setHomeState('pair-new'));
    pagerDots.appendChild(pair);
  }

  function syncCarouselUi(animate) {
    carouselIndex = clampIndex(scrollPos);
    scrollPos = carouselIndex;
    if (!isDragging) readCarouselMetrics();
    applyTrackTransform(scrollPos, animate);
    updateActiveSlides();
    renderMeta(carouselIndex);
    renderPagerDots();

    const lastIndex = lastDeviceIndex();
    pagerPrev.disabled = carouselIndex === 0;
    pagerNext.disabled = false;
    pagerNext.setAttribute(
      'aria-label',
      carouselIndex === lastIndex ? 'Pair new PicPak' : 'Next',
    );
    app.dataset.carouselIndex = String(carouselIndex);
  }

  function goToIndex(index, { animate = true } = {}) {
    scrollPos = clampIndex(index);
    syncCarouselUi(animate);
  }

  function snapFromDrag() {
    const last = lastDeviceIndex();
    const origin = carouselIndex;

    if (scrollPos > last + PAIR_OVERSCROLL) {
      scrollPos = last;
      applyTrackTransform(scrollPos, true);
      setHomeState('pair-new');
      return;
    }

    let target = clampIndex(scrollPos);
    if (Math.abs(scrollPos - origin) < SNAP_DEADZONE) {
      target = origin;
    }

    scrollPos = target;
    syncCarouselUi(true);
  }

  function onCarouselPointerMove(e) {
    if (!isDragging) return;
    e.preventDefault();
    const deltaX = e.clientX - dragStartX;
    const last = lastDeviceIndex();
    const step = stepPx > 0 ? stepPx : 253;
    let next = dragStartPos - deltaX / step;

    const min = 0;
    const max = last + PAIR_OVERSCROLL;
    if (next < min) next = min + (next - min) * 0.25;
    else if (next > max) next = max + (next - max) * 0.25;

    scrollPos = next;
    applyTrackTransform(scrollPos, false);
    updateActiveSlides();
  }

  function onCarouselPointerEnd(e) {
    if (!isDragging) return;
    isDragging = false;
    viewportEl.classList.remove('is-dragging');
    document.removeEventListener('pointermove', onCarouselPointerMove);
    document.removeEventListener('pointerup', onCarouselPointerEnd);
    document.removeEventListener('pointercancel', onCarouselPointerEnd);
    snapFromDrag();
  }

  function bindCarouselDrag() {
    if (!viewportEl || !trackEl) return;

    const dragTargets = [viewportEl, trackEl];

    dragTargets.forEach((el) => {
      el.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        isDragging = true;
        dragStartX = e.clientX;
        dragStartPos = scrollPos;
        viewportEl.classList.add('is-dragging');
        applyTrackTransform(scrollPos, false);
        document.addEventListener('pointermove', onCarouselPointerMove);
        document.addEventListener('pointerup', onCarouselPointerEnd);
        document.addEventListener('pointercancel', onCarouselPointerEnd);
      });
    });
  }

  function carouselPrev() {
    goToIndex(carouselIndex - 1);
  }

  function carouselNext() {
    if (carouselIndex < SYNCED_DEVICES.length - 1) {
      goToIndex(carouselIndex + 1);
    } else {
      setHomeState('pair-new');
    }
  }

  function setActivePanel(panel) {
    Object.values(panels).forEach((el) => {
      if (!el) return;
      el.classList.remove('is-active');
      el.hidden = true;
    });
    if (panel) {
      panel.classList.add('is-active');
      panel.hidden = false;
    }
  }

  function syncViewToggle() {
    viewToggleBtns.forEach((btn) => {
      const isHero = btn.dataset.view === 'hero';
      const isList = btn.dataset.view === 'list';
      const active =
        (view === 'hero' && isHero) || (view === 'list' && isList);
      btn.classList.toggle('picpak-view-toggle__btn--active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function syncDevBar() {
    devBtns.forEach((btn) => {
      btn.setAttribute(
        'aria-pressed',
        btn.dataset.state === homeState ? 'true' : 'false',
      );
    });
  }

  function applyHomeState() {
    app.dataset.homeState = homeState;
    app.dataset.view = view;

    homeTop.classList.remove('picpak-home-top--hidden');

    if (homeState === 'pair-new') {
      view = 'hero';
      setActivePanel(panels['pair-new']);
    } else if (homeState === 'list' || view === 'list') {
      view = 'list';
      setActivePanel(panels.list);
    } else {
      view = 'hero';
      setActivePanel(panels.hero);
      scrollPos = homeState === 'disconnected' ? 1 : 0;
      requestAnimationFrame(() => {
        readCarouselMetrics();
        syncCarouselUi(false);
      });
    }

    syncViewToggle();
    syncDevBar();
  }

  function setHomeState(state) {
    homeState = state;
    if (state === 'list') {
      view = 'list';
    } else if (heroStates.has(state)) {
      view = 'hero';
    }
    applyHomeState();
  }

  function setView(nextView) {
    if (homeState === 'pair-new') return;
    view = nextView;
    if (view === 'list') {
      homeState = 'list';
    } else if (homeState === 'list') {
      homeState = 'connected';
    }
    applyHomeState();
  }

  viewToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => setView(btn.dataset.view));
  });

  devBtns.forEach((btn) => {
    btn.addEventListener('click', () => setHomeState(btn.dataset.state));
  });

  navTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const isHome = tab.dataset.tab === 'home';
      navTabs.forEach((t) => {
        const home = t.dataset.tab === 'home';
        t.classList.toggle('picpak-nav__tab--active', home === isHome);
        t.classList.toggle('picpak-nav__tab--inactive', home !== isHome);
      });

      if (isHome) {
        moreStub.classList.remove('is-active');
        moreStub.hidden = true;
        homeScroll.hidden = false;
        applyHomeState();
      } else {
        Object.values(panels).forEach((el) => {
          if (el) {
            el.classList.remove('is-active');
            el.hidden = true;
          }
        });
        homeTop.classList.add('picpak-home-top--hidden');
        homeScroll.hidden = true;
        moreStub.hidden = false;
        moreStub.classList.add('is-active');
      }
    });
  });

  document.querySelector('.picpak-pair-shortcut')?.addEventListener('click', () => {
    setHomeState('pair-new');
  });

  document.querySelector('.picpak-list-pair-tile')?.addEventListener('click', () => {
    setHomeState('pair-new');
  });

  pagerPrev.addEventListener('click', carouselPrev);
  pagerNext.addEventListener('click', carouselNext);

  window.addEventListener('resize', () => {
    readCarouselMetrics();
    applyTrackTransform(scrollPos, false);
  });

  buildCarouselTrack();
  bindCarouselDrag();

  const params = new URLSearchParams(window.location.search);
  if (params.get('dev') === '0') {
    document.body.classList.remove('picpak-mockup-body--dev');
  }

  applyHomeState();
})();
