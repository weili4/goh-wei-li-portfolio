// portfolio navigation svg background shapes work filters and modal logic

const VALID_VIEWS = ['home', 'work', 'about', 'contact'];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let currentView = null;
let currentFilter = 'all';
let shapeBatchId = 0;
let lastFocusedElement = null;
let toastTimer = null;

const bgShapes = document.getElementById('bgShapes');
const workList = document.getElementById('workList');
const workEmpty = document.getElementById('workEmpty');
const filterBar = document.getElementById('filterBar');
const modalBg = document.getElementById('modalBg');
const modalCard = document.getElementById('modalCard');
const modalStatus = document.getElementById('modalStatus');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const toastEl = document.getElementById('toast');

// build regular polygon coordinates for svg shapes
function polyPoints(sides, radius) {
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const angle = (i * Math.PI * 2) / sides - Math.PI / 2;
    const x = (Math.cos(angle) * radius).toFixed(1);
    const y = (Math.sin(angle) * radius).toFixed(1);
    pts.push(x + ',' + y);
  }
  return pts.join(' ');
}

// build star polygon coordinates for svg shapes
function starPoints(points, outerRadius, innerRadius) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const x = (Math.cos(angle) * r).toFixed(1);
    const y = (Math.sin(angle) * r).toFixed(1);
    pts.push(x + ',' + y);
  }
  return pts.join(' ');
}

// return layered inline svg markup for each view
function getShapeMarkup(view, uid) {
  const dotsId = 'dots' + uid;
  const hatchId = 'hatch' + uid;

  if (view === 'home') {
    return `
      <svg class="float-shape blend-diff shape-enter" style="right:4%; top:10%; width:clamp(220px, 30vw, 360px); height:clamp(220px, 30vw, 360px);" viewBox="-130 -130 260 260">
        <defs>
          <pattern id="${dotsId}" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="2" fill="#110e17"/>
          </pattern>
        </defs>
        <g class="idle-bob-a">
          <path class="idle-spin-slow" fill="#ffffff" d="M 0,-98 C 52,-104 102,-50 96,6 C 104,58 46,104 -8,98 C -64,104 -106,46 -96,-10 C -102,-64 -50,-92 0,-98 Z"/>
          <path fill="url(#${dotsId})" d="M 10,-72 C 48,-76 76,-38 72,4 C 76,42 36,74 -6,70 C -38,66 -54,32 -44,-6 C -38,-48 -18,-68 10,-72 Z" opacity="0.55"/>
          <path fill="none" stroke="#ffffff" stroke-width="4" d="M 0,-112 C 60,-118 118,-56 110,8 C 118,68 54,118 -10,112 C -74,118 -120,52 -110,-12 C -116,-74 -58,-106 0,-112 Z"/>
          <circle cx="0" cy="0" r="64" fill="none" stroke="#110e17" stroke-width="3" stroke-dasharray="14 10"/>
        </g>
      </svg>
      <svg class="float-shape blend-diff shape-enter-delayed" style="left:4%; bottom:6%; width:clamp(160px, 22vw, 250px); height:clamp(160px, 22vw, 250px);" viewBox="-120 -120 240 240">
        <defs>
          <pattern id="${hatchId}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
            <line x1="0" y1="0" x2="0" y2="10" stroke="#ffffff" stroke-width="3"/>
          </pattern>
        </defs>
        <g class="idle-bob-b">
          <circle cx="0" cy="0" r="88" fill="none" stroke="#ffffff" stroke-width="14" stroke-dasharray="32 14" class="idle-spin-rev"/>
          <circle cx="0" cy="0" r="62" fill="url(#${hatchId})" stroke="#ffffff" stroke-width="3"/>
          <circle cx="0" cy="0" r="26" fill="#ffffff"/>
        </g>
      </svg>
    `;
  }

  if (view === 'work') {
    return `
      <svg class="float-shape blend-diff shape-enter" style="right:3%; top:12%; width:clamp(210px, 28vw, 340px); height:clamp(210px, 28vw, 340px);" viewBox="-120 -120 240 240">
        <defs>
          <pattern id="${dotsId}" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.8" fill="#110e17"/>
          </pattern>
        </defs>
        <g class="idle-spin-slow">
          <polygon fill="#ffffff" points="${starPoints(5, 104, 42)}"/>
          <polygon fill="url(#${dotsId})" points="${starPoints(5, 76, 30)}"/>
          <polygon fill="none" stroke="#ffffff" stroke-width="3.5" points="${starPoints(5, 114, 50)}"/>
          <polygon fill="none" stroke="#110e17" stroke-width="3" points="${polyPoints(5, 30)}"/>
        </g>
      </svg>
      <svg class="float-shape blend-diff shape-enter-delayed" style="left:4%; bottom:4%; width:clamp(170px, 23vw, 260px); height:clamp(170px, 23vw, 260px);" viewBox="-120 -120 240 240">
        <defs>
          <pattern id="${hatchId}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="10" stroke="#ffffff" stroke-width="3"/>
          </pattern>
        </defs>
        <g class="idle-bob-b">
          <polygon fill="none" stroke="#ffffff" stroke-width="11" points="${polyPoints(8, 94)}"/>
          <polygon fill="url(#${hatchId})" stroke="#ffffff" stroke-width="2.5" points="${polyPoints(8, 70)}"/>
          <polygon fill="#ffffff" points="${starPoints(4, 38, 12)}"/>
        </g>
      </svg>
    `;
  }

  if (view === 'about') {
    return `
      <svg class="float-shape blend-diff shape-enter" style="right:3%; top:14%; width:clamp(220px, 32vw, 380px); height:clamp(140px, 20vw, 240px);" viewBox="0 0 380 240">
        <defs>
          <pattern id="${hatchId}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-48)">
            <line x1="0" y1="0" x2="0" y2="12" stroke="#110e17" stroke-width="3.5"/>
          </pattern>
        </defs>
        <g class="idle-bob-a">
          <polygon fill="#ffffff" points="68,18 326,18 362,220 18,220"/>
          <polygon fill="url(#${hatchId})" points="88,42 308,42 332,196 46,196" opacity="0.5"/>
          <polygon fill="none" stroke="#110e17" stroke-width="4" points="82,34 314,34 342,204 38,204"/>
          <line x1="68" y1="6" x2="326" y2="6" stroke="#ffffff" stroke-width="4"/>
        </g>
      </svg>
      <svg class="float-shape blend-diff shape-enter-delayed" style="left:5%; bottom:6%; width:clamp(180px, 24vw, 270px); height:clamp(120px, 16vw, 180px);" viewBox="0 0 280 180">
        <defs>
          <pattern id="${dotsId}" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="2" fill="#ffffff"/>
          </pattern>
        </defs>
        <g class="idle-bob-b">
          <polygon fill="none" stroke="#ffffff" stroke-width="12" points="36,18 244,18 264,162 16,162"/>
          <polygon fill="url(#${dotsId})" points="56,42 224,42 238,138 42,138"/>
          <polygon fill="none" stroke="#ffffff" stroke-width="3" points="56,42 224,42 238,138 42,138"/>
        </g>
      </svg>
    `;
  }

  return `
    <svg class="float-shape blend-diff shape-enter" style="right:4%; top:12%; width:clamp(210px, 28vw, 340px); height:clamp(210px, 28vw, 340px);" viewBox="-145 -145 290 290">
      <defs>
        <pattern id="${dotsId}" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2" fill="#110e17"/>
        </pattern>
      </defs>
      <g class="idle-spin-slow">
        <circle cx="-44" cy="-44" r="58" fill="#ffffff"/>
        <circle cx="44" cy="-44" r="58" fill="#ffffff"/>
        <circle cx="-44" cy="44" r="58" fill="#ffffff"/>
        <circle cx="44" cy="44" r="58" fill="#ffffff"/>
        <circle cx="44" cy="-44" r="42" fill="url(#${dotsId})" opacity="0.6"/>
        <circle cx="-44" cy="44" r="42" fill="url(#${dotsId})" opacity="0.6"/>
        <circle cx="0" cy="0" r="118" fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="20 12"/>
        <circle cx="0" cy="0" r="24" fill="#110e17" stroke="#ffffff" stroke-width="5"/>
      </g>
    </svg>
    <svg class="float-shape blend-diff shape-enter-delayed" style="left:5%; bottom:6%; width:clamp(160px, 21vw, 230px); height:clamp(160px, 21vw, 230px);" viewBox="-140 -140 280 280">
      <defs>
        <pattern id="${hatchId}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="#ffffff" stroke-width="3"/>
        </pattern>
      </defs>
      <g class="idle-bob-b">
        <g class="idle-spin-rev">
          <circle cx="0" cy="-54" r="44" fill="none" stroke="#ffffff" stroke-width="10"/>
          <circle cx="54" cy="0" r="44" fill="none" stroke="#ffffff" stroke-width="10"/>
          <circle cx="0" cy="54" r="44" fill="none" stroke="#ffffff" stroke-width="10"/>
          <circle cx="-54" cy="0" r="44" fill="none" stroke="#ffffff" stroke-width="10"/>
          <circle cx="0" cy="0" r="34" fill="url(#${hatchId})" stroke="#ffffff" stroke-width="3"/>
        </g>
      </g>
    </svg>
  `;
}

// swap background shapes with smooth top to bottom curved motion
function transitionBgShapes(nextView, isInitial) {
  shapeBatchId += 1;
  const uid = shapeBatchId;

  if (isInitial || reducedMotion.matches) {
    bgShapes.innerHTML = getShapeMarkup(nextView, uid);
    return;
  }

  const oldShapes = Array.from(bgShapes.querySelectorAll('.float-shape'));
  oldShapes.forEach(function (el, index) {
    el.classList.remove('shape-enter', 'shape-enter-delayed');
    el.classList.add(index % 2 === 0 ? 'shape-exit' : 'shape-exit-alt');
    setTimeout(function () {
      if (el.parentNode) {
        el.remove();
      }
    }, 580);
  });

  const temp = document.createElement('div');
  temp.innerHTML = getShapeMarkup(nextView, uid);
  Array.from(temp.children).forEach(function (svgNode) {
    bgShapes.appendChild(svgNode);
  });
}

// read hash route and fall back to home
function getViewFromHash() {
  const clean = window.location.hash.replace('#', '').trim().toLowerCase();
  return VALID_VIEWS.includes(clean) ? clean : 'home';
}

// switch active page view and update nav state
function switchView(nextView, isInitial) {
  if (!VALID_VIEWS.includes(nextView)) {
    nextView = 'home';
  }
  if (nextView === currentView && !isInitial) {
    return;
  }

  currentView = nextView;
  document.body.setAttribute('data-view', nextView);

  document.querySelectorAll('.view').forEach(function (section) {
    const isTarget = section.id === 'view-' + nextView;
    section.hidden = !isTarget;
    section.classList.toggle('active', isTarget);
  });

  document.querySelectorAll('.nav-item').forEach(function (link) {
    const isActive = link.dataset.nav === nextView;
    link.classList.toggle('active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  transitionBgShapes(nextView, isInitial);

  if (!isInitial) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

// render filtered project rows on the work view
function renderWorkList() {
  workList.innerHTML = '';

  const filtered = PROJECTS.filter(function (project) {
    if (currentFilter === 'all') {
      return true;
    }
    return project.categories.includes(currentFilter);
  });

  workEmpty.hidden = filtered.length > 0;

  filtered.forEach(function (project) {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'work-row';
    row.innerHTML = `
      <svg width="40" height="40" viewBox="-24 -24 48 48" aria-hidden="true">
        <polygon class="row-poly-outer" points="${polyPoints(project.sides, 18)}"/>
        <polygon class="row-poly-inner" points="${polyPoints(project.sides, 10)}"/>
      </svg>
      <div>
        <div class="row-title">${project.title}</div>
        <div class="row-summary">${project.summary}</div>
      </div>
      <span class="row-status">${project.status}</span>
    `;
    row.addEventListener('click', function () {
      openModal(project, row);
    });
    workList.appendChild(row);
  });
}

// build swappable media markup inside the case study modal
function renderMediaSlots(mediaItems) {
  if (!mediaItems || mediaItems.length === 0) {
    return '<div class="media-slot-empty">Screenshots, gameplay clips, and GDD files will be added here.</div>';
  }

  const cards = mediaItems.map(function (item) {
    if (item.type === 'youtube') {
      return `
        <figure class="media-item">
          <iframe src="${item.src}" title="${item.caption || 'Gameplay video'}" loading="lazy" allowfullscreen></iframe>
          ${item.caption ? `<figcaption>${item.caption}</figcaption>` : ''}
        </figure>
      `;
    }
    if (item.type === 'gdd') {
      return `
        <div class="media-slot-empty">
          <a href="${item.src}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">${item.caption || 'Open Game Design Document'}</a>
        </div>
      `;
    }
    return `
      <figure class="media-item">
        <img src="${item.src}" alt="${item.caption || 'Project screenshot'}" loading="lazy">
        ${item.caption ? `<figcaption>${item.caption}</figcaption>` : ''}
      </figure>
    `;
  });

  return '<div class="media-grid">' + cards.join('') + '</div>';
}

// open case study modal and move keyboard focus inside
function openModal(project, triggerEl) {
  lastFocusedElement = triggerEl || document.activeElement;
  modalStatus.textContent = project.status;
  modalTitle.textContent = project.title;

  const builtItems = project.built.map(function (line) {
    return '<li>' + line + '</li>';
  }).join('');

  const linkMarkup = project.link
    ? `<a class="modal-cta" href="${project.link.url}" target="_blank" rel="noopener noreferrer">${project.link.label}</a>`
    : `<span class="modal-link-note">${project.linkNote || 'Code available on request.'}</span>`;

  modalBody.innerHTML = `
    <div class="modal-meta">
      <div class="meta-cell"><span>Role</span><strong>${project.role}</strong></div>
      <div class="meta-cell"><span>Stack</span><strong>${project.stack}</strong></div>
      <div class="meta-cell"><span>Year</span><strong>${project.year}</strong></div>
    </div>

    <div class="modal-section">
      <h4>Goal</h4>
      <p>${project.goal}</p>
    </div>

    <div class="modal-section">
      <h4>What I Built</h4>
      <ul>${builtItems}</ul>
    </div>

    <div class="modal-section">
      <h4>What I Did Not Build &amp; Assets Used</h4>
      <p>${project.notBuilt}</p>
    </div>

    <div class="modal-section">
      <h4>Media</h4>
      ${renderMediaSlots(project.media)}
    </div>

    <div class="modal-foot">
      ${linkMarkup}
      <button type="button" class="modal-close" id="modalCloseFoot">Close</button>
    </div>
  `;

  const closeFootBtn = document.getElementById('modalCloseFoot');
  closeFootBtn.addEventListener('click', closeModal);

  modalBg.hidden = false;
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

// close modal and return focus to the row that opened it
function closeModal() {
  if (modalBg.hidden) {
    return;
  }
  modalBg.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

// trap tab focus inside open modal
function handleModalTab(event) {
  if (modalBg.hidden || event.key !== 'Tab') {
    return;
  }
  const focusables = modalCard.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
  if (focusables.length === 0) {
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

// show brief status message for copy actions
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toastEl.classList.remove('show');
  }, 2200);
}

// copy text to clipboard with fallback
function copyText(value, label) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(value).then(function () {
      showToast(label + ' copied: ' + value);
    }).catch(function () {
      showToast(value);
    });
    return;
  }

  const area = document.createElement('textarea');
  area.value = value;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.left = '-9999px';
  document.body.appendChild(area);
  area.select();
  try {
    document.execCommand('copy');
    showToast(label + ' copied: ' + value);
  } catch (err) {
    showToast(value);
  }
  document.body.removeChild(area);
}

// wire navigation links and subtle background hover nudge
document.querySelectorAll('[data-nav]').forEach(function (link) {
  link.addEventListener('click', function () {
    const target = link.dataset.nav;
    if (window.location.hash !== '#' + target) {
      window.location.hash = '#' + target;
    } else {
      switchView(target, false);
    }
  });
});

document.querySelectorAll('.nav-item').forEach(function (link, index) {
  link.addEventListener('mouseenter', function () {
    if (reducedMotion.matches) {
      return;
    }
    const offsets = ['-14px', '-5px', '5px', '14px'];
    document.documentElement.style.setProperty('--plane-nudge', offsets[index] || '0px');
  });
  link.addEventListener('mouseleave', function () {
    document.documentElement.style.setProperty('--plane-nudge', '0px');
  });
});

// wire category filters
filterBar.addEventListener('click', function (event) {
  const btn = event.target.closest('.filter-btn');
  if (!btn) {
    return;
  }
  currentFilter = btn.dataset.filter;
  filterBar.querySelectorAll('.filter-btn').forEach(function (item) {
    const active = item === btn;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  renderWorkList();
});

// wire contact copy buttons
document.querySelectorAll('.copy-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    copyText(btn.dataset.copy, btn.dataset.label || 'Copied');
  });
});

// wire modal close and keyboard shortcuts
modalClose.addEventListener('click', closeModal);
modalBg.addEventListener('click', function (event) {
  if (event.target === modalBg) {
    closeModal();
  }
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    closeModal();
    return;
  }

  handleModalTab(event);

  if (!modalBg.hidden) {
    return;
  }

  const tag = document.activeElement ? document.activeElement.tagName : '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
    return;
  }

  if (event.key === '1') { window.location.hash = '#home'; }
  if (event.key === '2') { window.location.hash = '#work'; }
  if (event.key === '3') { window.location.hash = '#about'; }
  if (event.key === '4') { window.location.hash = '#contact'; }
});

window.addEventListener('hashchange', function () {
  switchView(getViewFromHash(), false);
});

// initial page render
renderWorkList();
switchView(getViewFromHash(), true);
