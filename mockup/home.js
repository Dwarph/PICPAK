/**
 * PicPak Home mockup — draggable hero carousel, view toggle, device editor
 */

(function () {
  const DEFAULT_DEVICES = [
    {
      id: 'desk',
      title: 'PicPak',
      colorway: 'red',
      connected: true,
    },
    {
      id: 'kitchen',
      title: 'PicPak · Kitchen',
      colorway: 'white',
      connected: false,
    },
    {
      id: 'office',
      title: 'PicPak · Office',
      colorway: 'teal',
      connected: false,
    },
  ];

  const COLORWAYS = ['red', 'white', 'teal'];
  const DEVICE_MARKUP = `
    <div class="picpak-device__screen"></div>
    <div class="picpak-device__chin">
      <div class="picpak-device__button"></div>
      <span class="picpak-device__label">PICPAK</span>
    </div>
  `;

  const HERO_UPLOAD_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V8M8 12l4-4 4 4"/><path d="M4 18h16"/></svg>';
  const HERO_INFO_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" fill="none" stroke-width="1.5"/><path d="M12 11v5M12 8h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';

  const SNAP_DEADZONE = 0.14;
  const PAIR_OVERSCROLL = 0.38;

  const app = document.getElementById('app');
  const homeTop = document.getElementById('home-top');
  const homeScroll = document.getElementById('home-scroll');
  const moreStub = document.getElementById('more-stub');

  const panels = {
    hero: document.getElementById('panel-hero'),
    list: document.getElementById('panel-list'),
  };

  const pairSlideTemplate = document.getElementById('pair-slide-template');

  const carouselEl = document.getElementById('hero-carousel');
  const viewportEl = document.getElementById('hero-carousel-viewport');
  const trackEl = document.getElementById('hero-carousel-track');
  const heroScrub = document.getElementById('hero-scrub');
  const pagerDots = document.getElementById('hero-pager-dots');
  const pagerPrev = document.getElementById('hero-pager-prev');
  const pagerNext = document.getElementById('hero-pager-next');
  const pairShortcut = document.querySelector('.picpak-pair-shortcut');
  const listCardRows = document.getElementById('list-card-rows');
  const listPairTile = document.getElementById('list-pair-tile');
  const deviceEditorRows = document.getElementById('device-editor-rows');
  const deviceEditorAdd = document.getElementById('device-editor-add');
  const deviceEditorRestore = document.getElementById('device-editor-restore');

  const viewToggleBtns = document.querySelectorAll('.picpak-view-toggle__btn');
  const navTabs = document.querySelectorAll('.picpak-nav__tab');

  let syncedDevices = cloneDefaultDevices();
  let homeState = 'hero';
  let view = 'hero';
  let carouselIndex = 0;
  let scrollPos = 0;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartPos = 0;
  let isDragging = false;
  let dragAxis = null;
  const DRAG_AXIS_THRESHOLD = 10;
  let stepPx = 253;
  let viewportCenterPx = 179;

  const slideEls = [];

  function cloneDefaultDevices() {
    return DEFAULT_DEVICES.map((d) => ({ ...d }));
  }

  function statsForDevice(device) {
    return device.connected ? '0 photos · 79% battery' : '0 photos';
  }

  function deviceCount() {
    return syncedDevices.length;
  }

  function lastDeviceIndex() {
    return Math.max(0, deviceCount() - 1);
  }

  function pairSlideIndex() {
    return deviceCount();
  }

  function lastSlideIndex() {
    if (deviceCount() === 0) return 0;
    return pairSlideIndex();
  }

  function clampDeviceIndex(index) {
    if (deviceCount() === 0) return 0;
    const n = Math.round(Number(index));
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(lastDeviceIndex(), n));
  }

  function clampSlideIndex(index) {
    if (deviceCount() === 0) return 0;
    const n = Math.round(Number(index));
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(lastSlideIndex(), n));
  }

  function isOnPairSlide() {
    if (deviceCount() === 0) return slideEls.length > 0;
    return clampSlideIndex(scrollPos) === pairSlideIndex();
  }

  function viewportContentWidth() {
    if (!viewportEl) return 0;
    const styles = getComputedStyle(viewportEl);
    const padInline =
      (parseFloat(styles.paddingLeft) || 0) +
      (parseFloat(styles.paddingRight) || 0);
    return Math.max(0, viewportEl.clientWidth - padInline);
  }

  function readCarouselMetrics() {
    if (!carouselEl || !viewportEl) return;

    const contentW = viewportContentWidth();
    if (contentW <= 0) return;

    carouselEl.style.setProperty('--picpak-hero-viewport-w', `${contentW}px`);
    trackEl.style.transition = 'none';
    void trackEl.offsetWidth;

    if (slideEls[0]) {
      const measured = slideEls[0].offsetWidth;
      if (measured > 0) stepPx = measured;
    }
    viewportCenterPx = contentW / 2;

    if (!Number.isFinite(stepPx) || stepPx <= 0) stepPx = 253;
    if (!Number.isFinite(viewportCenterPx)) viewportCenterPx = contentW / 2;
  }

  function centerOffsetForIndex(index) {
    const slide = slideEls[index];
    if (!slide || !viewportEl) return 0;
    const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
    return viewportContentWidth() / 2 - slideCenter;
  }

  function centerOffsetForPosition(pos) {
    if (slideEls.length === 0) return 0;
    const last = lastSlideIndex();
    const i0 = Math.max(0, Math.min(last, Math.floor(pos)));
    const i1 = Math.max(0, Math.min(last, Math.ceil(pos)));
    if (i0 === i1) return centerOffsetForIndex(i0);
    const t = pos - i0;
    return (
      centerOffsetForIndex(i0) +
      (centerOffsetForIndex(i1) - centerOffsetForIndex(i0)) * t
    );
  }

  function createDeviceEl(device, { focus = false, size = '220' } = {}) {
    const el = document.createElement('div');
    const colorway = COLORWAYS.includes(device.colorway)
      ? device.colorway
      : 'red';
    el.className = `picpak-device picpak-device--${colorway}`;
    if (focus) el.classList.add('picpak-device--hero-focus');
    el.dataset.size = size;
    el.innerHTML = DEVICE_MARKUP;
    return el;
  }

  function createHeroChrome(device) {
    const chrome = document.createElement('div');
    chrome.className = 'picpak-hero-carousel__chrome';

    const meta = document.createElement('div');
    meta.className = 'picpak-hero-meta';

    const name = document.createElement('h1');
    name.className = 'picpak-hero-meta__name';
    name.textContent = device.title;

    const chip = document.createElement('span');
    chip.className = device.connected
      ? 'picpak-chip picpak-chip--filled'
      : 'picpak-chip picpak-chip--soft';
    chip.textContent = device.connected ? 'Connected' : 'Not connected';

    const stats = document.createElement('p');
    stats.className = 'picpak-hero-meta__stats';
    stats.textContent = statsForDevice(device);

    meta.append(name, chip, stats);

    const cta = document.createElement('div');
    cta.className = 'picpak-hero-cta';

    const actions = document.createElement('div');
    actions.className = 'picpak-hero-actions';

    const upload = document.createElement('button');
    upload.type = 'button';
    upload.className = device.connected
      ? 'picpak-btn picpak-btn--icon picpak-btn--primary btn-icon'
      : 'picpak-btn picpak-btn--icon picpak-btn--disabled btn-icon';
    upload.disabled = !device.connected;
    upload.setAttribute(
      'aria-label',
      device.connected ? 'Upload' : 'Upload disabled',
    );
    upload.innerHTML = HERO_UPLOAD_SVG;

    const info = document.createElement('button');
    info.type = 'button';
    info.className =
      'picpak-btn picpak-btn--icon picpak-btn--icon-neutral btn-icon';
    info.setAttribute('aria-label', 'Info');
    info.innerHTML = HERO_INFO_SVG;

    actions.append(upload, info);

    const connectSlot = document.createElement('div');
    connectSlot.className = 'picpak-hero-connect-slot';

    const connect = document.createElement('button');
    connect.type = 'button';
    connect.className =
      'picpak-btn picpak-btn--primary picpak-btn--compact picpak-hero-connect';
    connect.textContent = 'Connect';
    connect.hidden = device.connected;

    connectSlot.append(connect);
    cta.append(actions, connectSlot);
    chrome.append(meta, cta);
    return chrome;
  }

  function createHeroSlide(device) {
    const slide = document.createElement('div');
    slide.className = 'picpak-hero-carousel__slide';
    slide.dataset.deviceId = device.id;

    const inner = document.createElement('div');
    inner.className = 'picpak-hero-carousel__slide-inner';

    const deviceWrap = document.createElement('div');
    deviceWrap.className = 'picpak-hero-carousel__device-wrap';
    const deviceEl = createDeviceEl(device);
    if (!device.connected) {
      deviceEl.classList.add('picpak-device--disconnected');
    }
    deviceWrap.appendChild(deviceEl);
    inner.appendChild(deviceWrap);
    inner.appendChild(createHeroChrome(device));

    slide.appendChild(inner);
    return slide;
  }

  function createPairSlide() {
    const slide = document.createElement('div');
    slide.className =
      'picpak-hero-carousel__slide picpak-hero-carousel__slide--pair';

    const inner = document.createElement('div');
    inner.className =
      'picpak-hero-carousel__slide-inner picpak-hero-carousel__slide-inner--pair';

    if (pairSlideTemplate?.content.firstElementChild) {
      inner.appendChild(
        pairSlideTemplate.content.firstElementChild.cloneNode(true),
      );
    }

    slide.appendChild(inner);
    return slide;
  }

  function buildCarouselTrack() {
    trackEl.replaceChildren();
    slideEls.length = 0;

    if (deviceCount() === 0) {
      const pairOnly = createPairSlide();
      trackEl.appendChild(pairOnly);
      slideEls.push(pairOnly);
      scrollPos = 0;
      trackEl.style.transition = 'none';
      trackEl.style.transform = 'translate3d(0, 0, 0)';
      readCarouselMetrics();
      applyTrackTransform(0, false);
      updateActiveSlides();
      syncHomeStateFromCarousel();
      return;
    }

    syncedDevices.forEach((device) => {
      const slide = createHeroSlide(device);
      trackEl.appendChild(slide);
      slideEls.push(slide);
    });

    const pairSlide = createPairSlide();
    trackEl.appendChild(pairSlide);
    slideEls.push(pairSlide);

    if (scrollPos > pairSlideIndex()) {
      scrollPos = pairSlideIndex();
    }

    trackEl.style.transition = 'none';
    trackEl.style.transform = 'translate3d(0, 0, 0)';
    readCarouselMetrics();
    applyTrackTransform(scrollPos, false);
    updateActiveSlides();
    syncHomeStateFromCarousel();
  }

  function buildListPanel() {
    if (!listCardRows) return;
    listCardRows.replaceChildren();

    syncedDevices.forEach((device, i) => {
      if (i > 0) {
        const divider = document.createElement('div');
        divider.className = 'picpak-list-divider';
        listCardRows.appendChild(divider);
      }

      const row = document.createElement('div');
      row.className = 'picpak-list-row';
      if (device.connected) row.classList.add('picpak-list-row--connected');

      row.appendChild(createDeviceEl(device, { size: '56' }));

      const meta = document.createElement('div');
      meta.className = 'picpak-list-row__meta';

      const title = document.createElement('p');
      title.className = 'picpak-text-headline-md';
      title.style.fontSize = '16px';
      title.style.margin = '0';
      title.textContent = device.title;

      const chip = document.createElement('span');
      chip.className = device.connected
        ? 'picpak-chip picpak-chip--filled'
        : 'picpak-chip picpak-chip--soft';
      chip.textContent = device.connected ? 'Connected' : 'Not connected';

      const stats = document.createElement('p');
      stats.className = 'picpak-text-caption picpak-list-row__stats';
      stats.textContent = statsForDevice(device);

      meta.append(title, chip, stats);
      row.append(meta);
      listCardRows.appendChild(row);
    });

    if (syncedDevices.length > 0) {
      const divider = document.createElement('div');
      divider.className = 'picpak-list-divider';
      listCardRows.appendChild(divider);
    }
  }

  function renderDeviceEditor() {
    if (!deviceEditorRows) return;
    deviceEditorRows.replaceChildren();

    if (syncedDevices.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'picpak-device-editor__empty';
      empty.textContent = 'No PicPaks — add one or restore defaults.';
      deviceEditorRows.appendChild(empty);
      return;
    }

    syncedDevices.forEach((device, index) => {
      const row = document.createElement('div');
      row.className = 'picpak-device-editor__row';
      row.dataset.index = String(index);

      const nameLabel = document.createElement('label');
      nameLabel.textContent = 'Name';
      const nameInput = document.createElement('input');
      nameInput.type = 'text';
      nameInput.value = device.title;
      nameInput.dataset.field = 'title';
      nameLabel.append(nameInput);

      const statusLabel = document.createElement('label');
      statusLabel.textContent = 'Status';
      const statusSelect = document.createElement('select');
      statusSelect.dataset.field = 'connected';
      statusSelect.innerHTML = `
        <option value="true">Connected</option>
        <option value="false">Not connected</option>
      `;
      statusSelect.value = device.connected ? 'true' : 'false';
      statusLabel.append(statusSelect);

      const colorLabel = document.createElement('label');
      colorLabel.textContent = 'Colour';
      const colorSelect = document.createElement('select');
      colorSelect.dataset.field = 'colorway';
      COLORWAYS.forEach((c) => {
        const opt = document.createElement('option');
        opt.value = c;
        opt.textContent = c.charAt(0).toUpperCase() + c.slice(1);
        colorSelect.append(opt);
      });
      colorSelect.value = COLORWAYS.includes(device.colorway)
        ? device.colorway
        : 'red';
      colorLabel.append(colorSelect);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'picpak-device-editor__remove';
      removeBtn.setAttribute('aria-label', 'Remove PicPak');
      removeBtn.textContent = '×';
      removeBtn.dataset.action = 'remove';

      row.append(nameLabel, statusLabel, colorLabel, removeBtn);
      deviceEditorRows.appendChild(row);
    });
  }

  function applyDeviceField(index, field, value) {
    const device = syncedDevices[index];
    if (!device) return;

    if (field === 'title') {
      device.title = value.trim() || 'PicPak';
    } else if (field === 'connected') {
      device.connected = value === 'true';
    } else if (field === 'colorway' && COLORWAYS.includes(value)) {
      device.colorway = value;
    }
  }

  function rebuildFromDevices() {
    const wasOnPair = isOnPairSlide();

    buildCarouselTrack();

    if (wasOnPair && deviceCount() > 0) {
      scrollPos = pairSlideIndex();
    }
    buildListPanel();
    renderDeviceEditor();

    if (deviceCount() > 0) {
      requestAnimationFrame(() => {
        readCarouselMetrics();
        syncCarouselUi(false);
      });
    } else {
      renderPagerDots();
      syncPagerChrome();
    }
  }

  function applyTrackTransform(pos, animate) {
    trackEl.style.transition = animate
      ? 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)'
      : 'none';
    const x = centerOffsetForPosition(pos);
    trackEl.style.transform = `translate3d(${x}px, 0, 0)`;
  }

  function updateActiveSlides() {
    if (slideEls.length === 0) return;
    const nearest = clampSlideIndex(scrollPos);
    slideEls.forEach((slide, i) => {
      const isActive = i === nearest;
      slide.classList.toggle('is-active', isActive);
      const deviceEl = slide.querySelector(
        '.picpak-hero-carousel__device-wrap .picpak-device',
      );
      deviceEl?.classList.toggle('picpak-device--hero-focus', isActive);
    });
  }

  function syncHomeStateFromCarousel() {
    if (view === 'list') {
      pairShortcut?.removeAttribute('disabled');
      pairShortcut?.setAttribute('aria-pressed', 'false');
      return;
    }
    if (isDragging) return;

    const onPair = isOnPairSlide();
    homeState = onPair ? 'pair-new' : 'hero';
    app.dataset.homeState = homeState;
    if (onPair) {
      pairShortcut?.setAttribute('disabled', '');
    } else {
      pairShortcut?.removeAttribute('disabled');
    }
    pairShortcut?.setAttribute('aria-pressed', onPair ? 'true' : 'false');
  }

  function updateScrubPosition(animate) {
    applyTrackTransform(scrollPos, animate);
    updateActiveSlides();
  }

  function renderPagerDots() {
    pagerDots.replaceChildren();

    if (slideEls.length === 0) return;

    const onPair = isOnPairSlide();

    syncedDevices.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'picpak-pager__dot';
      if (!onPair && i === clampDeviceIndex(carouselIndex)) {
        dot.classList.add('picpak-pager__dot--active');
      }
      dot.setAttribute('aria-label', `PicPak ${i + 1}`);
      dot.addEventListener('click', () => goToIndex(i));
      pagerDots.appendChild(dot);
    });

    const pair = document.createElement('button');
    pair.type = 'button';
    pair.className = 'picpak-pager__pair';
    if (onPair) pair.classList.add('picpak-pager__pair--active');
    pair.textContent = '+';
    pair.setAttribute('aria-label', 'Pair new PicPak');
    pair.setAttribute('aria-current', onPair ? 'true' : 'false');
    pair.addEventListener('click', () => goToPairSlide());
    pagerDots.appendChild(pair);
  }

  function syncPagerChrome() {
    if (deviceCount() === 0) {
      pagerPrev.disabled = true;
      pagerNext.disabled = true;
      return;
    }

    const onPair = isOnPairSlide();

    if (onPair) {
      pagerPrev.disabled = false;
      pagerNext.disabled = true;
      pagerPrev.setAttribute('aria-label', 'Back to synced PicPaks');
      pagerNext.setAttribute('aria-label', 'Next');
      return;
    }

    const lastIndex = lastDeviceIndex();
    pagerPrev.disabled = clampDeviceIndex(carouselIndex) === 0;
    pagerNext.disabled = false;
    pagerPrev.setAttribute('aria-label', 'Previous');
    pagerNext.setAttribute(
      'aria-label',
      clampDeviceIndex(carouselIndex) === lastIndex
        ? 'Pair new PicPak'
        : 'Next',
    );
  }

  function syncCarouselUi(animate) {
    if (slideEls.length === 0) return;

    if (!isDragging) {
      carouselIndex = clampSlideIndex(scrollPos);
      scrollPos = carouselIndex;
      readCarouselMetrics();
    } else {
      carouselIndex = clampSlideIndex(Math.round(scrollPos));
    }

    updateScrubPosition(animate);
    renderPagerDots();
    syncPagerChrome();
    syncHomeStateFromCarousel();
    app.dataset.carouselIndex = String(clampDeviceIndex(carouselIndex));
  }

  function goToIndex(index, { animate = true } = {}) {
    scrollPos = clampDeviceIndex(index);
    syncCarouselUi(animate);
  }

  function goToPairSlide({ animate = true } = {}) {
    view = 'hero';
    setActivePanel(panels.hero);
    homeScroll.hidden = false;
    homeTop.classList.remove('picpak-home-top--hidden');
    syncViewToggle();

    scrollPos = deviceCount() === 0 ? 0 : pairSlideIndex();
    syncCarouselUi(animate);
  }

  function snapFromDrag() {
    if (slideEls.length === 0) return;

    const origin = clampSlideIndex(carouselIndex);

    if (scrollPos > lastDeviceIndex() + PAIR_OVERSCROLL) {
      scrollPos = pairSlideIndex();
      syncCarouselUi(true);
      return;
    }

    let target = clampSlideIndex(Math.round(scrollPos));
    if (Math.abs(scrollPos - origin) < SNAP_DEADZONE) {
      target = origin;
    }

    scrollPos = target;
    syncCarouselUi(true);
  }

  function onCarouselPointerMove(e) {
    if (!isDragging || slideEls.length === 0) return;

    const deltaX = e.clientX - dragStartX;
    const deltaY = e.clientY - dragStartY;
    if (dragAxis === null) {
      if (
        Math.abs(deltaX) < DRAG_AXIS_THRESHOLD &&
        Math.abs(deltaY) < DRAG_AXIS_THRESHOLD
      ) {
        return;
      }
      dragAxis = Math.abs(deltaX) >= Math.abs(deltaY) ? 'x' : 'y';
    }

    if (dragAxis === 'y') {
      isDragging = false;
      viewportEl.classList.remove('is-dragging');
      document.removeEventListener('pointermove', onCarouselPointerMove);
      document.removeEventListener('pointerup', onCarouselPointerEnd);
      document.removeEventListener('pointercancel', onCarouselPointerEnd);
      return;
    }

    e.preventDefault();
    const step = stepPx > 0 ? stepPx : 253;
    let next = dragStartPos - deltaX / step;

    const min = 0;
    const max = pairSlideIndex() + PAIR_OVERSCROLL;
    if (next < min) next = min + (next - min) * 0.25;
    else if (next > max) next = max + (next - max) * 0.25;

    scrollPos = next;
    updateScrubPosition(false);
  }

  function onCarouselPointerEnd(e) {
    if (!isDragging) return;
    isDragging = false;
    dragAxis = null;
    viewportEl.classList.remove('is-dragging');
    document.removeEventListener('pointermove', onCarouselPointerMove);
    document.removeEventListener('pointerup', onCarouselPointerEnd);
    document.removeEventListener('pointercancel', onCarouselPointerEnd);
    snapFromDrag();
  }

  function bindCarouselDrag() {
    if (!viewportEl || !trackEl) return;

    const dragTargets = [viewportEl, trackEl];
    if (heroScrub) dragTargets.push(heroScrub);

    dragTargets.forEach((el) => {
      el.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button, a, input, select, textarea')) return;
        if (e.button !== 0 || slideEls.length === 0) return;
        isDragging = true;
        dragAxis = null;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragStartPos = scrollPos;
        viewportEl.classList.add('is-dragging');
        applyTrackTransform(scrollPos, false);
        document.addEventListener('pointermove', onCarouselPointerMove);
        document.addEventListener('pointerup', onCarouselPointerEnd);
        document.addEventListener('pointercancel', onCarouselPointerEnd);
      });
    });
  }

  function refreshTitlesAndMeta() {
    buildListPanel();
    const index = clampSlideIndex(scrollPos);
    buildCarouselTrack();
    scrollPos = index;
    carouselIndex = index;
    syncCarouselUi(false);
  }

  function bindDeviceEditor() {
    if (!deviceEditorRows) return;

    deviceEditorRows.addEventListener('input', (e) => {
      if (e.target.dataset.field !== 'title') return;
      const row = e.target.closest('.picpak-device-editor__row');
      if (!row) return;
      const index = Number(row.dataset.index);
      applyDeviceField(index, 'title', e.target.value);
      refreshTitlesAndMeta();
    });

    deviceEditorRows.addEventListener('change', (e) => {
      const row = e.target.closest('.picpak-device-editor__row');
      if (!row || !e.target.dataset.field) return;
      const index = Number(row.dataset.index);
      const field = e.target.dataset.field;
      applyDeviceField(index, field, e.target.value);
      if (field === 'title') {
        refreshTitlesAndMeta();
      } else {
        rebuildFromDevices();
      }
    });

    deviceEditorRows.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="remove"]');
      if (!btn) return;
      const row = btn.closest('.picpak-device-editor__row');
      if (!row) return;
      const index = Number(row.dataset.index);
      syncedDevices.splice(index, 1);
      rebuildFromDevices();
    });

    deviceEditorAdd?.addEventListener('click', () => {
      syncedDevices.push({
        id: `device-${Date.now()}`,
        title: 'PicPak',
        colorway: 'red',
        connected: false,
      });
      rebuildFromDevices();
      goToIndex(syncedDevices.length - 1, { animate: false });
    });

    deviceEditorRestore?.addEventListener('click', () => {
      syncedDevices = cloneDefaultDevices();
      scrollPos = 0;
      rebuildFromDevices();
      goToIndex(0, { animate: false });
    });
  }

  function carouselPrev() {
    if (isOnPairSlide()) {
      goToIndex(lastDeviceIndex());
      return;
    }
    goToIndex(clampDeviceIndex(carouselIndex) - 1);
  }

  function carouselNext() {
    if (slideEls.length === 0) return;
    if (isOnPairSlide()) return;
    if (clampDeviceIndex(carouselIndex) < lastDeviceIndex()) {
      goToIndex(clampDeviceIndex(carouselIndex) + 1);
    } else {
      goToPairSlide();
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

  function applyHomeState() {
    app.dataset.homeState = homeState;
    app.dataset.view = view;

    homeTop.classList.remove('picpak-home-top--hidden');

    if (view === 'list') {
      setActivePanel(panels.list);
    } else {
      view = 'hero';
      setActivePanel(panels.hero);
      requestAnimationFrame(() => {
        readCarouselMetrics();
        syncCarouselUi(false);
      });
    }

    syncViewToggle();
    syncPagerChrome();
    syncHomeStateFromCarousel();
  }

  function setHomeState(state) {
    if (state === 'list') {
      view = 'list';
      homeState = 'list';
      applyHomeState();
      return;
    }

    if (state === 'pair-new') {
      goToPairSlide();
      return;
    }

    view = 'hero';
    homeState = 'hero';
    applyHomeState();
  }

  function setView(nextView) {
    view = nextView;
    if (view === 'list') {
      homeState = 'list';
    } else {
      homeState = 'hero';
    }
    applyHomeState();
  }

  function syncNavTab(activeTab) {
    navTabs.forEach((t) => {
      const isActive = t === activeTab;
      t.classList.toggle('picpak-nav__tab--active', isActive);
      t.classList.toggle('picpak-nav__tab--inactive', !isActive);

      const marker = t.querySelector('.picpak-nav__dot, .picpak-nav__spacer');
      if (marker) {
        marker.className = isActive ? 'picpak-nav__dot' : 'picpak-nav__spacer';
      }
    });
  }

  viewToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => setView(btn.dataset.view));
  });

  navTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      syncNavTab(tab);
      const isHome = tab.dataset.tab === 'home';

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
    goToPairSlide();
  });

  listPairTile?.addEventListener('click', () => {
    goToPairSlide();
  });

  pagerPrev.addEventListener('click', carouselPrev);
  pagerNext.addEventListener('click', carouselNext);

  window.addEventListener('resize', () => {
    readCarouselMetrics();
    applyTrackTransform(scrollPos, false);
  });

  bindCarouselDrag();
  bindDeviceEditor();
  rebuildFromDevices();

  const params = new URLSearchParams(window.location.search);
  if (params.get('dev') === '0') {
    document.body.classList.remove('picpak-mockup-body--dev');
  }

  applyHomeState();
})();
