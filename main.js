// portfolio navigation clean svg shapes gsap animations work filters and modal

const VALID_VIEWS = ['home', 'work', 'about', 'contact'];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const hasGsap = typeof window.gsap !== 'undefined';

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

// build clean bold svg silhouettes positioned to cross the diagonal seam and overlap each other
function getShapeMarkup(view, uid) {
  const dotsId = 'dots' + uid;
  const hatchId = 'hatch' + uid;

  if (view === 'home') {
    return `
      <svg class="float-shape blend-diff" data-curve="34" data-float-y="-16" data-spin="28" style="left:38%; top:8%; width:clamp(240px, 30vw, 370px); height:clamp(240px, 30vw, 370px);" viewBox="-120 -120 240 240">
        <defs>
          <pattern id="${dotsId}" width="11" height="11" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.9" fill="#110e17"/>
          </pattern>
        </defs>
        <g class="shape-inner">
          <path fill="#ffffff" d="M 0,-96 C 50,-102 98,-48 94,6 C 100,56 44,102 -8,96 C -60,102 -102,46 -94,-8 C -98,-60 -48,-90 0,-96 Z"/>
          <path fill="url(#${dotsId})" d="M 14,-74 C 50,-78 76,-36 70,6 C 72,42 36,72 -4,68 C -24,64 -34,34 -26,-4 C -20,-44 -6,-70 14,-74 Z" opacity="0.45"/>
        </g>
      </svg>
      <svg class="float-shape blend-diff" data-curve="-32" data-float-y="18" data-spin="-36" style="left:50%; top:34%; width:clamp(170px, 21vw, 250px); height:clamp(170px, 21vw, 250px);" viewBox="-120 -120 240 240">
        <g class="shape-inner">
          <circle cx="0" cy="0" r="88" fill="#ffffff"/>
        </g>
      </svg>
      <svg class="float-shape blend-diff" data-curve="24" data-float-y="-12" data-spin="42" style="left:22%; bottom:6%; width:clamp(130px, 16vw, 190px); height:clamp(130px, 16vw, 190px);" viewBox="-120 -120 240 240">
        <g class="shape-inner">
          <circle cx="0" cy="0" r="82" fill="none" stroke="#ffffff" stroke-width="18"/>
        </g>
      </svg>
    `;
  }

  if (view === 'work') {
    return `
      <svg class="float-shape blend-diff" data-curve="36" data-float-y="-16" data-spin="32" style="left:44%; top:6%; width:clamp(240px, 29vw, 350px); height:clamp(240px, 29vw, 350px);" viewBox="-120 -120 240 240">
        <g class="shape-inner">
          <polygon fill="#ffffff" points="${starPoints(5, 106, 44)}"/>
        </g>
      </svg>
      <svg class="float-shape blend-diff" data-curve="-30" data-float-y="16" data-spin="-38" style="left:35%; top:34%; width:clamp(180px, 22vw, 260px); height:clamp(180px, 22vw, 260px);" viewBox="-120 -120 240 240">
        <defs>
          <pattern id="${hatchId}" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
            <line x1="0" y1="0" x2="0" y2="11" stroke="#110e17" stroke-width="2.5"/>
          </pattern>
        </defs>
        <g class="shape-inner">
          <polygon fill="#ffffff" points="${polyPoints(8, 92)}"/>
          <polygon fill="url(#${hatchId})" points="${polyPoints(8, 72)}" opacity="0.4"/>
        </g>
      </svg>
      <svg class="float-shape blend-diff" data-curve="22" data-float-y="-14" data-spin="44" style="right:6%; bottom:8%; width:clamp(130px, 15vw, 185px); height:clamp(130px, 15vw, 185px);" viewBox="-110 -110 220 220">
        <g class="shape-inner">
          <polygon fill="#ffffff" points="${starPoints(4, 92, 30)}"/>
        </g>
      </svg>
    `;
  }

  if (view === 'about') {
    return `
      <svg class="float-shape blend-diff" data-curve="32" data-float-y="-15" data-spin="0" style="left:32%; top:10%; width:clamp(240px, 32vw, 390px); height:clamp(150px, 20vw, 240px);" viewBox="0 0 380 240">
        <defs>
          <pattern id="${dotsId}" width="11" height="11" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.8" fill="#110e17"/>
          </pattern>
        </defs>
        <g class="shape-inner">
          <polygon fill="#ffffff" points="64,18 326,18 362,222 18,222"/>
          <polygon fill="url(#${dotsId})" points="88,48 302,48 324,192 52,192" opacity="0.38"/>
        </g>
      </svg>
      <svg class="float-shape blend-diff" data-curve="-30" data-float-y="16" data-spin="0" style="left:46%; top:34%; width:clamp(190px, 24vw, 290px); height:clamp(120px, 15vw, 180px);" viewBox="0 0 280 180">
        <g class="shape-inner">
          <polygon fill="#ffffff" points="38,16 242,16 266,164 14,164"/>
        </g>
      </svg>
      <svg class="float-shape blend-diff" data-curve="20" data-float-y="-12" data-spin="0" style="left:18%; bottom:8%; width:clamp(150px, 18vw, 220px); height:clamp(95px, 12vw, 140px);" viewBox="0 0 240 150">
        <g class="shape-inner">
          <polygon fill="none" stroke="#ffffff" stroke-width="14" points="34,16 206,16 226,134 14,134"/>
        </g>
      </svg>
    `;
  }

  return `
    <svg class="float-shape blend-diff" data-curve="34" data-float-y="-16" data-spin="34" style="left:40%; top:10%; width:clamp(220px, 28vw, 340px); height:clamp(220px, 28vw, 340px);" viewBox="-140 -140 280 280">
      <defs>
        <pattern id="${hatchId}" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="11" stroke="#110e17" stroke-width="2.5"/>
        </pattern>
      </defs>
      <g class="shape-inner">
        <circle cx="-44" cy="-44" r="58" fill="#ffffff"/>
        <circle cx="44" cy="-44" r="58" fill="#ffffff"/>
        <circle cx="-44" cy="44" r="58" fill="#ffffff"/>
        <circle cx="44" cy="44" r="58" fill="#ffffff"/>
        <circle cx="44" cy="-44" r="40" fill="url(#${hatchId})" opacity="0.4"/>
        <circle cx="-44" cy="44" r="40" fill="url(#${hatchId})" opacity="0.4"/>
      </g>
    </svg>
    <svg class="float-shape blend-diff" data-curve="-32" data-float-y="16" data-spin="-40" style="left:52%; top:36%; width:clamp(165px, 21vw, 240px); height:clamp(165px, 21vw, 240px);" viewBox="-140 -140 280 280">
      <g class="shape-inner">
        <circle cx="0" cy="-52" r="48" fill="#ffffff"/>
        <circle cx="52" cy="0" r="48" fill="#ffffff"/>
        <circle cx="0" cy="52" r="48" fill="#ffffff"/>
        <circle cx="-52" cy="0" r="48" fill="#ffffff"/>
      </g>
    </svg>
    <svg class="float-shape blend-diff" data-curve="22" data-float-y="-12" data-spin="46" style="left:24%; bottom:8%; width:clamp(130px, 16vw, 185px); height:clamp(130px, 16vw, 185px);" viewBox="-120 -120 240 240">
      <g class="shape-inner">
        <circle cx="0" cy="0" r="80" fill="none" stroke="#ffffff" stroke-width="16"/>
      </g>
    </svg>
  `;
}

// start smooth idle float and rotation on settled svg inner groups
function startIdleMotion(svgNodes) {
  if (!hasGsap || reducedMotion.matches) {
    return;
  }

  svgNodes.forEach(function (svg, index) {
    const inner = svg.querySelector('.shape-inner');
    if (!inner) {
      return;
    }

    const floatY = parseFloat(svg.dataset.floatY || '-14');
    const spinDuration = parseFloat(svg.dataset.spin || '0');

    gsap.to(inner, {
      y: floatY,
      duration: 3.6 + index * 0.7,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    if (spinDuration !== 0) {
      gsap.to(inner, {
        rotation: spinDuration > 0 ? 360 : -360,
        duration: Math.abs(spinDuration),
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%'
      });
    }
  });
}

// animate background shapes smoothly from top to bottom along curved arcs with gsap
function transitionBgShapes(nextView, isInitial) {
  shapeBatchId += 1;
  const uid = shapeBatchId;

  if (!hasGsap || reducedMotion.matches) {
    bgShapes.innerHTML = getShapeMarkup(nextView, uid);
    return;
  }

  const oldShapes = Array.from(bgShapes.querySelectorAll('.float-shape'));
  if (!isInitial && oldShapes.length > 0) {
    oldShapes.forEach(function (el, index) {
      const inner = el.querySelector('.shape-inner');
      if (inner) {
        gsap.killTweensOf(inner);
      }
      gsap.killTweensOf(el);

      const curve = parseFloat(el.dataset.curve || '28');
      gsap.to(el, {
        keyframes: [
          { x: curve, y: '44vh', rotation: curve > 0 ? 10 : -10, autoAlpha: 0.92, duration: 0.3, ease: 'power2.in' },
          { x: -curve * 0.6, y: '112vh', rotation: curve > 0 ? 22 : -22, autoAlpha: 0, duration: 0.34, ease: 'power2.out' }
        ],
        delay: index * 0.04,
        onComplete: function () {
          if (el.parentNode) {
            el.remove();
          }
        }
      });
    });
  } else {
    bgShapes.innerHTML = '';
  }

  const temp = document.createElement('div');
  temp.innerHTML = getShapeMarkup(nextView, uid);
  const newShapes = Array.from(temp.children);

  newShapes.forEach(function (svg, index) {
    bgShapes.appendChild(svg);

    if (isInitial) {
      gsap.fromTo(
        svg,
        { y: -36, autoAlpha: 0, scale: 0.94 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.72,
          delay: index * 0.08,
          ease: 'power3.out'
        }
      );
      return;
    }

    const curve = parseFloat(svg.dataset.curve || '28');
    gsap.set(svg, {
      x: -curve,
      y: '-105vh',
      rotation: curve > 0 ? -18 : 18,
      scale: 0.92,
      autoAlpha: 0
    });

    gsap.to(svg, {
      keyframes: [
        { x: curve * 0.7, y: '-14vh', rotation: curve > 0 ? -4 : 4, scale: 1.01, autoAlpha: 1, duration: 0.44, ease: 'power2.out' },
        { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 0.38, ease: 'sine.inOut' }
      ],
      delay: 0.06 + index * 0.07
    });
  });

  startIdleMotion(newShapes);
}

// read hash route and fall back to home
function getViewFromHash() {
  const clean = window.location.hash.replace('#', '').trim().toLowerCase();
  return VALID_VIEWS.includes(clean) ? clean : 'home';
}

// switch active page view smoothly and update nav state
function switchView(nextView, isInitial) {
  if (!VALID_VIEWS.includes(nextView)) {
    nextView = 'home';
  }
  if (nextView === currentView && !isInitial) {
    return;
  }

  currentView = nextView;
  document.body.setAttribute('data-view', nextView);

  let activeSection = null;
  document.querySelectorAll('.view').forEach(function (section) {
    const isTarget = section.id === 'view-' + nextView;
    section.hidden = !isTarget;
    section.classList.toggle('active', isTarget);
    if (isTarget) {
      activeSection = section;
    }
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

  if (activeSection && hasGsap && !reducedMotion.matches) {
    gsap.killTweensOf(activeSection);
    gsap.fromTo(
      activeSection,
      { autoAlpha: 0, y: isInitial ? 12 : 18 },
      { autoAlpha: 1, y: 0, duration: 0.42, ease: 'power3.out', clearProps: 'transform' }
    );
  }

  if (!isInitial) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

// render filtered project rows smoothly without collapsing panel height
function renderWorkList(animateRows) {
  workList.innerHTML = '';

  const filtered = PROJECTS.filter(function (project) {
    if (currentFilter === 'all') {
      return true;
    }
    return project.categories.includes(currentFilter);
  });

  workEmpty.hidden = filtered.length > 0;

  const createdRows = [];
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
    createdRows.push(row);
  });

  if (animateRows && createdRows.length > 0 && hasGsap && !reducedMotion.matches) {
    gsap.fromTo(
      createdRows,
      { autoAlpha: 0, y: 10 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.28,
        stagger: 0.035,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      }
    );
  }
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

  if (hasGsap && !reducedMotion.matches) {
    gsap.fromTo(
      modalCard,
      { autoAlpha: 0, y: 16, scale: 0.97 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.24, ease: 'power3.out', clearProps: 'transform' }
    );
  }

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

// wire category filters with smooth row animation
filterBar.addEventListener('click', function (event) {
  const btn = event.target.closest('.filter-btn');
  if (!btn) {
    return;
  }
  const nextFilter = btn.dataset.filter;
  if (nextFilter === currentFilter) {
    return;
  }
  currentFilter = nextFilter;
  filterBar.querySelectorAll('.filter-btn').forEach(function (item) {
    const active = item === btn;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  renderWorkList(true);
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
renderWorkList(false);
switchView(getViewFromHash(), true);
