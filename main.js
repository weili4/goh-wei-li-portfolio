// portfolio navigation bespoke chromatic svgs smooth gsap motion filters and modal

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

// build crisp star coordinates for svg shapes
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

// build smooth teardrop flower petals rotated around center
function petalCluster(count, outerLen, width, fill) {
  let out = '';
  const step = 360 / count;
  const d = 'M 0,-10 C ' + width + ',-' + (outerLen * 0.45) + ' ' + (width * 1.15) + ',-' + outerLen + ' 0,-' + outerLen + ' C -' + (width * 1.15) + ',-' + outerLen + ' -' + width + ',-' + (outerLen * 0.45) + ' 0,-10 Z';
  for (let i = 0; i < count; i++) {
    out += '<path d="' + d + '" fill="' + fill + '" transform="rotate(' + (i * step) + ')"/>';
  }
  out += '<circle cx="0" cy="0" r="18" fill="' + fill + '"/>';
  return out;
}

// return bespoke svg shapes positioned to cross the diagonal seam and overlap cleanly
function getShapeMarkup(view) {
  if (view === 'home') {
    return `
      <svg class="float-shape blend-diff" data-arc="42" data-float="-14" data-spin="30" style="left:36%; top:6%; width:clamp(220px, 28vw, 350px); height:clamp(220px, 28vw, 350px);" viewBox="-120 -120 240 240">
        <g class="shape-inner">
          <path fill="#ffffff" d="M 0,-96 C 50,-102 98,-48 94,6 C 100,56 44,102 -8,96 C -60,102 -102,46 -94,-8 C -98,-60 -48,-90 0,-96 Z"/>
        </g>
      </svg>
      <svg class="float-shape" data-arc="-36" data-float="14" data-spin="-38" style="left:16%; bottom:5%; width:clamp(190px, 22vw, 270px); height:clamp(190px, 22vw, 270px);" viewBox="-130 -130 260 260">
        <g class="shape-inner">
          <g transform="translate(-5,-3)">${petalCluster(6, 102, 34, '#e11d48')}</g>
          <g transform="translate(5,3)">${petalCluster(6, 102, 34, '#22c55e')}</g>
          <g>${petalCluster(6, 102, 34, '#ffffff')}</g>
        </g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="28" data-float="-10" data-spin="24" style="left:28%; bottom:10%; width:clamp(90px, 10vw, 130px); height:clamp(90px, 10vw, 130px);" viewBox="-120 -120 240 240">
        <g class="shape-inner">
          ${petalCluster(6, 96, 32, '#ffffff')}
        </g>
      </svg>
    `;
  }

  if (view === 'work') {
    return `
      <svg class="float-shape blend-diff" data-arc="40" data-float="-14" data-spin="34" style="left:44%; top:5%; width:clamp(230px, 28vw, 340px); height:clamp(230px, 28vw, 340px);" viewBox="-120 -120 240 240">
        <g class="shape-inner">
          <polygon fill="#ffffff" points="${starPoints(5, 106, 44)}"/>
        </g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="-34" data-float="14" data-spin="-40" style="left:33%; top:34%; width:clamp(170px, 20vw, 250px); height:clamp(170px, 20vw, 250px);" viewBox="-120 -120 240 240">
        <g class="shape-inner">
          <polygon fill="#ffffff" points="${polyPoints(8, 92)}"/>
        </g>
      </svg>
      <svg class="float-shape" data-arc="26" data-float="-12" data-spin="28" style="left:14%; bottom:7%; width:clamp(120px, 14vw, 175px); height:clamp(120px, 14vw, 175px);" viewBox="-120 -120 240 240">
        <g class="shape-inner">
          <polygon fill="#ff2d55" transform="translate(-5,-3)" points="${starPoints(5, 92, 38)}"/>
          <polygon fill="#19e66b" transform="translate(5,3)" points="${starPoints(5, 92, 38)}"/>
          <polygon fill="#ffffff" points="${starPoints(5, 92, 38)}"/>
        </g>
      </svg>
    `;
  }

  if (view === 'about') {
    return `
      <svg class="float-shape blend-diff" data-arc="38" data-float="-14" data-spin="0" style="left:28%; top:8%; width:clamp(240px, 32vw, 380px); height:clamp(150px, 20vw, 240px);" viewBox="0 0 380 240">
        <g class="shape-inner">
          <polygon fill="#ffffff" points="64,18 324,18 362,222 18,222"/>
        </g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="-32" data-float="14" data-spin="0" style="left:42%; top:32%; width:clamp(190px, 24vw, 290px); height:clamp(120px, 15vw, 180px);" viewBox="0 0 280 180">
        <g class="shape-inner">
          <polygon fill="#ffffff" points="38,16 242,16 266,164 14,164"/>
        </g>
      </svg>
      <svg class="float-shape" data-arc="24" data-float="-10" data-spin="0" style="left:12%; bottom:8%; width:clamp(160px, 18vw, 220px); height:clamp(100px, 12vw, 140px);" viewBox="0 0 240 150">
        <g class="shape-inner">
          <polygon fill="#ff2d55" transform="translate(-5,-3)" points="34,16 206,16 226,134 14,134"/>
          <polygon fill="#19e66b" transform="translate(5,3)" points="34,16 206,16 226,134 14,134"/>
          <polygon fill="#ffffff" points="34,16 206,16 226,134 14,134"/>
        </g>
      </svg>
    `;
  }

  return `
    <svg class="float-shape" data-arc="38" data-float="-14" data-spin="32" style="left:38%; top:8%; width:clamp(220px, 27vw, 330px); height:clamp(220px, 27vw, 330px);" viewBox="-130 -130 260 260">
      <g class="shape-inner">
        <g transform="translate(-5,-3)">${petalCluster(4, 104, 48, '#e11d48')}</g>
        <g transform="translate(5,3)">${petalCluster(4, 104, 48, '#22c55e')}</g>
        <g>${petalCluster(4, 104, 48, '#ffffff')}</g>
      </g>
    </svg>
    <svg class="float-shape blend-diff" data-arc="-34" data-float="14" data-spin="-38" style="left:50%; top:34%; width:clamp(165px, 20vw, 240px); height:clamp(165px, 20vw, 240px);" viewBox="-130 -130 260 260">
      <g class="shape-inner">
        <g transform="rotate(45)">${petalCluster(4, 98, 44, '#ffffff')}</g>
      </g>
    </svg>
    <svg class="float-shape blend-diff" data-arc="24" data-float="-10" data-spin="42" style="left:18%; bottom:8%; width:clamp(120px, 14vw, 175px); height:clamp(120px, 14vw, 175px);" viewBox="-120 -120 240 240">
      <g class="shape-inner">
        ${petalCluster(4, 94, 42, '#ffffff')}
      </g>
    </svg>
  `;
}

// start gentle idle float and spin only after a shape settles into place
function startSingleIdle(svg, index) {
  if (!hasGsap || reducedMotion.matches) {
    return;
  }
  const inner = svg.querySelector('.shape-inner');
  if (!inner) {
    return;
  }
  const floatY = parseFloat(svg.dataset.float || '-12');
  const spinDur = parseFloat(svg.dataset.spin || '0');

  gsap.to(inner, {
    y: floatY,
    duration: 3.4 + index * 0.6,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  if (spinDur !== 0) {
    gsap.to(inner, {
      rotation: spinDur > 0 ? 360 : -360,
      duration: Math.abs(spinDur),
      repeat: -1,
      ease: 'none',
      transformOrigin: '50% 50%'
    });
  }
}

// animate shapes along one smooth continuous curve with zero sudden jumps
function transitionBgShapes(nextView, isInitial) {
  shapeBatchId += 1;

  if (!hasGsap || reducedMotion.matches) {
    bgShapes.innerHTML = getShapeMarkup(nextView);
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

      const arc = parseFloat(el.dataset.arc || '30');
      gsap.to(el, {
        y: '110vh',
        rotation: arc > 0 ? 18 : -18,
        autoAlpha: 0,
        duration: 0.65,
        delay: index * 0.05,
        ease: 'power3.inOut',
        onComplete: function () {
          if (el.parentNode) {
            el.remove();
          }
        }
      });
      gsap.to(el, {
        x: arc,
        duration: 0.65,
        delay: index * 0.05,
        ease: 'sine.inOut'
      });
    });
  } else {
    bgShapes.innerHTML = '';
  }

  const temp = document.createElement('div');
  temp.innerHTML = getShapeMarkup(nextView);
  const newShapes = Array.from(temp.children);

  newShapes.forEach(function (svg, index) {
    bgShapes.appendChild(svg);

    if (isInitial) {
      gsap.fromTo(
        svg,
        { y: -42, autoAlpha: 0, scale: 0.94 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.78,
          delay: index * 0.09,
          ease: 'power3.out',
          onComplete: function () {
            startSingleIdle(svg, index);
          }
        }
      );
      return;
    }

    const arc = parseFloat(svg.dataset.arc || '30');
    gsap.set(svg, {
      x: -arc,
      y: '-95vh',
      rotation: arc > 0 ? -16 : 16,
      scale: 0.94,
      autoAlpha: 0
    });

    gsap.to(svg, {
      y: 0,
      rotation: 0,
      scale: 1,
      autoAlpha: 1,
      duration: 0.86,
      delay: 0.06 + index * 0.08,
      ease: 'power3.inOut',
      onComplete: function () {
        startSingleIdle(svg, index);
      }
    });

    gsap.to(svg, {
      x: 0,
      duration: 0.86,
      delay: 0.06 + index * 0.08,
      ease: 'sine.inOut'
    });
  });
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
      { autoAlpha: 1, y: 0, duration: 0.44, ease: 'power3.out', clearProps: 'transform' }
    );
  }

  if (!isInitial) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

// render filtered project rows smoothly without collapsing window height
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
      { autoAlpha: 0, x: 14 },
      {
        autoAlpha: 1,
        x: 0,
        duration: 0.28,
        stagger: 0.035,
        ease: 'power2.out',
        clearProps: 'x,opacity'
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
    ? `<a class="modal-cta" href="${project.link.url}" target="_blank" rel="noopener noreferrer"><span class="btn-label">${project.link.label}</span></a>`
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
      <button type="button" class="modal-close" id="modalCloseFoot"><span class="btn-label">Close</span></button>
    </div>
  `;

  const closeFootBtn = document.getElementById('modalCloseFoot');
  closeFootBtn.addEventListener('click', closeModal);

  modalBg.hidden = false;
  document.body.style.overflow = 'hidden';

  if (hasGsap && !reducedMotion.matches) {
    gsap.fromTo(
      modalCard,
      { autoAlpha: 0, y: 18, scale: 0.96 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.26, ease: 'power3.out', clearProps: 'transform' }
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

// animate home corner emblem slowly with gsap
function initCornerEmblem() {
  const emblem = document.querySelector('.corner-emblem');
  if (emblem && hasGsap && !reducedMotion.matches) {
    gsap.to(emblem, {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: 'none',
      transformOrigin: '50% 50%'
    });
  }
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
initCornerEmblem();
renderWorkList(false);
switchView(getViewFromHash(), true);
