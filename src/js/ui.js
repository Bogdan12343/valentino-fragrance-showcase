import { CRAFT_PILLARS, FRAGRANCES, STORAGE_KEY, VOLUMES } from '../data/fragrances.js';

export function resolveImageUrl(path) {
  const base = import.meta.env.BASE_URL || './';
  return `${base}${path.replace(/^\/+/, '')}`;
}

function loadBag() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBag(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export function createUI({
  initialFragranceId = FRAGRANCES[0].id,
  initialVolume = 50,
  onCrossfade,
  onDrawerToggle,
} = {}) {
  let activeFragrance = FRAGRANCES.find((f) => f.id === initialFragranceId) || FRAGRANCES[0];
  let activeVolume = initialVolume;
  let activeNoteStage = 'top';
  let activeFilter = 'All';
  let bag = loadBag();
  let drawerOpen = false;
  let lastFocusedEl = null;

  // Per-card independent volume selection map
  const cardVolumes = new Map(FRAGRANCES.map((f) => [f.id, 50]));

  // DOM Hooks
  const heroTabs = document.getElementById('hero-tabs');
  const heroTabIndicator = document.getElementById('hero-tab-indicator');
  const heroBottleImg = document.getElementById('hero-bottle-img');
  const heroShowcaseBody = document.getElementById('hero-showcase-body');
  const heroConcentration = document.getElementById('hero-concentration');
  const heroWear = document.getElementById('hero-wear');
  const heroTitle = document.getElementById('hero-title');
  const heroDescription = document.getElementById('hero-description');
  const heroNoteTags = document.getElementById('hero-note-tags');
  const heroPrice = document.getElementById('hero-price');
  const heroVolButtons = Array.from(document.querySelectorAll('#hero-volume-pills .vol-pill'));
  const heroAddBtn = document.getElementById('hero-add-btn');

  const craftPillarsEl = document.getElementById('craft-pillars');
  const bentoActiveName = document.getElementById('bento-active-name');
  const noteTabs = Array.from(document.querySelectorAll('#note-tabs .note-tab'));
  const olfactoryPanel = document.getElementById('olfactory-panel');
  const olfactoryOrigin = document.getElementById('olfactory-origin');
  const olfactoryName = document.getElementById('olfactory-name');
  const olfactoryDesc = document.getElementById('olfactory-desc');
  const olfactoryImg = document.getElementById('olfactory-img');

  const metricIntensityVal = document.getElementById('metric-intensity-val');
  const metricLongevityVal = document.getElementById('metric-longevity-val');
  const metricSillageVal = document.getElementById('metric-sillage-val');
  const metricIntensityBar = document.getElementById('metric-intensity-bar');
  const metricLongevityBar = document.getElementById('metric-longevity-bar');
  const metricSillageBar = document.getElementById('metric-sillage-bar');
  const profileWearPill = document.getElementById('profile-wear-pill');
  const profileFamilyPill = document.getElementById('profile-family-pill');

  const filterPills = Array.from(document.querySelectorAll('#filter-pills .filter-pill'));
  const collectionGrid = document.getElementById('collection-grid');
  const footerEditions = document.getElementById('footer-editions');

  const bagOpenBtn = document.getElementById('bag-open-btn');
  const bagCloseBtn = document.getElementById('bag-close-btn');
  const bagDrawer = document.getElementById('bag-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const bagItemsContainer = document.getElementById('bag-items-container');
  const bagDrawerFooter = document.getElementById('bag-drawer-footer');
  const bagSubtotalEl = document.getElementById('bag-subtotal');
  const bagCountEls = Array.from(document.querySelectorAll('.js-bag-count'));
  const reserveBtn = document.getElementById('reserve-btn');
  const bagConfirmation = document.getElementById('bag-confirmation');
  const bagConfirmationCopy = document.getElementById('bag-confirmation-copy');
  const bagConfirmationRef = document.getElementById('bag-confirmation-ref');
  const bagContinueBtn = document.getElementById('bag-continue-btn');

  // Render static craft pillar strip & footer editions
  function renderStaticLists() {
    if (craftPillarsEl) {
      craftPillarsEl.innerHTML = CRAFT_PILLARS.map((label) => `<span class="pillar-item">${label}</span>`).join('');
    }
    if (footerEditions) {
      footerEditions.innerHTML = FRAGRANCES.map(
        (f) => `<li><button type="button" data-footer-fragrance="${f.id}">${f.tabLabel}</button></li>`,
      ).join('');
      footerEditions.querySelectorAll('[data-footer-fragrance]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const found = FRAGRANCES.find((f) => f.id === btn.dataset.footerFragrance);
          if (found) {
            selectFragrance(found);
            document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
          }
        });
      });
    }
  }

  // Hero Tabs + Sliding Active Indicator
  function renderHeroTabs() {
    if (!heroTabs) return;
    const buttons = FRAGRANCES.map(
      (f) => `
      <button
        type="button"
        class="pill-tab ${f.id === activeFragrance.id ? 'is-active' : ''}"
        data-hero-tab="${f.id}"
        role="tab"
        aria-selected="${f.id === activeFragrance.id}"
      >${f.tabLabel}</button>`,
    ).join('');
    heroTabs.querySelectorAll('.pill-tab').forEach((n) => n.remove());
    heroTabs.insertAdjacentHTML('beforeend', buttons);

    heroTabs.querySelectorAll('.pill-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = FRAGRANCES.find((f) => f.id === btn.dataset.heroTab);
        if (found && found.id !== activeFragrance.id) selectFragrance(found);
      });
    });
    updateHeroTabIndicator();
  }

  function updateHeroTabIndicator() {
    if (!heroTabs || !heroTabIndicator) return;
    const active = heroTabs.querySelector('.pill-tab.is-active');
    if (!active) return;
    const wrapRect = heroTabs.getBoundingClientRect();
    const btnRect = active.getBoundingClientRect();
    heroTabIndicator.style.width = `${btnRect.width}px`;
    heroTabIndicator.style.transform = `translateX(${btnRect.left - wrapRect.left + heroTabs.scrollLeft}px)`;
  }

  function renderHeroWindow(animate = false) {
    const f = activeFragrance;
    const apply = () => {
      if (heroBottleImg) {
        heroBottleImg.src = resolveImageUrl(f.image);
        heroBottleImg.alt = `${f.name} bottle`;
      }
      if (heroConcentration) heroConcentration.textContent = f.concentration;
      if (heroWear) heroWear.textContent = f.wear;
      if (heroTitle) heroTitle.textContent = f.name;
      if (heroDescription) heroDescription.textContent = f.description;
      if (heroPrice) heroPrice.textContent = `€${f.prices[activeVolume]}`;
      if (heroNoteTags) {
        heroNoteTags.innerHTML = `
          <span class="note-chip"><span>Top</span>${f.pyramid.top.summary}</span>
          <span class="note-chip"><span>Heart</span>${f.pyramid.heart.summary}</span>
          <span class="note-chip"><span>Base</span>${f.pyramid.base.summary}</span>
        `;
      }
    };

    if (animate && onCrossfade) {
      onCrossfade([heroBottleImg, heroShowcaseBody], apply);
    } else {
      apply();
    }

    heroTabs?.querySelectorAll('.pill-tab').forEach((btn) => {
      const isMatch = btn.dataset.heroTab === f.id;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
    updateHeroTabIndicator();
  }

  function renderOlfactoryExplorer(animate = false) {
    const stageData = activeFragrance.pyramid[activeNoteStage] || activeFragrance.pyramid.top;
    if (bentoActiveName) bentoActiveName.textContent = activeFragrance.name;

    const apply = () => {
      if (olfactoryOrigin) olfactoryOrigin.textContent = stageData.origin;
      if (olfactoryName) olfactoryName.textContent = stageData.name;
      if (olfactoryDesc) olfactoryDesc.textContent = stageData.description;
      if (olfactoryImg) {
        olfactoryImg.src = resolveImageUrl(stageData.image);
        olfactoryImg.alt = `${stageData.name} ingredient still life`;
      }
    };

    if (animate && onCrossfade && olfactoryPanel) {
      onCrossfade([olfactoryPanel], apply);
    } else {
      apply();
    }

    noteTabs.forEach((btn) => {
      const active = btn.dataset.stage === activeNoteStage;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function renderPerformanceProfile() {
    const { intensity, longevity, sillage } = activeFragrance.metrics;
    if (metricIntensityVal) metricIntensityVal.textContent = `${intensity}%`;
    if (metricLongevityVal) metricLongevityVal.textContent = `${longevity}%`;
    if (metricSillageVal) metricSillageVal.textContent = `${sillage}%`;
    if (profileWearPill) profileWearPill.textContent = activeFragrance.wear;
    if (profileFamilyPill) profileFamilyPill.textContent = activeFragrance.family;
    requestAnimationFrame(() => {
      if (metricIntensityBar) metricIntensityBar.style.width = `${intensity}%`;
      if (metricLongevityBar) metricLongevityBar.style.width = `${longevity}%`;
      if (metricSillageBar) metricSillageBar.style.width = `${sillage}%`;
    });
  }

  function renderCollectionGrid(filter = activeFilter) {
    activeFilter = filter;
    if (!collectionGrid) return;
    const list = filter === 'All' ? FRAGRANCES : FRAGRANCES.filter((f) => f.tags.includes(filter));

    collectionGrid.innerHTML = list
      .map((f) => {
        const vol = cardVolumes.get(f.id) || 50;
        const selected = f.id === activeFragrance.id;
        return `
        <article class="product-card ${selected ? 'is-selected' : ''}" data-card-id="${f.id}">
          <button type="button" class="product-card__media js-select-card" aria-label="Select ${f.name}">
            <span class="product-card__active-dot" aria-hidden="true"></span>
            <img src="${resolveImageUrl(f.image)}" alt="${f.name} bottle" width="1000" height="1250" loading="lazy">
          </button>
          <div class="product-card__info">
            <button type="button" class="product-card__title js-select-card">${f.name}</button>
            <span class="product-card__conc">${f.concentration}</span>
            <div class="product-card__row">
              <div class="card-vol-pills" role="radiogroup" aria-label="Volume for ${f.name}">
                ${VOLUMES.map(
                  (v) => `<button type="button" class="card-vol-btn ${v === vol ? 'is-active' : ''}" data-card-vol="${v}" role="radio" aria-checked="${v === vol}">${v} ml</button>`,
                ).join('')}
              </div>
              <span class="product-card__price">€${f.prices[vol]}</span>
            </div>
          </div>
          <button type="button" class="btn btn--primary btn--sm btn--full js-card-add">Add to Bag</button>
        </article>`;
      })
      .join('');

    collectionGrid.querySelectorAll('.product-card').forEach((card) => {
      const id = card.dataset.cardId;
      const fragrance = FRAGRANCES.find((f) => f.id === id);
      if (!fragrance) return;

      card.querySelectorAll('.js-select-card').forEach((el) => {
        el.addEventListener('click', () => {
          selectFragrance(fragrance);
          document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
        });
      });

      card.querySelectorAll('[data-card-vol]').forEach((vBtn) => {
        vBtn.addEventListener('click', () => {
          const nextVol = Number(vBtn.dataset.cardVol);
          cardVolumes.set(id, nextVol);
          card.querySelectorAll('[data-card-vol]').forEach((b) => {
            const active = b === vBtn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-checked', String(active));
          });
          const priceEl = card.querySelector('.product-card__price');
          if (priceEl) priceEl.textContent = `€${fragrance.prices[nextVol]}`;
        });
      });

      card.querySelector('.js-card-add')?.addEventListener('click', () => {
        addToBag(fragrance, cardVolumes.get(id) || 50);
      });
    });
  }

  function selectFragrance(fragrance) {
    activeFragrance = fragrance;
    renderHeroWindow(true);
    renderOlfactoryExplorer(true);
    renderPerformanceProfile();
    collectionGrid?.querySelectorAll('.product-card').forEach((card) => {
      card.classList.toggle('is-selected', card.dataset.cardId === fragrance.id);
    });
  }

  // --- Bag Drawer & localStorage Persistence ---
  function getTotalCount() {
    return bag.reduce((sum, item) => sum + item.qty, 0);
  }

  function getSubtotal() {
    return bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function updateBagCounters(pulse = false) {
    const count = getTotalCount();
    bagCountEls.forEach((el) => {
      el.textContent = String(count);
    });
    if (pulse && bagOpenBtn) {
      bagOpenBtn.classList.remove('is-pulsing');
      void bagOpenBtn.offsetWidth;
      bagOpenBtn.classList.add('is-pulsing');
    }
  }

  function renderBag() {
    updateBagCounters(false);
    if (!bagItemsContainer || !bagSubtotalEl) return;
    bagSubtotalEl.textContent = `€${getSubtotal()}`;

    if (bag.length === 0) {
      bagItemsContainer.innerHTML = `
        <div class="bag-empty">
          <h3 class="bag-empty__title">Your bag is empty</h3>
          <p class="bag-empty__copy">Select any fragrance and volume to build a local demo reservation.</p>
        </div>`;
      if (reserveBtn) reserveBtn.disabled = true;
      return;
    }

    if (reserveBtn) reserveBtn.disabled = false;
    bagItemsContainer.innerHTML = bag
      .map(
        (item) => `
        <div class="bag-item" data-id="${item.id}" data-volume="${item.volume}">
          <div class="bag-item__thumb">
            <img src="${resolveImageUrl(item.image)}" alt="${item.name}" width="1000" height="1250">
          </div>
          <div>
            <h3 class="bag-item__name">${item.name}</h3>
            <p class="bag-item__meta">${item.volume} ml · ${item.concentration}</p>
            <div class="bag-item__controls">
              <div class="qty-box">
                <button type="button" class="qty-btn js-qty-dec" aria-label="Decrease quantity">−</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="qty-btn js-qty-inc" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="bag-remove-btn js-item-remove">Remove</button>
            </div>
          </div>
          <span class="bag-item__price">€${item.price * item.qty}</span>
        </div>`,
      )
      .join('');

    bagItemsContainer.querySelectorAll('.bag-item').forEach((row) => {
      const id = row.dataset.id;
      const vol = Number(row.dataset.volume);
      row.querySelector('.js-qty-inc')?.addEventListener('click', () => changeQty(id, vol, 1));
      row.querySelector('.js-qty-dec')?.addEventListener('click', () => changeQty(id, vol, -1));
      row.querySelector('.js-item-remove')?.addEventListener('click', () => removeItem(id, vol));
    });
  }

  function addToBag(fragrance, volume) {
    const price = fragrance.prices[volume] ?? fragrance.prices[50];
    const existing = bag.find((i) => i.id === fragrance.id && i.volume === volume);
    if (existing) existing.qty += 1;
    else {
      bag.push({
        id: fragrance.id,
        name: fragrance.name,
        volume,
        price,
        qty: 1,
        image: fragrance.image,
        concentration: fragrance.concentration,
      });
    }
    saveBag(bag);
    renderBag();
    updateBagCounters(true);
    if (bagConfirmation) bagConfirmation.hidden = true;
    if (bagItemsContainer) bagItemsContainer.hidden = false;
    if (bagDrawerFooter) bagDrawerFooter.hidden = false;
  }

  function changeQty(id, volume, delta) {
    const item = bag.find((i) => i.id === id && i.volume === volume);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) bag = bag.filter((i) => !(i.id === id && i.volume === volume));
    saveBag(bag);
    renderBag();
  }

  function removeItem(id, volume) {
    bag = bag.filter((i) => !(i.id === id && i.volume === volume));
    saveBag(bag);
    renderBag();
  }

  function openDrawer() {
    if (!bagDrawer || !drawerBackdrop || drawerOpen) return;
    drawerOpen = true;
    lastFocusedEl = document.activeElement;
    if (bagConfirmation) bagConfirmation.hidden = true;
    if (bagItemsContainer) bagItemsContainer.hidden = false;
    if (bagDrawerFooter) bagDrawerFooter.hidden = false;
    renderBag();
    drawerBackdrop.hidden = false;
    bagDrawer.hidden = false;
    bagOpenBtn?.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      drawerBackdrop.classList.add('is-open');
      bagDrawer.classList.add('is-open');
      bagCloseBtn?.focus();
    });
    onDrawerToggle?.(true);
  }

  function closeDrawer() {
    if (!bagDrawer || !drawerBackdrop || !drawerOpen) return;
    drawerOpen = false;
    drawerBackdrop.classList.remove('is-open');
    bagDrawer.classList.remove('is-open');
    bagOpenBtn?.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      if (!drawerOpen) {
        drawerBackdrop.hidden = true;
        bagDrawer.hidden = true;
      }
    }, 340);
    onDrawerToggle?.(false);
    lastFocusedEl?.focus?.();
  }

  function handleReserve() {
    if (bag.length === 0) return;
    const count = getTotalCount();
    const subtotal = getSubtotal();
    const code = Math.floor(1000 + Math.random() * 9000);
    if (bagConfirmationCopy) {
      bagConfirmationCopy.textContent = `Your demo selection of ${count} ${count === 1 ? 'flacon' : 'flacons'} (€${subtotal}) has been recorded locally for portfolio demonstration only. No payment was collected.`;
    }
    if (bagConfirmationRef) bagConfirmationRef.textContent = `REF · VHP-${code}`;
    if (bagItemsContainer) bagItemsContainer.hidden = true;
    if (bagDrawerFooter) bagDrawerFooter.hidden = true;
    if (bagConfirmation) bagConfirmation.hidden = false;
  }

  // Event Wiring
  heroVolButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeVolume = Number(btn.dataset.volume);
      heroVolButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-checked', String(active));
      });
      if (heroPrice) heroPrice.textContent = `€${activeFragrance.prices[activeVolume]}`;
    });
  });

  heroAddBtn?.addEventListener('click', () => addToBag(activeFragrance, activeVolume));

  noteTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const stage = btn.dataset.stage;
      if (stage === activeNoteStage) return;
      activeNoteStage = stage;
      renderOlfactoryExplorer(true);
    });
  });

  filterPills.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterPills.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderCollectionGrid(filter);
    });
  });

  bagOpenBtn?.addEventListener('click', openDrawer);
  bagCloseBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  reserveBtn?.addEventListener('click', handleReserve);
  bagContinueBtn?.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawerOpen) closeDrawer();
  });
  window.addEventListener('resize', updateHeroTabIndicator);

  // Initial render
  renderStaticLists();
  renderHeroTabs();
  renderHeroWindow(false);
  renderOlfactoryExplorer(false);
  renderPerformanceProfile();
  renderCollectionGrid('All');
  renderBag();

  if (document.fonts?.ready) {
    document.fonts.ready.then(updateHeroTabIndicator);
  }

  return {
    getState: () => ({
      activeFragranceId: activeFragrance.id,
      activeVolume,
      activeNoteStage,
      bagCount: getTotalCount(),
    }),
  };
}
