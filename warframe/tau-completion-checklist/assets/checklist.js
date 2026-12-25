/* Tau Completion Checklist — interactive checklist logic
   Requires assets/checklist-data.js (window.TAU_DATA). */
(() => {
  'use strict';

  const DATA = window.TAU_DATA;
  if (!DATA || !Array.isArray(DATA.sets)) return;

  const STORAGE_KEY = 'tau-completion-checklist-v1';
  const DROP_TABLES_URL = 'https://www.warframe.com/droptables';
  const KIND_LABELS = { mod: 'Mod', augment: 'Augment', arcane: 'Arcane' };
  const STATUS_LABELS = { all: 'All', missing: 'Missing', acquired: 'Acquired' };
  const TYPE_LABELS = { mod: 'Mods', augment: 'Augments', arcane: 'Arcanes' };

  const sets = DATA.sets;
  const allItems = [];
  const itemById = Object.create(null);
  const setById = Object.create(null);
  const setEls = Object.create(null);
  const cardEls = Object.create(null);

  const escMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => escMap[ch]);
  const stripHTML = (value) => String(value == null ? '' : value).replace(/<[^>]*>/g, ' ');
  const normalize = (value) => String(value == null ? '' : value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const getMaxRank = (item) => {
    const match = String(item.rank || '').match(/(\d+)/);
    return match ? Math.max(0, parseInt(match[1], 10)) : 0;
  };

  sets.forEach((set) => {
    setById[set.id] = set;
    set.items.forEach((item) => {
      item.setId = set.id;
      item.accent = set.accent;
      item.maxRank = getMaxRank(item);
      item.effectText = stripHTML(item.effect);
      item.searchText = normalize([
        item.name, item.type, item.rank, KIND_LABELS[item.kind] || item.kind,
        item.effectText, item.source, item.rate, item.rateDetail, item.note, item.wiki
      ].join(' '));
      allItems.push(item);
      itemById[item.id] = item;
    });
  });

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const els = {
    sets: $('#sets'),
    emptyState: $('#emptyState'),
    emptyTitle: $('#emptyTitle'),
    emptyText: $('#emptyText'),
    emptyReset: $('#emptyReset'),
    resultSummary: $('#resultSummary'),
    topbarProgress: $('#topbarProgress'),
    topCount: $('#topCount'),
    topTotal: $('#topTotal'),
    topFill: $('#topFill'),
    expandAll: $('#expandAll'),
    collapseAll: $('#collapseAll'),
    resetBtn: $('#resetBtn'),
    searchInput: $('#searchInput'),
    clearSearch: $('#clearSearch'),
    completeBanner: $('#completeBanner'),
    rankToggle: $('#rankToggle'),
    saveState: $('#saveState'),
    saveStateText: $('#saveStateText'),
    lightbox: $('#lightbox'),
    lightboxPanel: $('#lightboxPanel'),
    lightboxImg: $('#lightboxImg'),
    lightboxKicker: $('#lightboxKicker'),
    lightboxTitle: $('#lightboxTitle'),
    lightboxEffect: $('#lightboxEffect'),
    lightboxSource: $('#lightboxSource'),
    lightboxWiki: $('#lightboxWiki'),
    lightboxClose: $('#lightboxClose'),
    resetDialog: $('#resetDialog'),
    cancelReset: $('#cancelReset'),
    confirmReset: $('#confirmReset'),
    toast: $('#toast')
  };

  const filterButtons = $$('.filter');

  /* ---------- State & storage ---------- */

  let storageOK = true;
  // `open` lasts only for this visit: every set starts collapsed on page load.
  let state = { acquired: {}, ranks: {}, open: {}, showRanks: false };

  function loadState() {
    let rawText;
    try {
      rawText = window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      storageOK = false;
      return;
    }
    if (!rawText) return;

    let raw;
    try { raw = JSON.parse(rawText); } catch (error) { return; }
    if (!raw || typeof raw !== 'object') return;

    const savedAcquired = raw.acquired && typeof raw.acquired === 'object' ? raw.acquired : {};
    const savedRanks = raw.ranks && typeof raw.ranks === 'object' ? raw.ranks : {};

    allItems.forEach((item) => {
      if (savedAcquired[item.id] === true) state.acquired[item.id] = true;
      if (item.maxRank > 0) {
        const parsed = Number(savedRanks[item.id]);
        if (Number.isFinite(parsed)) {
          const rank = Math.min(item.maxRank, Math.max(0, Math.floor(parsed)));
          if (rank > 0) {
            state.ranks[item.id] = rank;
            state.acquired[item.id] = true;
          }
        }
      }
    });

    state.showRanks = raw.showRanks === true;
  }

  function saveState() {
    if (!storageOK) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        v: 1,
        acquired: state.acquired,
        ranks: state.ranks,
        showRanks: state.showRanks
      }));
    } catch (error) {
      storageOK = false;
      updateSaveIndicator();
    }
  }

  function updateSaveIndicator() {
    els.saveState.classList.toggle('is-offline', !storageOK);
    els.saveStateText.textContent = storageOK
      ? 'Progress saves locally'
      : 'Session only — local saving unavailable';
  }

  /* ---------- Rendering ---------- */

  function wikiUrl(item) {
    return 'https://wiki.warframe.com/w/' + encodeURIComponent(String(item.wiki).replace(/ /g, '_'));
  }

  function kindLabel(kind) {
    return KIND_LABELS[kind] || 'Item';
  }

  function rankControlHTML(item, rank) {
    const pips = Array.from({ length: item.maxRank }, (_, index) =>
      `<span class="rank-pip${index < rank ? ' is-filled' : ''}" data-pip="${index + 1}"></span>`
    ).join('');

    return `<div class="rank-control" role="group" aria-label="Rank for ${esc(item.name)}">
      <span class="rank-caption">Rank</span>
      <div class="rank-stepper">
        <button class="rank-btn" type="button" data-action="rank-step" data-delta="-1" aria-label="Decrease rank for ${esc(item.name)}"${rank <= 0 ? ' disabled' : ''}>&minus;</button>
        <span class="rank-value" aria-live="polite"><strong data-rank-number>${rank}</strong> / ${item.maxRank}</span>
        <button class="rank-btn" type="button" data-action="rank-step" data-delta="1" aria-label="Increase rank for ${esc(item.name)}"${rank >= item.maxRank ? ' disabled' : ''}>+</button>
      </div>
      <span class="rank-pips" aria-hidden="true">${pips}</span>
    </div>`;
  }

  function cardHTML(item) {
    const acquired = Boolean(state.acquired[item.id]);
    const rank = state.ranks[item.id] || 0;
    const links = [
      `<a href="${wikiUrl(item)}" target="_blank" rel="noopener">Wiki <svg class="ic" aria-hidden="true"><use href="#i-arrow"></use></svg></a>`,
      item.dropTable
        ? `<a href="${DROP_TABLES_URL}" target="_blank" rel="noopener">Drops <svg class="ic" aria-hidden="true"><use href="#i-arrow"></use></svg></a>`
        : ''
    ].join('');

    return `<article class="item-card${acquired ? ' is-acquired' : ''}" data-id="${item.id}" data-kind="${item.kind}" data-set="${item.setId}" style="--accent:${item.accent}">
      <button class="art-btn" type="button" data-lightbox="${item.id}" aria-label="Enlarge image of ${esc(item.name)}">
        <span class="art-kind">${kindLabel(item.kind)}</span>
        <img src="${esc(item.image)}" alt="${esc(item.name)}" loading="lazy" decoding="async" />
        <span class="art-zoom" aria-hidden="true"><svg class="ic"><use href="#i-zoom"></use></svg></span>
        <span class="acquired-ribbon" aria-hidden="true"><svg class="ic"><use href="#i-check"></use></svg>Acquired</span>
      </button>
      <div class="card-content">
        <div class="tag-row">
          <span class="type-tag">${esc(item.type)}</span>
          <span class="max-tag">${esc(item.rank)}</span>
        </div>
        <h3 class="item-name">${esc(item.name)}</h3>
        <p class="effect">${item.effect}</p>
        <button class="acquire-btn" type="button" data-action="toggle" aria-pressed="${acquired}" aria-label="${acquired ? `Mark ${esc(item.name)} as not acquired` : `Mark ${esc(item.name)} as acquired`}" title="${acquired ? 'Click to mark as not acquired' : 'Click to mark as acquired'}">
          <span class="check-box" aria-hidden="true"><svg class="ic"><use href="#i-check"></use></svg></span>
          <span class="acquire-label">${acquired ? 'Acquired' : 'Mark as acquired'}</span>
        </button>
        <div class="card-details">
          <div class="detail-label"><svg class="ic" aria-hidden="true"><use href="#i-pin"></use></svg>Acquisition</div>
          <div class="source-line">${esc(item.source)}</div>
          <div class="rate-row">
            <span class="rate-chip">${esc(item.rate)}</span>
            <span class="rate-detail">${esc(item.rateDetail)}</span>
          </div>
          <p class="note"><span class="note-mark" aria-hidden="true">i</span><span>${esc(item.note)}</span></p>
        </div>
        <div class="card-footer">
          ${item.maxRank > 0 ? rankControlHTML(item, rank) : '<span class="no-rank">Rank-0 drop · no ranking needed</span>'}
          <div class="card-links">${links}</div>
        </div>
      </div>
    </article>`;
  }

  function renderSets() {
    els.sets.innerHTML = sets.map((set) => {
      const open = state.open[set.id] === true;
      return `<details class="set" data-set="${set.id}" style="--accent:${set.accent}"${open ? ' open' : ''}>
        <summary class="set-summary">
          <span class="set-index" aria-hidden="true">${esc(set.index)}</span>
          <span class="set-heading">
            <span class="set-kicker">${esc(set.kicker)}</span>
            <span class="set-title">${esc(set.title)}</span>
          </span>
          <span class="set-progress">
            <span class="set-count"><strong data-set-count="${set.id}">0</strong> / ${set.items.length} ${esc(set.noun)}</span>
            <span class="set-bar" aria-hidden="true"><i data-set-bar="${set.id}"></i></span>
          </span>
          <span class="set-chevron" aria-hidden="true"><svg class="ic"><use href="#i-chevron"></use></svg></span>
        </summary>
        <div class="set-body">
          <p class="set-intro">${esc(set.intro)}</p>
          <div class="card-grid">${set.items.map(cardHTML).join('')}</div>
        </div>
      </details>`;
    }).join('');

    sets.forEach((set) => {
      setEls[set.id] = els.sets.querySelector(`details.set[data-set="${set.id}"]`);
    });
    allItems.forEach((item) => {
      cardEls[item.id] = els.sets.querySelector(`.item-card[data-id="${item.id}"]`);
    });
  }

  function updateCard(id) {
    const item = itemById[id];
    const card = cardEls[id];
    if (!item || !card) return;

    const acquired = Boolean(state.acquired[id]);
    const rank = state.ranks[id] || 0;
    card.classList.toggle('is-acquired', acquired);

    const toggleBtn = $('.acquire-btn', card);
    toggleBtn.setAttribute('aria-pressed', String(acquired));
    toggleBtn.setAttribute('aria-label', acquired
      ? `Mark ${item.name} as not acquired`
      : `Mark ${item.name} as acquired`);
    toggleBtn.title = acquired ? 'Click to mark as not acquired' : 'Click to mark as acquired';
    $('.acquire-label', toggleBtn).textContent = acquired ? 'Acquired' : 'Mark as acquired';

    if (item.maxRank > 0) {
      $('[data-rank-number]', card).textContent = String(rank);
      $$('.rank-pip', card).forEach((pip) => {
        pip.classList.toggle('is-filled', Number(pip.dataset.pip) <= rank);
      });
      $('[data-delta="-1"]', card).disabled = rank <= 0;
      $('[data-delta="1"]', card).disabled = rank >= item.maxRank;
    }
  }

  /* ---------- Progress ---------- */

  function countAcquired() {
    let count = 0;
    allItems.forEach((item) => { if (state.acquired[item.id]) count += 1; });
    return count;
  }

  function updateProgress() {
    const total = allItems.length;
    const done = countAcquired();
    const percent = total ? (done / total) * 100 : 0;

    els.topCount.textContent = String(done);
    els.topTotal.textContent = String(total);
    els.topFill.style.width = percent.toFixed(2) + '%';
    els.topbarProgress.setAttribute('aria-valuenow', String(done));
    els.topbarProgress.setAttribute('aria-valuemax', String(total));
    els.topbarProgress.classList.toggle('is-complete', done === total);

    updateFilterCounts();

    sets.forEach((set) => {
      const setTotal = set.items.length;
      let setDone = 0;
      set.items.forEach((item) => { if (state.acquired[item.id]) setDone += 1; });

      const countEl = els.sets.querySelector(`[data-set-count="${set.id}"]`);
      const barEl = els.sets.querySelector(`[data-set-bar="${set.id}"]`);
      if (countEl) countEl.textContent = String(setDone);
      if (barEl) barEl.style.width = (setTotal ? (setDone / setTotal) * 100 : 0).toFixed(2) + '%';
      setEls[set.id].classList.toggle('is-complete', setTotal > 0 && setDone === setTotal);
    });

    els.completeBanner.hidden = done !== total;
  }

  /* ---------- Search & filters ---------- */

  // One status is always on; a type is optional ('' means every type).
  let statusFilter = 'all';
  let typeFilter = '';
  let query = '';

  const isFiltering = () => statusFilter !== 'all' || typeFilter !== '' || query.trim() !== '';

  function matchesStatus(item, status) {
    return status === 'all' || Boolean(state.acquired[item.id]) === (status === 'acquired');
  }

  function matchesType(item, type) {
    return type === '' || item.kind === type;
  }

  // Each count is what that button would show alongside the other group's active filter.
  function updateFilterCounts() {
    filterButtons.forEach((button) => {
      const { status, type } = button.dataset;
      const count = allItems.filter((item) =>
        matchesStatus(item, status || statusFilter) && matchesType(item, type || typeFilter)).length;
      $('.fcount', button).textContent = String(count);
    });
  }

  function matchesFilter(item) {
    if (!matchesStatus(item, statusFilter) || !matchesType(item, typeFilter)) return false;
    const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
    return terms.every((term) => item.searchText.includes(term));
  }

  function summaryHTML(shown) {
    let html = isFiltering()
      ? `Showing <strong>${shown}</strong> of ${allItems.length} items`
      : `Showing <strong>all ${allItems.length}</strong> items`;
    const bits = [];
    if (statusFilter !== 'all') bits.push(esc(STATUS_LABELS[statusFilter]));
    if (typeFilter) bits.push(esc(TYPE_LABELS[typeFilter]));
    const trimmed = query.trim();
    if (trimmed) bits.push(`&ldquo;${esc(trimmed)}&rdquo;`);
    if (bits.length) html += ` &middot; ${bits.join(' &middot; ')}`;
    return html + '.';
  }

  function updateEmptyCopy(shown) {
    if (shown > 0) return;
    const trimmed = query.trim();
    let title = 'Nothing matches those filters';
    let text = 'Try a different search term or clear the filters to see all 46 items.';

    if (trimmed) {
      title = 'No match for that search';
      text = `No items match \u201c${trimmed}\u201d with the current filters. Try a mod name, enemy, set, or effect.`;
    } else if (statusFilter === 'acquired') {
      title = typeFilter ? `No ${TYPE_LABELS[typeFilter]} acquired yet` : 'Nothing acquired yet';
      text = 'Mark an item as acquired and it will show up here.';
    } else if (statusFilter === 'missing') {
      title = typeFilter ? `No ${TYPE_LABELS[typeFilter]} missing — all acquired!` : 'Nothing missing — collection complete!';
      text = 'Every item in the current view is marked as acquired. Switch to All to review your collection.';
    }
    els.emptyTitle.textContent = title;
    els.emptyText.textContent = text;
  }

  function applyFilters() {
    const filtering = isFiltering();
    let shown = 0;

    sets.forEach((set) => {
      let setShown = 0;
      set.items.forEach((item) => {
        const match = matchesFilter(item);
        cardEls[item.id].hidden = !match;
        if (match) {
          shown += 1;
          setShown += 1;
        }
      });
      const details = setEls[set.id];
      details.hidden = setShown === 0;
      if (filtering) {
        if (setShown > 0) details.open = true;
      } else {
        details.open = state.open[set.id] === true;
      }
    });

    els.emptyState.hidden = shown > 0;
    els.resultSummary.innerHTML = summaryHTML(shown);
    updateEmptyCopy(shown);
  }

  function setFilters(nextStatus, nextType) {
    statusFilter = nextStatus;
    typeFilter = nextType;
    filterButtons.forEach((button) => {
      const { status, type } = button.dataset;
      const active = status ? status === statusFilter : type === typeFilter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    updateFilterCounts();
    applyFilters();
  }

  function clearQuery() {
    els.searchInput.value = '';
    query = '';
    els.clearSearch.hidden = true;
  }

  function resetFilters() {
    clearQuery();
    setFilters('all', '');
  }

  /* ---------- Acquired & rank actions ---------- */

  let toastTimer = 0;

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => els.toast.classList.remove('is-visible'), 3200);
  }

  function maybeCelebrate(previousDone) {
    if (countAcquired() === allItems.length && previousDone < allItems.length) {
      showToast('All 46 items acquired — Tau collection complete!');
    }
  }

  function toggleAcquired(id) {
    const item = itemById[id];
    if (!item) return;
    const previousDone = countAcquired();
    const next = !state.acquired[id];

    if (next) {
      state.acquired[id] = true;
    } else {
      delete state.acquired[id];
      delete state.ranks[id];
    }

    updateCard(id);
    updateProgress();
    saveState();
    applyFilters();
    maybeCelebrate(previousDone);
  }

  function changeRank(id, delta) {
    const item = itemById[id];
    if (!item || item.maxRank <= 0 || !Number.isFinite(delta)) return;

    const current = state.ranks[id] || 0;
    const next = Math.max(0, Math.min(item.maxRank, current + Math.trunc(delta)));
    if (next === current) return;

    const previousDone = countAcquired();
    state.ranks[id] = next;
    if (next > 0) state.acquired[id] = true;

    updateCard(id);
    updateProgress();
    saveState();
    applyFilters();
    maybeCelebrate(previousDone);
  }

  function updateRankVisibility() {
    els.sets.classList.toggle('show-ranks', state.showRanks);
    els.rankToggle.setAttribute('aria-pressed', String(state.showRanks));
  }

  function resetProgress() {
    allItems.forEach((item) => {
      delete state.acquired[item.id];
      delete state.ranks[item.id];
      updateCard(item.id);
    });
    updateProgress();
    applyFilters();
    saveState();
    showToast('Progress reset — all 46 items are unacquired.');
  }

  /* ---------- Lightbox ---------- */

  let lastFocused = null;
  let lightboxOpen = false;

  function openLightbox(id, trigger) {
    const item = itemById[id];
    if (!item) return;
    const set = setById[item.setId];

    lastFocused = trigger instanceof HTMLElement
      ? trigger
      : (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    els.lightboxPanel.style.setProperty('--accent', set.accent);
    els.lightboxImg.style.display = '';
    els.lightboxImg.src = item.image;
    els.lightboxImg.alt = item.name;
    els.lightboxKicker.textContent = `${kindLabel(item.kind)} · ${item.type} · ${item.rank}`;
    els.lightboxTitle.textContent = item.name;
    els.lightboxEffect.innerHTML = item.effect;
    els.lightboxSource.innerHTML = `<strong>Source:</strong> ${esc(item.source)}<br><strong>Rate:</strong> ${esc(item.rate)} — ${esc(item.rateDetail)}<br><strong>Note:</strong> ${esc(item.note)}`;
    els.lightboxWiki.href = wikiUrl(item);
    els.lightbox.hidden = false;
    lightboxOpen = true;
    document.body.classList.add('lightbox-open');
    window.requestAnimationFrame(() => els.lightboxClose.focus());
  }

  function closeLightbox() {
    if (!lightboxOpen) return;
    lightboxOpen = false;
    els.lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  /* ---------- Events ---------- */

  els.sets.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;

    const artBtn = event.target.closest('.art-btn');
    if (artBtn) {
      openLightbox(artBtn.dataset.lightbox, artBtn);
      return;
    }

    const toggleBtn = event.target.closest('[data-action="toggle"]');
    if (toggleBtn) {
      toggleAcquired(toggleBtn.closest('.item-card').dataset.id);
      return;
    }

    const stepBtn = event.target.closest('[data-action="rank-step"]');
    if (stepBtn && !stepBtn.disabled) {
      changeRank(stepBtn.closest('.item-card').dataset.id, Number(stepBtn.dataset.delta));
    }
  });

  // "toggle" does not bubble, so listen during the capture phase.
  // Ignore programmatic syncs (initial render, filter view) that already match
  // the current state.
  els.sets.addEventListener('toggle', (event) => {
    const details = event.target;
    if (!(details instanceof HTMLDetailsElement) || !details.classList.contains('set')) return;
    if (isFiltering()) return;
    const setId = details.dataset.set;
    if (!setId) return;
    const desired = state.open[setId] === true;
    if (details.open === desired) return;
    state.open[setId] = details.open;
  }, true);

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const { status, type } = button.dataset;
      if (status) setFilters(status, typeFilter);
      else setFilters(statusFilter, type === typeFilter ? '' : type); // clicking the active type turns it off
    });
  });

  els.searchInput.addEventListener('input', () => {
    query = els.searchInput.value;
    els.clearSearch.hidden = query.length === 0;
    applyFilters();
  });

  els.searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && els.searchInput.value) {
      event.preventDefault();
      clearQuery();
      applyFilters();
    }
  });

  els.clearSearch.addEventListener('click', () => {
    clearQuery();
    applyFilters();
    els.searchInput.focus();
  });

  els.emptyReset.addEventListener('click', resetFilters);

  function setAllOpen(open) {
    sets.forEach((set) => { state.open[set.id] = open; });
    $$('details.set', els.sets).forEach((details) => { details.open = open; });
    showToast(open ? 'All sets expanded.' : 'All sets collapsed.');
  }

  els.rankToggle.addEventListener('click', () => {
    state.showRanks = !state.showRanks;
    updateRankVisibility();
    saveState();
  });

  els.expandAll.addEventListener('click', () => setAllOpen(true));
  els.collapseAll.addEventListener('click', () => setAllOpen(false));

  els.resetBtn.addEventListener('click', () => {
    if (typeof els.resetDialog.showModal === 'function') {
      els.resetDialog.showModal();
    } else if (window.confirm('Reset all progress? This clears every acquired mark and rank.')) {
      resetProgress();
    }
  });

  els.cancelReset.addEventListener('click', () => els.resetDialog.close());
  els.confirmReset.addEventListener('click', () => {
    resetProgress();
    els.resetDialog.close();
  });

  els.resetDialog.addEventListener('click', (event) => {
    if (event.target !== els.resetDialog) return;
    const rect = els.resetDialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right
      || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) els.resetDialog.close();
  });

  els.lightboxClose.addEventListener('click', closeLightbox);
  els.lightbox.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.hasAttribute('data-close-lightbox')) {
      closeLightbox();
    }
  });
  els.lightboxImg.addEventListener('error', () => { els.lightboxImg.style.display = 'none'; });

  document.addEventListener('keydown', (event) => {
    if (lightboxOpen) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key === 'Tab') {
        const focusable = $$('button, a[href]', els.lightboxPanel)
          .filter((el) => !el.disabled && el.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
      return;
    }

    if (els.resetDialog.open) return;

    if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey) {
      const target = event.target;
      if (target instanceof HTMLElement && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      event.preventDefault();
      els.searchInput.focus();
      els.searchInput.select();
    }
  });

  // Capture image errors (error events do not bubble) and show a graceful fallback.
  document.addEventListener('error', (event) => {
    const target = event.target;
    if (target instanceof HTMLImageElement) {
      const artBtn = target.closest('.art-btn');
      if (artBtn) artBtn.classList.add('img-error');
    }
  }, true);

  /* ---------- Init ---------- */

  loadState();
  renderSets();
  updateRankVisibility();
  updateSaveIndicator();
  updateProgress();
  applyFilters();
})();
