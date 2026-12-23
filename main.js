// portfolio navigation spam proof gsap motion open stage svgs image tiles and modal

const VALID_VIEWS = ['home', 'work', 'about', 'contact'];
const DATA = window.PORTFOLIO_DATA || {};
const PROFILE = DATA.profile || {};
const CONTACT = DATA.contact || {};
const ABOUT = DATA.about || {};
const FILTERS = DATA.filters || [];
const ALL_PROJECTS = DATA.projects || [];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const supportsHover = window.matchMedia('(hover: hover)');
const compactLayout = window.matchMedia('(max-width: 920px), (orientation: portrait) and (max-width: 1100px)');
const hasGsap = typeof window.gsap !== 'undefined';

let currentView = null;
let currentFilter = 'all';
let currentSort = 'relevance';
let currentDisplayedProjects = [];
let currentModalList = [];
let currentModalIndex = -1;
let currentLightboxList = [];
let currentLightboxIndex = 0;
let navSeq = 0;
let isTransitioning = false;
let lastFocusedElement = null;
let lastLightboxTrigger = null;
let toastTimer = null;
let hasTiltSensor = false;

const bgShapes = document.getElementById('bgShapes');
const bgUwShapes = document.getElementById('bgUwShapes');
const brandName = document.getElementById('brandName');
const brandRole = document.getElementById('brandRole');
const homeHeading = document.getElementById('homeHeading');
const homeRole = document.getElementById('homeRole');
const homeBio = document.getElementById('homeBio');
const homeGithubBtn = document.getElementById('homeGithubBtn');
const achievementsList = document.getElementById('achievementsList');
const featuredStrip = document.getElementById('featuredStrip');
const workCount = document.getElementById('workCount');
const aboutLead = document.getElementById('aboutLead');
const aboutResumeBtn = document.getElementById('aboutResumeBtn');
const aboutTimeline = document.getElementById('aboutTimeline');
const aboutSkills = document.getElementById('aboutSkills');
const contactLocation = document.getElementById('contactLocation');
const contactRows = document.getElementById('contactRows');
const contactActions = document.getElementById('contactActions');
const sgtClock = document.getElementById('sgtClock');
const sideNav = document.querySelector('.side-nav');
const brandMark = document.querySelector('.brand-mark');
const sfxToggle = document.getElementById('sfxToggle');
const sfxVolume = document.getElementById('sfxVolume');
const sfxVolVal = document.getElementById('sfxVolVal');

// ui sound effects manager with balanced audio mix and master volume
const SFX_FILES = {
  hover: { src: 'assets/sfx/hover.mp3?v=2', volume: 0.24 },
  nav: { src: 'assets/sfx/nav.ogg?v=2', volume: 0.34 },
  click: { src: 'assets/sfx/click.ogg?v=3', volume: 0.34 },
  confirm: { src: 'assets/sfx/confirm.ogg?v=2', volume: 0.38 },
  open: { src: 'assets/sfx/open.ogg?v=2', volume: 0.34 },
  close: { src: 'assets/sfx/close.ogg?v=2', volume: 0.3 },
  lightboxOpen: { src: 'assets/sfx/lightbox-open.ogg?v=2', volume: 0.28 },
  lightboxClose: { src: 'assets/sfx/lightbox-close.ogg?v=2', volume: 0.26 },
  flip: { src: 'assets/sfx/flip.ogg?v=2', volume: 0.32 },
  copy: { src: 'assets/sfx/copy.ogg?v=2', volume: 0.38 }
};
const sfxCache = {};
let sfxEnabled = true;
let sfxMasterVolume = 1;
let lastNonZeroVolume = 1;
let lastHoverSfxAt = 0;

try {
  if (window.localStorage) {
    if (localStorage.getItem('portfolio_sfx') === 'off') {
      sfxEnabled = false;
    }
    const savedVol = parseFloat(localStorage.getItem('portfolio_sfx_vol'));
    if (!isNaN(savedVol) && savedVol >= 0 && savedVol <= 1) {
      sfxMasterVolume = savedVol;
      if (savedVol > 0) {
        lastNonZeroVolume = savedVol;
      } else {
        sfxEnabled = false;
      }
    }
  }
} catch (err) {
  sfxEnabled = true;
}

// sync sound toggle button and volume slider display
function syncSfxToggleUi() {
  const effectiveVol = sfxEnabled ? sfxMasterVolume : 0;
  const pct = Math.round(effectiveVol * 100);
  if (sfxToggle) {
    sfxToggle.classList.toggle('is-muted', !sfxEnabled || effectiveVol === 0);
    sfxToggle.setAttribute('aria-pressed', sfxEnabled && effectiveVol > 0 ? 'true' : 'false');
    sfxToggle.setAttribute('aria-label', sfxEnabled && effectiveVol > 0 ? 'Sound effects on' : 'Sound effects off');
  }
  if (sfxVolume) {
    sfxVolume.value = String(pct);
    sfxVolume.style.setProperty('--vol-pct', pct + '%');
  }
  if (sfxVolVal) {
    sfxVolVal.textContent = pct + '%';
  }
}

// play a named ui sound effect safely scaled by master volume
function playSfx(name) {
  if (!sfxEnabled || sfxMasterVolume <= 0 || !SFX_FILES[name]) {
    return;
  }
  if (name === 'hover') {
    const now = Date.now();
    if (now - lastHoverSfxAt < 65) {
      return;
    }
    lastHoverSfxAt = now;
  }
  const spec = SFX_FILES[name];
  if (!sfxCache[name]) {
    const audio = new Audio(spec.src);
    audio.preload = 'auto';
    audio.volume = spec.volume;
    sfxCache[name] = audio;
  }
  const base = sfxCache[name];
  try {
    const clip = base.cloneNode();
    clip.volume = Math.max(0, Math.min(1, spec.volume * sfxMasterVolume));
    if (spec.pitchJitter) {
      clip.playbackRate = 0.95 + Math.random() * 0.11;
    }
    const p = clip.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () {});
    }
  } catch (err) {
    // ignore autoplay blocks before first user click
  }
}
const workList = document.getElementById('workList');
const workReel = document.getElementById('workReel');
const workReelTrack = document.getElementById('workReelTrack');
const workEmpty = document.getElementById('workEmpty');
const filterBar = document.getElementById('filterBar');
const sortDropdown = document.getElementById('sortDropdown');
const sortTrigger = document.getElementById('sortTrigger');
const sortCurrent = document.getElementById('sortCurrent');
const sortMenu = document.getElementById('sortMenu');
const workPreview = document.getElementById('workPreview');
const workPreviewImg = document.getElementById('workPreviewImg');
const workPreviewPlaceholder = document.getElementById('workPreviewPlaceholder');
const workPreviewTag = document.getElementById('workPreviewTag');
const workPreviewTitle = document.getElementById('workPreviewTitle');
const modalBg = document.getElementById('modalBg');
const modalCard = document.getElementById('modalCard');
const modalStatus = document.getElementById('modalStatus');
const modalCounter = document.getElementById('modalCounter');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');
const modalPrevMobile = document.getElementById('modalPrevMobile');
const modalNextMobile = document.getElementById('modalNextMobile');
const mediaLightbox = document.getElementById('mediaLightbox');
const lightboxShell = document.getElementById('lightboxShell');
const lightboxStage = document.getElementById('lightboxStage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxMobileNav = document.getElementById('lightboxMobileNav');
const lightboxPrevMobile = document.getElementById('lightboxPrevMobile');
const lightboxNextMobile = document.getElementById('lightboxNextMobile');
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

// build sharp star coordinates for svg shapes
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

// build four petal clover paths for contact view
function cloverPaths(fill) {
  const d = 'M 0,-8 C 46,-46 56,-102 0,-102 C -56,-102 -46,-46 0,-8 Z';
  return (
    '<path d="' + d + '" fill="' + fill + '"/>' +
    '<path d="' + d + '" fill="' + fill + '" transform="rotate(90)"/>' +
    '<path d="' + d + '" fill="' + fill + '" transform="rotate(180)"/>' +
    '<path d="' + d + '" fill="' + fill + '" transform="rotate(270)"/>' +
    '<circle cx="0" cy="0" r="18" fill="' + fill + '"/>'
  );
}

// wrap a shape svg string with crisp visible chromatic offset edges
function chromaShape(shapeMarkup) {
  const cyan = shapeMarkup.replace(/#ffffff/g, 'rgba(25, 230, 107, 0.72)');
  const pink = shapeMarkup.replace(/#ffffff/g, 'rgba(255, 45, 85, 0.72)');
  return (
    '<g transform="translate(-9,-4.5)">' + cyan + '</g>' +
    '<g transform="translate(9,4.5)">' + pink + '</g>' +
    shapeMarkup
  );
}

// wrap a non chroma shape with an offset shadow in the page accent so difference blend makes it look opposite
function shadowShape(shapeMarkup, color) {
  const shadow = shapeMarkup.replace(/#ffffff/g, color);
  return '<g transform="translate(11,11)" opacity="0.82">' + shadow + '</g>' + shapeMarkup;
}

// place six clean overlapping shapes per page with chroma on four and contrasting shadow on two
function getShapeMarkup(view) {
  if (view === 'home') {
    const heroBlob = '<path fill="#ffffff" d="M 0,-96 C 50,-102 98,-48 94,6 C 100,56 44,102 -8,96 C -60,102 -102,46 -94,-8 C -98,-60 -48,-90 0,-96 Z"/>';
    const smallBlob = '<path fill="#ffffff" d="M 0,-92 C 48,-96 92,-46 88,6 C 94,54 42,96 -6,92 C -58,96 -96,44 -88,-8 C -92,-58 -46,-86 0,-92 Z"/>';
    const leftBlob = '<path fill="#ffffff" d="M 0,-94 C 48,-98 94,-46 90,6 C 96,54 42,98 -8,94 C -58,98 -98,44 -90,-8 C -94,-58 -46,-88 0,-94 Z"/>';
    const bottomCircle = '<circle cx="0" cy="0" r="84" fill="#ffffff"/>';
    const midCircle = '<circle cx="0" cy="0" r="88" fill="#ffffff"/>';
    const leftRing = '<circle cx="0" cy="0" r="82" fill="none" stroke="#ffffff" stroke-width="18"/>';
    return `
      <svg class="float-shape blend-diff" data-arc="34" data-float="-14" data-spin="30" data-depth="20" style="right:2%; top:4%; width:clamp(190px, 22vw, 290px); height:clamp(190px, 22vw, 290px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${chromaShape(heroBlob)}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="-28" data-float="16" data-spin="-36" data-depth="-24" style="right:11%; top:18%; width:clamp(135px, 16vw, 200px); height:clamp(135px, 16vw, 200px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${shadowShape(midCircle, '#f4c418')}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="22" data-float="-12" data-spin="24" data-depth="14" style="right:1%; top:34%; width:clamp(95px, 11vw, 140px); height:clamp(95px, 11vw, 140px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${chromaShape(smallBlob)}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="-24" data-float="14" data-spin="40" data-depth="-18" style="right:4%; bottom:5%; width:clamp(145px, 17vw, 210px); height:clamp(145px, 17vw, 210px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${chromaShape(bottomCircle)}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="20" data-float="-10" data-spin="-28" data-depth="12" style="left:14%; top:6%; width:clamp(105px, 12vw, 155px); height:clamp(105px, 12vw, 155px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${chromaShape(leftBlob)}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="-20" data-float="12" data-spin="32" data-depth="-15" style="left:18%; bottom:6%; width:clamp(120px, 14vw, 175px); height:clamp(120px, 14vw, 175px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${shadowShape(leftRing, '#f4c418')}
        </g></g>
      </svg>
    `;
  }

  if (view === 'work') {
    const heroStar = '<polygon fill="#ffffff" points="' + starPoints(5, 106, 44) + '"/>';
    const midOct = '<polygon fill="#ffffff" points="' + polyPoints(8, 92) + '"/>';
    const fourStar = '<polygon fill="#ffffff" points="' + starPoints(4, 96, 30) + '"/>';
    const bottomHex = '<polygon fill="#ffffff" points="' + polyPoints(6, 92) + '"/>';
    const leftStar = '<polygon fill="#ffffff" points="' + starPoints(5, 96, 40) + '"/>';
    const leftOct = '<polygon fill="#ffffff" points="' + polyPoints(8, 88) + '"/>';
    return `
      <svg class="float-shape blend-diff" data-arc="36" data-float="-14" data-spin="34" data-depth="20" style="right:2%; top:5%; width:clamp(185px, 21vw, 275px); height:clamp(185px, 21vw, 275px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${chromaShape(heroStar)}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="-30" data-float="16" data-spin="-40" data-depth="-24" style="right:10%; top:20%; width:clamp(140px, 16vw, 205px); height:clamp(140px, 16vw, 205px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${shadowShape(midOct, '#e63946')}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="24" data-float="-12" data-spin="26" data-depth="14" style="right:1%; top:38%; width:clamp(100px, 11vw, 145px); height:clamp(100px, 11vw, 145px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${chromaShape(fourStar)}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="-24" data-float="14" data-spin="36" data-depth="-18" style="right:4%; bottom:6%; width:clamp(145px, 17vw, 210px); height:clamp(145px, 17vw, 210px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${chromaShape(bottomHex)}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="20" data-float="-10" data-spin="-30" data-depth="12" style="left:14%; top:6%; width:clamp(105px, 12vw, 150px); height:clamp(105px, 12vw, 150px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${chromaShape(leftStar)}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="-20" data-float="12" data-spin="28" data-depth="-15" style="left:18%; bottom:7%; width:clamp(120px, 13vw, 170px); height:clamp(120px, 13vw, 170px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${shadowShape(leftOct, '#e63946')}
        </g></g>
      </svg>
    `;
  }

  if (view === 'about') {
    const heroTrap = '<polygon fill="#ffffff" points="64,18 324,18 362,222 18,222"/>';
    const midTrap = '<polygon fill="#ffffff" points="38,16 242,16 266,164 14,164"/>';
    const bottomTrap = '<polygon fill="#ffffff" points="18,16 262,16 232,164 48,164"/>';
    const smallTrap = '<polygon fill="#ffffff" points="34,16 206,16 226,134 14,134"/>';
    const ringTrap = '<polygon fill="none" stroke="#ffffff" stroke-width="14" points="34,16 206,16 226,134 14,134"/>';
    return `
      <svg class="float-shape blend-diff" data-arc="34" data-float="-14" data-spin="0" data-depth="20" style="right:2%; top:6%; width:clamp(195px, 23vw, 295px); height:clamp(122px, 14vw, 185px);" viewBox="0 0 380 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${chromaShape(heroTrap)}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="-28" data-float="16" data-spin="0" data-depth="-24" style="right:9%; top:20%; width:clamp(155px, 18vw, 230px); height:clamp(98px, 11vw, 145px);" viewBox="0 0 280 180">
        <g class="shape-parallax"><g class="shape-inner">
          ${shadowShape(midTrap, '#08b2ff')}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="22" data-float="-12" data-spin="0" data-depth="14" style="right:2%; bottom:8%; width:clamp(170px, 20vw, 250px); height:clamp(108px, 13vw, 160px);" viewBox="0 0 280 180">
        <g class="shape-parallax"><g class="shape-inner">
          ${chromaShape(bottomTrap)}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="-22" data-float="12" data-spin="0" data-depth="-18" style="right:11%; bottom:18%; width:clamp(120px, 14vw, 175px); height:clamp(76px, 9vw, 112px);" viewBox="0 0 240 150">
        <g class="shape-parallax"><g class="shape-inner">
          ${chromaShape(smallTrap)}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="20" data-float="-10" data-spin="0" data-depth="12" style="left:14%; top:7%; width:clamp(130px, 15vw, 185px); height:clamp(82px, 9vw, 118px);" viewBox="0 0 240 150">
        <g class="shape-parallax"><g class="shape-inner">
          ${chromaShape(smallTrap)}
        </g></g>
      </svg>
      <svg class="float-shape blend-diff" data-arc="-18" data-float="12" data-spin="0" data-depth="-15" style="left:18%; bottom:7%; width:clamp(140px, 16vw, 195px); height:clamp(88px, 10vw, 124px);" viewBox="0 0 240 150">
        <g class="shape-parallax"><g class="shape-inner">
          ${shadowShape(ringTrap, '#08b2ff')}
        </g></g>
      </svg>
    `;
  }

  return `
    <svg class="float-shape blend-diff" data-arc="34" data-float="-14" data-spin="32" data-depth="20" style="right:2%; top:6%; width:clamp(185px, 21vw, 275px); height:clamp(185px, 21vw, 275px);" viewBox="-130 -130 260 260">
      <g class="shape-parallax"><g class="shape-inner">
        ${chromaShape(cloverPaths('#ffffff'))}
      </g></g>
    </svg>
    <svg class="float-shape blend-diff" data-arc="-30" data-float="16" data-spin="-38" data-depth="-24" style="right:10%; top:21%; width:clamp(140px, 16vw, 205px); height:clamp(140px, 16vw, 205px);" viewBox="-130 -130 260 260">
      <g class="shape-parallax"><g class="shape-inner">
        <g transform="rotate(45)">${shadowShape(cloverPaths('#ffffff'), '#10b981')}</g>
      </g></g>
    </svg>
    <svg class="float-shape blend-diff" data-arc="22" data-float="-12" data-spin="28" data-depth="14" style="right:3%; bottom:6%; width:clamp(150px, 17vw, 220px); height:clamp(150px, 17vw, 220px);" viewBox="-130 -130 260 260">
      <g class="shape-parallax"><g class="shape-inner">
        ${chromaShape(cloverPaths('#ffffff'))}
      </g></g>
    </svg>
    <svg class="float-shape blend-diff" data-arc="-22" data-float="12" data-spin="-30" data-depth="-18" style="right:12%; bottom:18%; width:clamp(100px, 11vw, 145px); height:clamp(100px, 11vw, 145px);" viewBox="-130 -130 260 260">
      <g class="shape-parallax"><g class="shape-inner">
        <g transform="rotate(45)">${chromaShape(cloverPaths('#ffffff'))}</g>
      </g></g>
    </svg>
    <svg class="float-shape blend-diff" data-arc="20" data-float="-10" data-spin="36" data-depth="12" style="left:14%; top:7%; width:clamp(110px, 12vw, 160px); height:clamp(110px, 12vw, 160px);" viewBox="-130 -130 260 260">
      <g class="shape-parallax"><g class="shape-inner">
        ${chromaShape(cloverPaths('#ffffff'))}
      </g></g>
    </svg>
    <svg class="float-shape blend-diff" data-arc="-18" data-float="12" data-spin="-42" data-depth="-15" style="left:18%; bottom:7%; width:clamp(120px, 14vw, 175px); height:clamp(120px, 14vw, 175px);" viewBox="-130 -130 260 260">
      <g class="shape-parallax"><g class="shape-inner">
        <g transform="rotate(45)">${shadowShape(cloverPaths('#ffffff'), '#10b981')}</g>
      </g></g>
    </svg>
  `;
}

// start gentle idle motion only after shape lands in place
function startSingleIdle(svg, index, seq) {
  if (!hasGsap || reducedMotion.matches || seq !== navSeq) {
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

// return far left and far right margin shapes shown only on ultrawide and 4k screens
function getUltrawideShapeMarkup(view) {
  if (view === 'home') {
    const leftBlob = '<path fill="#ffffff" d="M 0,-94 C 48,-98 94,-46 90,6 C 96,54 42,98 -8,94 C -58,98 -98,44 -90,-8 C -94,-58 -46,-88 0,-94 Z"/>';
    const rightRing = '<circle cx="0" cy="0" r="84" fill="none" stroke="#ffffff" stroke-width="16"/>';
    return `
      <svg class="uw-shape blend-diff" data-arc="28" data-float="-12" data-spin="44" data-depth="16" style="left:2.5%; top:24%; width:clamp(180px, 11vw, 280px); height:clamp(180px, 11vw, 280px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${shadowShape(leftBlob, '#f4c418')}
        </g></g>
      </svg>
      <svg class="uw-shape blend-diff" data-arc="-28" data-float="12" data-spin="-48" data-depth="-16" style="right:2.5%; bottom:22%; width:clamp(190px, 12vw, 300px); height:clamp(190px, 12vw, 300px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${shadowShape(rightRing, '#f4c418')}
        </g></g>
      </svg>
    `;
  }

  if (view === 'work') {
    const leftStar = '<polygon fill="#ffffff" points="' + starPoints(5, 100, 42) + '"/>';
    const rightOct = '<polygon fill="none" stroke="#ffffff" stroke-width="16" points="' + polyPoints(8, 86) + '"/>';
    return `
      <svg class="uw-shape blend-diff" data-arc="28" data-float="-12" data-spin="46" data-depth="16" style="left:2.5%; top:24%; width:clamp(180px, 11vw, 280px); height:clamp(180px, 11vw, 280px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${shadowShape(leftStar, '#e63946')}
        </g></g>
      </svg>
      <svg class="uw-shape blend-diff" data-arc="-28" data-float="12" data-spin="-50" data-depth="-16" style="right:2.5%; bottom:22%; width:clamp(190px, 12vw, 290px); height:clamp(190px, 12vw, 290px);" viewBox="-120 -120 240 240">
        <g class="shape-parallax"><g class="shape-inner">
          ${shadowShape(rightOct, '#e63946')}
        </g></g>
      </svg>
    `;
  }

  if (view === 'about') {
    const leftTrap = '<polygon fill="#ffffff" points="38,16 242,16 266,164 14,164"/>';
    const rightTrap = '<polygon fill="none" stroke="#ffffff" stroke-width="16" points="18,16 262,16 232,164 48,164"/>';
    return `
      <svg class="uw-shape blend-diff" data-arc="28" data-float="-12" data-spin="0" data-depth="16" style="left:2.5%; top:28%; width:clamp(190px, 12vw, 290px); height:clamp(120px, 8vw, 185px);" viewBox="0 0 280 180">
        <g class="shape-parallax"><g class="shape-inner">
          ${shadowShape(leftTrap, '#08b2ff')}
        </g></g>
      </svg>
      <svg class="uw-shape blend-diff" data-arc="-28" data-float="12" data-spin="0" data-depth="-16" style="right:2.5%; bottom:24%; width:clamp(200px, 12vw, 300px); height:clamp(126px, 8vw, 190px);" viewBox="0 0 280 180">
        <g class="shape-parallax"><g class="shape-inner">
          ${shadowShape(rightTrap, '#08b2ff')}
        </g></g>
      </svg>
    `;
  }

  return `
    <svg class="uw-shape blend-diff" data-arc="28" data-float="-12" data-spin="46" data-depth="16" style="left:2.5%; top:24%; width:clamp(180px, 11vw, 280px); height:clamp(180px, 11vw, 280px);" viewBox="-130 -130 260 260">
      <g class="shape-parallax"><g class="shape-inner">
        ${shadowShape(cloverPaths('#ffffff'), '#10b981')}
      </g></g>
    </svg>
    <svg class="uw-shape blend-diff" data-arc="-28" data-float="12" data-spin="-50" data-depth="-16" style="right:2.5%; bottom:22%; width:clamp(190px, 12vw, 290px); height:clamp(190px, 12vw, 290px);" viewBox="-130 -130 260 260">
      <g class="shape-parallax"><g class="shape-inner">
        <g transform="rotate(45)">${shadowShape(cloverPaths('#ffffff'), '#10b981')}</g>
      </g></g>
    </svg>
  `;
}

// animate a layer of background shapes in menu sequence direction with spam safe reversal
function animateShapeLayer(container, selector, markup, isInitial, seq, fastMode, direction, onAllSettled) {
  if (!container) {
    return;
  }

  if (!hasGsap || reducedMotion.matches) {
    container.innerHTML = markup;
    if (onAllSettled) {
      onAllSettled();
    }
    return;
  }

  const staleExiting = Array.from(container.querySelectorAll(selector + '.is-exiting'));
  staleExiting.forEach(function (el) {
    gsap.killTweensOf(el);
    el.remove();
  });

  const activeShapes = Array.from(container.querySelectorAll(selector));
  const dir = direction === -1 ? -1 : 1;
  const exitDur = fastMode ? 0.2 : 0.5;
  const enterDur = fastMode ? 0.38 : 0.72;
  const enterDelayBase = fastMode ? 0.02 : 0.04;

  if (!isInitial && activeShapes.length > 0) {
    activeShapes.forEach(function (el, index) {
      el.classList.add('is-exiting');
      const inner = el.querySelector('.shape-inner');
      if (inner) {
        gsap.killTweensOf(inner);
      }
      gsap.killTweensOf(el);

      const arc = parseFloat(el.dataset.arc || '28');
      const rect = el.getBoundingClientRect();
      const curY = parseFloat(gsap.getProperty(el, 'y')) || 0;
      const exitDelta = dir === 1
        ? Math.max(240, window.innerHeight - rect.top + 48)
        : -Math.max(240, rect.bottom + 48);
      const exitDelay = fastMode ? 0 : (index % 3) * 0.03;

      gsap.to(el, {
        y: curY + exitDelta,
        rotation: (arc > 0 ? 16 : -16) * dir,
        autoAlpha: 0,
        duration: exitDur,
        delay: exitDelay,
        ease: 'power3.inOut',
        onComplete: function () {
          if (el.parentNode) {
            el.remove();
          }
        }
      });
      gsap.to(el, {
        x: arc * dir,
        duration: exitDur,
        delay: exitDelay,
        ease: 'sine.inOut'
      });
    });
  } else {
    container.innerHTML = '';
  }

  const temp = document.createElement('div');
  temp.innerHTML = markup;
  const newShapes = Array.from(temp.children);
  let settledCount = 0;

  newShapes.forEach(function (svg, index) {
    container.appendChild(svg);

    if (isInitial) {
      gsap.fromTo(
        svg,
        { y: -36, autoAlpha: 0, scale: 0.94 },
        {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.65,
          delay: (index % 3) * 0.06,
          ease: 'power3.out',
          onComplete: function () {
            gsap.set(svg, { clearProps: 'opacity,visibility' });
            settledCount += 1;
            if (settledCount === newShapes.length && onAllSettled) {
              onAllSettled();
            }
            startSingleIdle(svg, index, seq);
          }
        }
      );
      return;
    }

    const arc = parseFloat(svg.dataset.arc || '28');
    const rect = svg.getBoundingClientRect();
    const startY = dir === 1
      ? -(Math.max(180, rect.bottom + 48))
      : Math.max(180, window.innerHeight - rect.top + 48);
    const enterDelay = enterDelayBase + (index % 3) * (fastMode ? 0.02 : 0.045);

    gsap.set(svg, {
      x: -arc * dir,
      y: startY,
      rotation: (arc > 0 ? -14 : 14) * dir,
      scale: 0.94,
      autoAlpha: 0
    });

    gsap.to(svg, {
      y: 0,
      rotation: 0,
      scale: 1,
      autoAlpha: 1,
      duration: enterDur,
      delay: enterDelay,
      ease: 'power3.inOut',
      onComplete: function () {
        gsap.set(svg, { clearProps: 'opacity,visibility' });
        settledCount += 1;
        if (settledCount === newShapes.length && onAllSettled) {
          onAllSettled();
        }
        startSingleIdle(svg, index, seq);
      }
    });

    gsap.to(svg, {
      x: 0,
      duration: enterDur,
      delay: enterDelay,
      ease: 'sine.inOut'
    });
  });
}

// spam proof directional shape transition for main shapes and ultrawide margin shapes
function transitionBgShapes(nextView, isInitial, seq, fastMode, direction) {
  isTransitioning = true;

  animateShapeLayer(
    bgUwShapes,
    '.uw-shape',
    getUltrawideShapeMarkup(nextView),
    isInitial,
    seq,
    fastMode,
    direction,
    null
  );

  animateShapeLayer(
    bgShapes,
    '.float-shape',
    getShapeMarkup(nextView),
    isInitial,
    seq,
    fastMode,
    direction,
    function () {
      if (seq === navSeq) {
        isTransitioning = false;
      }
    }
  );
}

// read hash route and fall back to home
function getViewFromHash() {
  const clean = window.location.hash.replace('#', '').trim().toLowerCase();
  return VALID_VIEWS.includes(clean) ? clean : 'home';
}

// blur active nav button when switching views so no stray focus box lingers
function clearNavFocus() {
  const active = document.activeElement;
  if (active && (active.classList.contains('nav-item') || active.classList.contains('brand-mark'))) {
    active.blur();
  }
}

// animate subtle per page left menu mood without moving the sidebar anchor
function animateMenuMood(view, isInitial) {
  if (!hasGsap || reducedMotion.matches) {
    return;
  }

  if (compactLayout.matches) {
    if (sideNav) { gsap.set(sideNav, { clearProps: 'transform' }); }
    if (brandMark) { gsap.set(brandMark, { clearProps: 'transform' }); }
    return;
  }

  const navAngles = { home: -2.2, work: -3.2, about: -0.8, contact: -1.4 };
  const brandAngles = { home: -1.5, work: -2.2, about: -0.6, contact: -0.8 };
  const dur = isInitial ? 0 : 0.36;

  if (sideNav) {
    gsap.to(sideNav, {
      rotation: navAngles[view] !== undefined ? navAngles[view] : -3,
      duration: dur,
      ease: 'power2.out'
    });
  }

  if (brandMark) {
    gsap.to(brandMark, {
      rotation: brandAngles[view] !== undefined ? brandAngles[view] : -2,
      duration: dur,
      ease: 'power2.out'
    });
  }
}

// keep live local time updated on the contact view
function updateSgtClock() {
  if (!sgtClock) {
    return;
  }
  const tz = PROFILE.timezone || 'Asia/Singapore';
  const label = PROFILE.timezoneLabel || 'SGT';
  try {
    const formatter = new Intl.DateTimeFormat('en-SG', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
    sgtClock.textContent = formatter.format(new Date()) + ' ' + label;
  } catch (err) {
    sgtClock.textContent = label;
  }
}

// run the dramatic one second opening sequence on page load
function runOpeningEntrance(activeSection, view) {
  if (!hasGsap || reducedMotion.matches) {
    return;
  }

  const bgPlane = document.getElementById('bgPlane');
  const brandRow = document.querySelector('.brand-row');
  const navItems = Array.from(document.querySelectorAll('.nav-item'));

  // slice the diagonal background plane open across the screen
  if (bgPlane) {
    const targetClip = getComputedStyle(bgPlane).clipPath;
    gsap.fromTo(
      bgPlane,
      { clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)' },
      {
        clipPath: targetClip && targetClip !== 'none' ? targetClip : 'polygon(56% 0%, 100% 0%, 100% 100%, 30% 100%)',
        duration: 0.56,
        ease: 'power4.out',
        clearProps: 'clipPath'
      }
    );
  }

  // snap brand badge and nav menu in from the left with sharp game menu energy
  if (brandRow) {
    gsap.fromTo(
      brandRow,
      { x: -56, autoAlpha: 0, scale: 0.92 },
      {
        x: 0,
        autoAlpha: 1,
        scale: 1,
        duration: 0.46,
        delay: 0.16,
        ease: 'back.out(1.3)',
        clearProps: 'transform,opacity,visibility'
      }
    );
  }

  gsap.fromTo(
    navItems,
    { x: -64, autoAlpha: 0, skewX: -12 },
    {
      x: 0,
      autoAlpha: 1,
      skewX: 0,
      duration: 0.44,
      delay: 0.22,
      stagger: 0.055,
      ease: 'power4.out',
      clearProps: 'transform,opacity,visibility'
    }
  );

  if (activeSection) {
    if (view === 'home') {
      const heroName = activeSection.querySelector('.hero-name');
      const heroRest = Array.from(activeSection.querySelectorAll('.hero-role, .hero-bio, .hero-actions, .featured-head'));
      const tiles = Array.from(activeSection.querySelectorAll('.featured-tile'));

      if (heroName) {
        gsap.fromTo(
          heroName,
          { x: 48, autoAlpha: 0, skewX: -10, scale: 0.94 },
          {
            x: 0,
            autoAlpha: 1,
            skewX: 0,
            scale: 1,
            duration: 0.46,
            delay: 0.28,
            ease: 'power4.out',
            clearProps: 'transform,opacity,visibility'
          }
        );
      }

      if (heroRest.length > 0) {
        gsap.fromTo(
          heroRest,
          { x: 32, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.38,
            delay: 0.38,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility'
          }
        );
      }

      if (tiles.length > 0) {
        gsap.fromTo(
          tiles,
          { y: 32, autoAlpha: 0, scale: 0.9 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.42,
            delay: 0.56,
            stagger: 0.075,
            ease: 'back.out(1.35)',
            clearProps: 'transform,opacity,visibility'
          }
        );
      }
    } else {
      gsap.delayedCall(0.24, function () {
        animateViewEntrance(view, activeSection, false, 1);
      });
    }
  }
}

// run a distinct signature entrance animation for each view
function animateViewEntrance(view, section, fastMode, direction) {
  if (!section || !hasGsap || reducedMotion.matches) {
    return;
  }

  const durScale = fastMode ? 0.62 : 1;

  if (view === 'home') {
    const heroParts = Array.from(section.querySelectorAll('.hero-name, .hero-role, .hero-bio, .hero-actions, .featured-head'));
    const tiles = Array.from(section.querySelectorAll('.featured-tile'));
    gsap.killTweensOf(heroParts.concat(tiles));

    gsap.fromTo(
      heroParts,
      { autoAlpha: 0, x: -24, y: 12 * direction },
      {
        autoAlpha: 1,
        x: 0,
        y: 0,
        duration: 0.34 * durScale,
        stagger: 0.04 * durScale,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility'
      }
    );

    if (tiles.length > 0) {
      gsap.fromTo(
        tiles,
        { autoAlpha: 0, y: 24 * direction, scale: 0.94 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.36 * durScale,
          delay: 0.1 * durScale,
          stagger: 0.055 * durScale,
          ease: 'back.out(1.25)',
          clearProps: 'transform,opacity,visibility'
        }
      );
    }
    return;
  }

  if (view === 'work') {
    const panel = section.querySelector('.panel-work');
    if (panel) {
      gsap.killTweensOf(panel);
      gsap.fromTo(
        panel,
        {
          autoAlpha: 0,
          x: fastMode ? 28 : 54,
          y: (fastMode ? 8 : 14) * direction,
          skewX: fastMode ? -4 : -8,
          scale: 0.96
        },
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          skewX: 0,
          scale: 1,
          duration: 0.34 * durScale,
          ease: 'power4.out',
          clearProps: 'transform,opacity,visibility'
        }
      );
    }
    animateWorkRows(Array.from(workList.querySelectorAll('.work-row')), fastMode, fastMode ? 0.04 : 0.08);
    return;
  }

  if (view === 'about') {
    const panel = section.querySelector('.panel-about');
    const items = Array.from(section.querySelectorAll('.about-lead, .tl-item, .skill-group'));
    gsap.killTweensOf(panel ? [panel].concat(items) : items);

    if (panel) {
      gsap.fromTo(
        panel,
        { autoAlpha: 0, y: 28 * direction, scale: 0.985 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.38 * durScale,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility'
        }
      );
    }
    if (items.length > 0) {
      gsap.fromTo(
        items,
        { autoAlpha: 0, y: 14 * direction },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.3 * durScale,
          delay: 0.06 * durScale,
          stagger: 0.038 * durScale,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility'
        }
      );
    }
    return;
  }

  if (view === 'contact') {
    const panel = section.querySelector('.panel-contact');
    const cards = Array.from(section.querySelectorAll('.contact-row, .contact-links .game-btn'));
    gsap.killTweensOf(panel ? [panel].concat(cards) : cards);

    if (panel) {
      gsap.fromTo(
        panel,
        { autoAlpha: 0, y: 26 * direction, scale: 0.91 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.4 * durScale,
          ease: 'back.out(1.4)',
          clearProps: 'transform,opacity,visibility'
        }
      );
    }
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { autoAlpha: 0, y: 14, scale: 0.96 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.28 * durScale,
          delay: 0.08 * durScale,
          stagger: 0.045 * durScale,
          ease: 'back.out(1.2)',
          clearProps: 'transform,opacity,visibility'
        }
      );
    }
  }
}

// switch view with per page entrance choreography and spam safe acceleration
function switchView(nextView, isInitial, silentSfx) {
  if (!VALID_VIEWS.includes(nextView)) {
    nextView = 'home';
  }
  if (nextView === currentView && !isInitial) {
    return;
  }

  navSeq += 1;
  const seq = navSeq;
  const fastMode = isTransitioning && !isInitial;
  const prevIdx = currentView ? VALID_VIEWS.indexOf(currentView) : -1;
  const nextIdx = VALID_VIEWS.indexOf(nextView);
  const direction = prevIdx >= 0 && nextIdx < prevIdx ? -1 : 1;

  currentView = nextView;
  document.body.setAttribute('data-view', nextView);

  let activeSection = null;
  document.querySelectorAll('.view').forEach(function (section) {
    if (hasGsap) {
      gsap.killTweensOf(section);
    }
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

  transitionBgShapes(nextView, isInitial, seq, fastMode, direction);
  animateMenuMood(nextView, isInitial);
  hideWorkPreview();
  closeSortMenu(false);

  if (isInitial) {
    runOpeningEntrance(activeSection, nextView);
    return;
  }

  animateViewEntrance(nextView, activeSection, fastMode, direction);

  if (!isInitial && !silentSfx) {
    playSfx('nav');
  }

  window.scrollTo({ top: 0, behavior: 'auto' });
}

// return only projects that are not hidden
function getVisibleProjects() {
  return ALL_PROJECTS.filter(function (project) {
    return project.visible !== false;
  });
}

// render profile info on the sidebar and home view from data file
function renderProfileAndHome() {
  if (PROFILE.pageTitle) {
    document.title = PROFILE.pageTitle;
  }
  if (brandName && PROFILE.name) {
    brandName.textContent = PROFILE.name;
  }
  if (brandRole && PROFILE.brandRole) {
    brandRole.textContent = PROFILE.brandRole;
  }
  if (homeHeading && PROFILE.name) {
    homeHeading.textContent = PROFILE.name;
  }
  if (homeRole && PROFILE.role) {
    homeRole.textContent = PROFILE.role;
  }
  if (homeBio && PROFILE.bio) {
    homeBio.textContent = PROFILE.bio;
  }
  if (homeGithubBtn && CONTACT.github) {
    homeGithubBtn.href = CONTACT.github;
  }
  if (achievementsList) {
    achievementsList.innerHTML = '';
    (PROFILE.achievements || []).forEach(function (item) {
      const li = document.createElement('li');
      li.textContent = item;
      achievementsList.appendChild(li);
    });
  }
}

// render category filter buttons from data file
function renderFilters() {
  if (!filterBar) {
    return;
  }
  filterBar.innerHTML = '';
  FILTERS.forEach(function (item) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-btn' + (item.id === currentFilter ? ' active' : '');
    btn.dataset.filter = item.id;
    btn.setAttribute('aria-pressed', item.id === currentFilter ? 'true' : 'false');
    const span = document.createElement('span');
    span.className = 'btn-label';
    span.textContent = item.label;
    btn.appendChild(span);
    filterBar.appendChild(btn);
  });
}

// render about timeline rail and skill tags from data file
function renderAbout() {
  if (aboutLead && PROFILE.aboutLead) {
    aboutLead.textContent = PROFILE.aboutLead;
  }
  if (aboutResumeBtn && CONTACT.resumePdf) {
    aboutResumeBtn.href = CONTACT.resumePdf;
  }

  if (aboutTimeline) {
    aboutTimeline.innerHTML = '';
    (ABOUT.timeline || []).forEach(function (entry) {
      if (entry.visible === false) {
        return;
      }
      const article = document.createElement('article');
      article.className = 'tl-item' + (entry.current ? ' tl-current' : '');

      const year = document.createElement('div');
      year.className = 'tl-year';
      year.textContent = entry.year || '';

      const title = document.createElement('h3');
      title.className = 'tl-title';
      title.textContent = entry.title || '';

      const desc = document.createElement('p');
      desc.className = 'tl-desc';
      desc.textContent = entry.description || '';

      article.appendChild(year);
      article.appendChild(title);
      article.appendChild(desc);

      if (entry.distinctions) {
        const dist = document.createElement('p');
        dist.className = 'tl-distinctions';
        dist.textContent = entry.distinctions;
        article.appendChild(dist);
      }

      aboutTimeline.appendChild(article);
    });
  }

  if (aboutSkills) {
    aboutSkills.innerHTML = '';
    const kicker = document.createElement('div');
    kicker.className = 'section-kicker';
    kicker.textContent = 'Core Stack';
    aboutSkills.appendChild(kicker);

    (ABOUT.skills || []).forEach(function (skillGroup) {
      if (skillGroup.visible === false) {
        return;
      }
      const box = document.createElement('div');
      box.className = 'skill-group';

      const heading = document.createElement('h3');
      heading.textContent = skillGroup.group || '';
      box.appendChild(heading);

      const list = document.createElement('ul');
      list.className = 'skill-tags';
      (skillGroup.items || []).forEach(function (tag) {
        const li = document.createElement('li');
        li.textContent = tag;
        list.appendChild(li);
      });

      box.appendChild(list);
      aboutSkills.appendChild(box);
    });
  }
}

// render contact details copy rows and profile links from data file
function renderContact() {
  if (contactLocation && PROFILE.location) {
    contactLocation.textContent = PROFILE.location;
  }

  if (contactRows) {
    contactRows.innerHTML = '';
    const channels = [];
    if (CONTACT.email) {
      channels.push({ label: 'Email', value: CONTACT.email, href: 'mailto:' + CONTACT.email });
    }
    if (CONTACT.phone) {
      const cleanPhone = CONTACT.phone.replace(/\s+/g, '');
      channels.push({ label: 'Phone', value: CONTACT.phone, href: 'tel:' + cleanPhone });
    }

    channels.forEach(function (ch) {
      const row = document.createElement('div');
      row.className = 'contact-row';

      const label = document.createElement('span');
      label.className = 'contact-label';
      label.textContent = ch.label;

      const link = document.createElement('a');
      link.className = 'contact-value';
      link.href = ch.href;
      link.textContent = ch.value;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-btn';
      btn.dataset.copy = ch.value;
      btn.dataset.label = ch.label;

      const btnLabel = document.createElement('span');
      btnLabel.className = 'btn-label';
      btnLabel.textContent = 'Copy';
      btn.appendChild(btnLabel);

      btn.addEventListener('click', function () {
        copyText(ch.value, ch.label);
      });

      row.appendChild(label);
      row.appendChild(link);
      row.appendChild(btn);
      contactRows.appendChild(row);
    });
  }

  if (contactActions) {
    contactActions.innerHTML = '';
    const links = [
      { label: 'GitHub', url: CONTACT.github, primary: true },
      { label: 'LinkedIn', url: CONTACT.linkedin, primary: false },
      { label: 'Resume PDF', url: CONTACT.resumePdf, primary: false }
    ];

    links.forEach(function (item) {
      if (!item.url) {
        return;
      }
      const a = document.createElement('a');
      a.className = 'game-btn ' + (item.primary ? 'primary' : 'secondary');
      a.href = item.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';

      const span = document.createElement('span');
      span.className = 'btn-label';
      span.textContent = item.label;
      a.appendChild(span);
      contactActions.appendChild(a);
    });
  }
}

// switch to work tab and open the chosen project modal immediately together
function openProjectInWork(project) {
  if (currentFilter !== 'all') {
    currentFilter = 'all';
    renderFilters();
    renderWorkList(false);
  }

  if (currentView !== 'work') {
    switchView('work', false, true);
    if (window.location.hash !== '#work') {
      window.location.hash = '#work';
    }
  }

  const matchingRow = workList.querySelector('[data-project-id="' + project.id + '"]');
  openModal(project, matchingRow || null);
}

// damped marquee physics with flick momentum and wheel scrolling for the work reel
let reelOffset = 0;
let reelHalfWidth = 0;
let reelSpeed = 48;
let reelFling = 0;
let reelHovered = false;
let reelDragging = false;
let reelDragMoved = false;
let reelDragStartX = 0;
let reelDragStartOffset = 0;
let reelLastX = 0;
let reelLastTime = 0;

function wrapReelOffset() {
  if (reelHalfWidth <= 0) {
    return;
  }
  while (reelOffset <= -reelHalfWidth) {
    reelOffset += reelHalfWidth;
  }
  while (reelOffset > 0) {
    reelOffset -= reelHalfWidth;
  }
}

function tickWorkReel(time, deltaTime) {
  if (!workReelTrack || currentView !== 'work' || reducedMotion.matches) {
    return;
  }
  if (reelHalfWidth <= 0) {
    reelHalfWidth = workReelTrack.scrollWidth / 2;
  }
  if (reelHalfWidth <= 0) {
    return;
  }
  if (!reelDragging) {
    const dt = Math.min(50, deltaTime || 16.6) / 1000;
    if (Math.abs(reelFling) > 4) {
      reelOffset += reelFling * dt;
      reelFling *= Math.pow(0.91, dt * 60);
      wrapReelOffset();
    } else {
      reelFling = 0;
      const targetSpeed = reelHovered ? 0 : 48;
      reelSpeed += (targetSpeed - reelSpeed) * 0.2;
      if (Math.abs(reelSpeed) > 0.1) {
        reelOffset -= reelSpeed * dt;
        wrapReelOffset();
      }
    }
  }
  workReelTrack.style.transform = 'translate3d(' + reelOffset.toFixed(2) + 'px, 0, 0)';
}

if (hasGsap) {
  gsap.ticker.add(tickWorkReel);
}

// show subtle loading state on images until they finish loading
function bindMediaLoading(mediaEl, containerEl) {
  if (!mediaEl || !containerEl) {
    return;
  }
  if (mediaEl.tagName === 'IMG' && mediaEl.complete && mediaEl.naturalWidth > 0) {
    containerEl.classList.remove('is-loading');
    return;
  }
  containerEl.classList.add('is-loading');
  let settled = false;
  function finishLoad() {
    if (settled) {
      return;
    }
    settled = true;
    containerEl.classList.remove('is-loading');
  }
  mediaEl.addEventListener('load', finishLoad, { once: true });
  mediaEl.addEventListener('error', finishLoad, { once: true });
  if (mediaEl.tagName === 'IFRAME') {
    setTimeout(finishLoad, 2600);
  }
}

// render looping draggable preview reel showing all projects with thumbnails
function renderWorkReel() {
  if (!workReelTrack) {
    return;
  }
  workReelTrack.innerHTML = '';

  const allWithThumbs = getVisibleProjects()
    .filter(function (p) { return Boolean(p.thumb); })
    .sort(function (a, b) { return (b.relevance || 0) - (a.relevance || 0); });

  const looped = allWithThumbs.concat(allWithThumbs);
  looped.forEach(function (project, idx) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'reel-card';
    if (idx >= allWithThumbs.length) {
      card.setAttribute('tabindex', '-1');
      card.setAttribute('aria-hidden', 'true');
    } else {
      card.setAttribute('aria-label', 'Preview ' + project.title);
    }
    card.innerHTML = `
      <img class="reel-thumb" src="${project.thumb}" alt="" draggable="false" loading="lazy">
      <span class="reel-cap">
        <span class="reel-title">${project.title}</span>
      </span>
    `;
    card.addEventListener('click', function (event) {
      if (reelDragMoved) {
        event.preventDefault();
        return;
      }
      const matchingRow = workList.querySelector('[data-project-id="' + project.id + '"]');
      openModal(project, matchingRow || card, allWithThumbs);
    });
    bindMediaLoading(card.querySelector('.reel-thumb'), card);
    workReelTrack.appendChild(card);
  });

  reelOffset = 0;
  reelHalfWidth = 0;
}

// wire hover braking wheel scrolling and flick momentum drag on the work reel
if (workReel) {
  workReel.addEventListener('mouseenter', function () {
    reelHovered = true;
  });
  workReel.addEventListener('mouseleave', function () {
    reelHovered = false;
  });
  workReel.addEventListener('focusin', function () {
    reelHovered = true;
  });
  workReel.addEventListener('focusout', function (event) {
    if (!workReel.contains(event.relatedTarget)) {
      reelHovered = false;
    }
  });

  workReel.addEventListener('wheel', function (event) {
    if (reducedMotion.matches) {
      return;
    }
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (Math.abs(delta) < 1) {
      return;
    }
    event.preventDefault();
    if (reelHalfWidth <= 0 && workReelTrack) {
      reelHalfWidth = workReelTrack.scrollWidth / 2;
    }
    reelFling = Math.max(-1800, Math.min(1800, reelFling - delta * 6.5));
  }, { passive: false });

  workReel.addEventListener('pointerdown', function (event) {
    if (event.button !== 0 || reducedMotion.matches) {
      return;
    }
    if (reelHalfWidth <= 0 && workReelTrack) {
      reelHalfWidth = workReelTrack.scrollWidth / 2;
    }
    reelDragging = true;
    reelDragMoved = false;
    reelSpeed = 0;
    reelFling = 0;
    reelDragStartX = event.clientX;
    reelDragStartOffset = reelOffset;
    reelLastX = event.clientX;
    reelLastTime = performance.now();
    workReel.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', function (event) {
    if (!reelDragging) {
      return;
    }
    const now = performance.now();
    const dt = Math.max(8, now - reelLastTime) / 1000;
    const stepX = event.clientX - reelLastX;
    const instVel = stepX / dt;
    reelFling = reelFling * 0.45 + instVel * 0.55;
    reelLastX = event.clientX;
    reelLastTime = now;

    const dx = event.clientX - reelDragStartX;
    if (Math.abs(dx) > 6) {
      reelDragMoved = true;
    }
    reelOffset = reelDragStartOffset + dx;
    wrapReelOffset();
    if (workReelTrack) {
      workReelTrack.style.transform = 'translate3d(' + reelOffset.toFixed(2) + 'px, 0, 0)';
    }
  });

  function endReelDrag() {
    if (!reelDragging) {
      return;
    }
    reelDragging = false;
    workReel.classList.remove('is-dragging');
    if (performance.now() - reelLastTime > 80) {
      reelFling = 0;
    } else {
      reelFling = Math.max(-2200, Math.min(2200, reelFling));
    }
    setTimeout(function () {
      reelDragMoved = false;
    }, 30);
  }

  window.addEventListener('pointerup', endReelDrag);
  window.addEventListener('pointercancel', endReelDrag);
}

// render three image only featured project tiles with hover reveal
function renderFeaturedStrip() {
  if (!featuredStrip) {
    return;
  }
  featuredStrip.innerHTML = '';

  const featured = getVisibleProjects().filter(function (project) {
    return project.featured === true;
  }).slice(0, 3);

  featured.forEach(function (project) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'featured-tile';
    tile.setAttribute('aria-label', project.title + ' ' + (project.featuredTag || project.status));
    tile.innerHTML = `
      <img class="featured-thumb" src="${project.thumb || ''}" alt="${project.title} preview" width="320" height="180">
      <span class="featured-overlay">
        <span class="featured-tag">${project.featuredTag || project.status}</span>
        <span class="featured-title">${project.title}</span>
      </span>
    `;
    tile.addEventListener('mouseenter', function () {
      playSfx('hover');
    });
    tile.addEventListener('click', function () {
      openProjectInWork(project);
    });
    attachSubtleTilt(tile, 3.2, 800);
    bindMediaLoading(tile.querySelector('.featured-thumb'), tile);
    featuredStrip.appendChild(tile);
  });
}

// show desktop hover preview card beside hovered row with bottom right fallback
function showWorkPreview(project, rowEl) {
  if (!workPreview || !supportsHover.matches || compactLayout.matches || !modalBg.hidden) {
    return;
  }

  const src = project.thumb || '';
  const metaTag = [project.year, project.team].filter(Boolean).join(' · ');

  workPreviewTag.textContent = metaTag || project.featuredTag || '';
  workPreviewTitle.textContent = project.title;

  if (src) {
    workPreviewImg.src = src;
    workPreviewImg.alt = project.title + ' preview';
    workPreviewImg.style.display = 'block';
    workPreviewPlaceholder.style.display = 'none';
  } else {
    workPreviewImg.style.display = 'none';
    workPreviewPlaceholder.textContent = project.stack;
    workPreviewPlaceholder.style.display = 'flex';
  }

  const wasHidden = workPreview.hidden;
  workPreview.hidden = false;

  const panelWork = document.querySelector('.panel-work');
  const panelRight = panelWork ? panelWork.getBoundingClientRect().right : 0;
  const sideLeft = panelRight + 14;
  const availRight = document.documentElement.clientWidth - sideLeft - 14;
  const fitsBeside = panelWork && availRight >= 196;

  if (fitsBeside && rowEl) {
    workPreview.classList.remove('dock-corner');
    const cardW = Math.min(300, Math.floor(availRight));
    workPreview.style.width = cardW + 'px';
    workPreview.style.left = Math.round(sideLeft) + 'px';

    const previewH = workPreview.offsetHeight || 200;
    const rowRect = rowEl.getBoundingClientRect();
    const rawTop = rowRect.top + (rowRect.height - previewH) / 2;
    const clampedTop = Math.max(16, Math.min(window.innerHeight - previewH - 16, rawTop));

    if (wasHidden || !hasGsap || reducedMotion.matches) {
      workPreview.style.top = Math.round(clampedTop) + 'px';
    } else {
      gsap.to(workPreview, {
        top: Math.round(clampedTop),
        duration: 0.22,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }
  } else {
    workPreview.classList.add('dock-corner');
    workPreview.style.width = '';
    workPreview.style.left = '';
    workPreview.style.top = '';
  }

  if (wasHidden && hasGsap && !reducedMotion.matches) {
    gsap.killTweensOf(workPreview, 'opacity,scale');
    gsap.fromTo(
      workPreview,
      { autoAlpha: 0, scale: 0.95 },
      { autoAlpha: 1, scale: 1, duration: 0.18, ease: 'power2.out', clearProps: 'opacity,visibility,scale' }
    );
  }
}

// hide desktop hover preview card cleanly
function hideWorkPreview() {
  if (!workPreview || workPreview.hidden) {
    return;
  }
  workPreview.hidden = true;
}

// shift background shapes smoothly at different depths
function applyShapeParallax(nx, ny, dur) {
  if (!hasGsap || reducedMotion.matches) {
    return;
  }
  document.querySelectorAll('.float-shape, .uw-shape').forEach(function (svg) {
    const layer = svg.querySelector('.shape-parallax');
    if (!layer) {
      return;
    }
    const depth = parseFloat(svg.dataset.depth || '14');
    gsap.to(layer, {
      x: nx * depth,
      y: ny * depth,
      duration: dur,
      ease: 'power2.out',
      overwrite: 'auto'
    });
  });
}

// smooth damped mouse parallax for background shapes with zero entry jolt
let parallaxTargetX = 0;
let parallaxTargetY = 0;
let parallaxCurX = 0;
let parallaxCurY = 0;
let parallaxActive = false;

function tickShapeParallax() {
  if (!parallaxActive || reducedMotion.matches) {
    return;
  }
  const dx = parallaxTargetX - parallaxCurX;
  const dy = parallaxTargetY - parallaxCurY;
  if (Math.abs(dx) < 0.0008 && Math.abs(dy) < 0.0008) {
    parallaxActive = false;
    return;
  }
  parallaxCurX += dx * 0.065;
  parallaxCurY += dy * 0.065;

  document.querySelectorAll('.float-shape, .uw-shape').forEach(function (svg) {
    const layer = svg.querySelector('.shape-parallax');
    if (!layer) {
      return;
    }
    const depth = parseFloat(svg.dataset.depth || '14');
    gsap.set(layer, {
      x: parallaxCurX * depth,
      y: parallaxCurY * depth
    });
  });
}

if (hasGsap) {
  gsap.ticker.add(tickShapeParallax);
}

// desktop mouse parallax for background shapes
function handleMouseParallax(event) {
  if (!supportsHover.matches || !hasGsap || reducedMotion.matches) {
    return;
  }
  parallaxTargetX = (event.clientX / window.innerWidth) * 2 - 1;
  parallaxTargetY = (event.clientY / window.innerHeight) * 2 - 1;
  parallaxActive = true;
}

// gentle mobile tilt parallax without permission popups and scroll fallback
function initMobileParallax() {
  if (supportsHover.matches || reducedMotion.matches || !hasGsap) {
    return;
  }

  const canListenTilt = typeof window.DeviceOrientationEvent !== 'undefined' &&
    typeof window.DeviceOrientationEvent.requestPermission !== 'function';

  if (canListenTilt) {
    window.addEventListener('deviceorientation', function (event) {
      if (event.gamma === null || event.beta === null) {
        return;
      }
      hasTiltSensor = true;
      const nx = Math.max(-1, Math.min(1, event.gamma / 30));
      const ny = Math.max(-1, Math.min(1, (event.beta - 45) / 30));
      applyShapeParallax(nx * 0.75, ny * 0.75, 0.5);
    }, { passive: true });
  }

  window.addEventListener('scroll', function () {
    if (hasTiltSensor) {
      return;
    }
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = (window.scrollY / maxScroll) * 2 - 1;
    applyShapeParallax(0, progress * 0.65, 0.6);
  }, { passive: true });
}

// add very subtle damped desktop 3d tilt with gentle ramp in on mouse entry
function attachSubtleTilt(el, maxDeg, perspective) {
  if (!el || !hasGsap || !supportsHover.matches || reducedMotion.matches) {
    return;
  }
  let targetRX = 0;
  let targetRY = 0;
  let curRX = 0;
  let curRY = 0;
  let hovering = false;
  let ticking = false;

  function stepTilt() {
    if (!ticking) {
      return;
    }
    const factor = hovering ? 0.075 : 0.09;
    curRX += (targetRX - curRX) * factor;
    curRY += (targetRY - curRY) * factor;

    if (!hovering && Math.abs(curRX) < 0.01 && Math.abs(curRY) < 0.01) {
      curRX = 0;
      curRY = 0;
      ticking = false;
      gsap.set(el, { clearProps: 'transform' });
      return;
    }

    gsap.set(el, {
      rotateX: curRX,
      rotateY: curRY,
      transformPerspective: perspective
    });
  }

  gsap.ticker.add(stepTilt);

  el.addEventListener('mouseenter', function () {
    if (compactLayout.matches || reducedMotion.matches || isTransitioning) {
      return;
    }
    hovering = true;
    ticking = true;
  });

  el.addEventListener('mousemove', function (event) {
    if (compactLayout.matches || reducedMotion.matches || isTransitioning) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const py = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    targetRY = px * maxDeg;
    targetRX = -py * maxDeg;
    hovering = true;
    ticking = true;
  });

  el.addEventListener('mouseleave', function () {
    hovering = false;
    targetRX = 0;
    targetRY = 0;
    ticking = true;
  });
}

// stagger project rows in smoothly when opening work or switching filters
function animateWorkRows(rows, fastMode, baseDelay) {
  if (!rows || rows.length === 0 || !hasGsap || reducedMotion.matches) {
    return;
  }
  gsap.killTweensOf(rows);
  gsap.fromTo(
    rows,
    { autoAlpha: 0, x: fastMode ? 12 : 20 },
    {
      autoAlpha: 1,
      x: 0,
      duration: fastMode ? 0.18 : 0.26,
      delay: baseDelay || 0,
      stagger: fastMode ? 0.018 : 0.032,
      ease: 'power2.out',
      clearProps: 'x,opacity,visibility'
    }
  );
}

// return visible projects filtered by category and sorted by selected option
function getSortedFilteredProjects() {
  const filtered = getVisibleProjects().filter(function (project) {
    if (currentFilter === 'all') {
      return true;
    }
    return project.categories.includes(currentFilter);
  });

  const sorted = filtered.slice();
  if (currentSort === 'newest') {
    sorted.sort(function (a, b) {
      return (b.sortDate || '0000-00').localeCompare(a.sortDate || '0000-00');
    });
  } else if (currentSort === 'oldest') {
    sorted.sort(function (a, b) {
      return (a.sortDate || '9999-99').localeCompare(b.sortDate || '9999-99');
    });
  } else if (currentSort === 'title') {
    sorted.sort(function (a, b) {
      return a.title.localeCompare(b.title);
    });
  } else {
    sorted.sort(function (a, b) {
      return (b.relevance || 0) - (a.relevance || 0);
    });
  }
  return sorted;
}

// render filtered and sorted project rows smoothly without collapsing window height
function renderWorkList(animateRows) {
  workList.innerHTML = '';

  const filtered = getSortedFilteredProjects();
  currentDisplayedProjects = filtered;

  workEmpty.hidden = filtered.length > 0;
  if (workCount) {
    workCount.textContent = String(filtered.length);
  }

  const createdRows = [];
  filtered.forEach(function (project) {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'work-row';
    row.dataset.projectId = project.id;
    const mobileThumb = project.thumb
      ? `<img class="row-thumb-mobile" src="${project.thumb}" alt="" loading="lazy">`
      : `<span class="row-thumb-mobile is-empty" aria-hidden="true">${project.year}</span>`;

    row.innerHTML = `
      <svg width="40" height="40" viewBox="-24 -24 48 48" aria-hidden="true">
        <polygon class="row-poly-outer" points="${polyPoints(project.sides, 18)}"/>
        <polygon class="row-poly-inner" points="${polyPoints(project.sides, 10)}"/>
      </svg>
      ${mobileThumb}
      <div>
        <div class="row-title">${project.title}</div>
        <div class="row-summary">${project.summary}</div>
      </div>
    `;
    row.addEventListener('click', function () {
      openModal(project, row);
    });
    row.addEventListener('mouseenter', function () {
      playSfx('hover');
      showWorkPreview(project, row);
    });
    row.addEventListener('focus', function () {
      showWorkPreview(project, row);
    });
    const mobileThumbImg = row.querySelector('img.row-thumb-mobile');
    if (mobileThumbImg) {
      bindMediaLoading(mobileThumbImg, mobileThumbImg);
    }
    workList.appendChild(row);
    createdRows.push(row);
  });

  if (animateRows) {
    animateWorkRows(createdRows, false, 0);
  }
}

// extract youtube video id from embed or watch url
function getYoutubeId(url) {
  if (!url) {
    return '';
  }
  const match = url.match(/(?:embed\/|v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  return match ? match[1] : '';
}

// render the active media item inside the lightbox
function renderLightboxItem(direction) {
  const item = currentLightboxList[currentLightboxIndex];
  if (!item || !lightboxStage) {
    return;
  }
  lightboxStage.innerHTML = '';
  lightboxStage.classList.remove('is-loading');

  if (item.type === 'youtube') {
    const iframe = document.createElement('iframe');
    const sep = item.src.indexOf('?') >= 0 ? '&' : '?';
    iframe.src = item.src + sep + 'autoplay=1&rel=0';
    iframe.title = item.caption || 'Gameplay video';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    lightboxStage.appendChild(iframe);
    bindMediaLoading(iframe, lightboxStage);
  } else {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.caption || 'Project screenshot';
    lightboxStage.appendChild(img);
    bindMediaLoading(img, lightboxStage);
  }

  if (lightboxCaption) {
    lightboxCaption.textContent = item.caption || '';
  }
  const hasMultiple = currentLightboxList.length > 1;
  if (lightboxCounter) {
    lightboxCounter.textContent = hasMultiple ? (currentLightboxIndex + 1) + ' / ' + currentLightboxList.length : '';
  }
  if (lightboxPrev) { lightboxPrev.hidden = !hasMultiple; }
  if (lightboxNext) { lightboxNext.hidden = !hasMultiple; }
  if (lightboxMobileNav) { lightboxMobileNav.hidden = !hasMultiple; }

  if (direction && hasGsap && !reducedMotion.matches) {
    gsap.killTweensOf(lightboxStage);
    gsap.fromTo(
      lightboxStage,
      { autoAlpha: 0, x: direction > 0 ? 28 : -28 },
      { autoAlpha: 1, x: 0, duration: 0.22, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
    );
  }
}

// step to previous or next image or video inside the current project
function stepLightbox(direction) {
  if (currentLightboxList.length <= 1 || !mediaLightbox || mediaLightbox.hidden) {
    return;
  }
  currentLightboxIndex = (currentLightboxIndex + direction + currentLightboxList.length) % currentLightboxList.length;
  renderLightboxItem(direction);
  playSfx('flip');
}

// open full size theater lightbox for youtube videos or screenshots
function openLightbox(mediaList, startIndex, triggerEl) {
  if (!mediaLightbox || !lightboxStage || !mediaList || mediaList.length === 0) {
    return;
  }
  lastLightboxTrigger = triggerEl || document.activeElement;
  currentLightboxList = mediaList;
  currentLightboxIndex = Math.max(0, Math.min(mediaList.length - 1, startIndex || 0));
  renderLightboxItem(0);

  mediaLightbox.hidden = false;
  playSfx('lightboxOpen');
  if (hasGsap && !reducedMotion.matches && lightboxShell) {
    const lbTop = mediaLightbox.querySelector('.lightbox-top');
    const lbArrows = [lightboxPrev, lightboxNext].filter(Boolean);
    gsap.killTweensOf([mediaLightbox, lightboxStage, lbTop].concat(lbArrows));

    gsap.fromTo(mediaLightbox, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16, ease: 'power1.out', clearProps: 'opacity,visibility' });
    gsap.fromTo(
      lightboxStage,
      { autoAlpha: 0, scale: 0.88 },
      { autoAlpha: 1, scale: 1, duration: 0.26, ease: 'power3.out', clearProps: 'transform,opacity,visibility' }
    );
    if (lbTop) {
      gsap.fromTo(lbTop, { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0, duration: 0.22, delay: 0.05, ease: 'power2.out', clearProps: 'transform,opacity,visibility' });
    }
    if (lightboxPrev && !lightboxPrev.hidden) {
      gsap.fromTo(lightboxPrev, { autoAlpha: 0, x: 18 }, { autoAlpha: 1, x: 0, duration: 0.24, delay: 0.06, ease: 'power2.out', clearProps: 'x,opacity,visibility' });
    }
    if (lightboxNext && !lightboxNext.hidden) {
      gsap.fromTo(lightboxNext, { autoAlpha: 0, x: -18 }, { autoAlpha: 1, x: 0, duration: 0.24, delay: 0.06, ease: 'power2.out', clearProps: 'x,opacity,visibility' });
    }
  }
  if (lightboxClose) {
    lightboxClose.focus();
  }
}

// close theater lightbox and stop video playback cleanly
function closeLightbox() {
  if (!mediaLightbox || mediaLightbox.hidden) {
    return;
  }
  mediaLightbox.hidden = true;
  playSfx('lightboxClose');
  if (lightboxStage) {
    lightboxStage.innerHTML = '';
  }
  if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
    lastLightboxTrigger.focus();
  }
}

// build clickable media thumbnails that open the large theater lightbox
function renderMediaSlots(mediaItems) {
  if (!mediaItems || mediaItems.length === 0) {
    return '<div class="media-slot-empty">Screenshots and gameplay clips for this project will be added here.</div>';
  }

  const cards = mediaItems.map(function (item, idx) {
    if (item.type === 'youtube') {
      const vid = getYoutubeId(item.src);
      const thumbUrl = vid ? 'https://i.ytimg.com/vi/' + vid + '/hqdefault.jpg' : '';
      return `
        <figure class="media-item">
          <button type="button" class="media-trigger" data-media-index="${idx}" aria-label="Play video ${item.caption || ''}">
            <img src="${thumbUrl}" alt="${item.caption || 'Video thumbnail'}" loading="lazy">
            <span class="media-play-badge">
              <span class="media-play-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <polygon points="7,4 20,12 7,20" fill="currentColor"/>
                </svg>
              </span>
              <span class="media-play-text">Watch Video</span>
            </span>
          </button>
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
        <button type="button" class="media-trigger" data-media-index="${idx}" aria-label="View screenshot ${item.caption || ''}">
          <img src="${item.src}" alt="${item.caption || 'Project screenshot'}" loading="lazy">
          <span class="media-zoom-pill" aria-hidden="true">View</span>
        </button>
        ${item.caption ? `<figcaption>${item.caption}</figcaption>` : ''}
      </figure>
    `;
  });

  return '<div class="media-grid">' + cards.join('') + '</div>';
}

// fill modal content for the selected project and wire lightbox triggers
function populateModalContent(project) {
  const list = currentModalList.length > 0 ? currentModalList : getVisibleProjects();
  currentModalIndex = list.findIndex(function (p) {
    return p.id === project.id;
  });

  const hasMultiple = list.length > 1;
  if (modalPrev) { modalPrev.hidden = !hasMultiple; }
  if (modalNext) { modalNext.hidden = !hasMultiple; }
  if (modalPrevMobile && modalPrevMobile.parentElement) {
    modalPrevMobile.parentElement.hidden = !hasMultiple;
  }

  modalStatus.textContent = project.status;
  modalTitle.textContent = project.title;
  if (modalCounter) {
    modalCounter.hidden = !hasMultiple;
    modalCounter.textContent = hasMultiple && currentModalIndex >= 0 ? (currentModalIndex + 1) + ' / ' + list.length : '';
  }

  const builtItems = project.built.map(function (line) {
    return '<li>' + line + '</li>';
  }).join('');

  let footMarkup = '';
  if (project.link) {
    footMarkup = `
      <div class="modal-foot">
        <a class="modal-cta" href="${project.link.url}" target="_blank" rel="noopener noreferrer"><span class="btn-label">${project.link.label}</span></a>
      </div>
    `;
  } else if (project.linkNote) {
    footMarkup = `
      <div class="modal-foot">
        <span class="modal-link-note">${project.linkNote}</span>
      </div>
    `;
  }

  modalBody.innerHTML = `
    <div class="modal-meta">
      <div class="meta-cell"><span>Team</span><strong>${project.team || project.role || ''}</strong></div>
      <div class="meta-cell"><span>Stack</span><strong>${project.stack}</strong></div>
      <div class="meta-cell"><span>Year</span><strong>${project.year}</strong></div>
    </div>

    <div class="modal-section">
      <h4>Overview</h4>
      <p>${project.overview || project.goal || ''}</p>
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

    ${footMarkup}
  `;

  const mediaList = (project.media || []).filter(function (m) {
    return m.type !== 'gdd';
  });
  modalBody.querySelectorAll('.media-trigger').forEach(function (btn) {
    bindMediaLoading(btn.querySelector('img'), btn);
    btn.addEventListener('click', function () {
      const origIdx = parseInt(btn.dataset.mediaIndex, 10);
      const targetItem = (project.media || [])[origIdx];
      const listIdx = mediaList.indexOf(targetItem);
      if (listIdx >= 0) {
        openLightbox(mediaList, listIdx, btn);
      }
    });
  });

  modalCard.scrollTop = 0;
}

// step to previous or next project inside the open modal with smooth slide
function stepModal(direction) {
  const list = currentModalList.length > 0 ? currentModalList : getVisibleProjects();
  if (list.length <= 1 || modalBg.hidden) {
    return;
  }
  const nextIndex = (currentModalIndex + direction + list.length) % list.length;
  const nextProject = list[nextIndex];
  populateModalContent(nextProject);
  playSfx('flip');

  const matchingRow = workList.querySelector('[data-project-id="' + nextProject.id + '"]');
  if (matchingRow) {
    lastFocusedElement = matchingRow;
  }

  if (hasGsap && !reducedMotion.matches) {
    gsap.killTweensOf([modalTitle, modalBody]);
    gsap.fromTo(
      [modalTitle, modalBody],
      { autoAlpha: 0, x: direction > 0 ? 28 : -28 },
      { autoAlpha: 1, x: 0, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
    );
  }
}

// open case study modal and move keyboard focus inside
function openModal(project, triggerEl, customList) {
  lastFocusedElement = triggerEl || document.activeElement;
  if (customList && customList.length > 0) {
    currentModalList = customList;
  } else if (currentDisplayedProjects.some(function (p) { return p.id === project.id; })) {
    currentModalList = currentDisplayedProjects;
  } else {
    currentModalList = getVisibleProjects();
  }
  populateModalContent(project);

  hideWorkPreview();
  modalBg.hidden = false;
  playSfx('open');
  document.documentElement.classList.add('modal-open');

  if (hasGsap && !reducedMotion.matches) {
    const sections = Array.from(modalBody.querySelectorAll('.modal-meta, .modal-section, .modal-foot'));
    gsap.killTweensOf([modalBg, modalCard, modalPrev, modalNext].concat(sections));

    gsap.fromTo(modalBg, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16, ease: 'power1.out', clearProps: 'opacity,visibility' });
    gsap.fromTo(
      modalCard,
      { autoAlpha: 0, y: 36, scale: 0.92, rotateX: 8, transformPerspective: 1000 },
      { autoAlpha: 1, y: 0, scale: 1, rotateX: 0, duration: 0.34, ease: 'back.out(1.25)', clearProps: 'transform,opacity,visibility' }
    );
    if (modalPrev && !modalPrev.hidden) {
      gsap.fromTo(modalPrev, { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.28, delay: 0.08, ease: 'power3.out', clearProps: 'x,opacity,visibility' });
    }
    if (modalNext && !modalNext.hidden) {
      gsap.fromTo(modalNext, { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.28, delay: 0.08, ease: 'power3.out', clearProps: 'x,opacity,visibility' });
    }
    if (sections.length > 0) {
      gsap.fromTo(
        sections,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.24, delay: 0.07, stagger: 0.035, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
      );
    }
  }

  modalClose.focus();
}

// close modal and return focus to the trigger element
function closeModal() {
  if (modalBg.hidden) {
    return;
  }
  modalBg.hidden = true;
  playSfx('close');
  document.documentElement.classList.remove('modal-open');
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
  playSfx('copy');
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
    clearNavFocus();
    const target = link.dataset.nav;
    if (window.location.hash !== '#' + target) {
      window.location.hash = '#' + target;
    } else {
      switchView(target, false);
    }
  });
});

// play hover ticks and confirm sounds across all buttons and links
document.addEventListener('pointerover', function (event) {
  const target = event.target.closest('.game-btn, .filter-btn, .sort-trigger, .sort-option, .reel-card, .copy-btn, .modal-nav-btn, .modal-mobile-btn, .modal-close, .modal-cta, .media-trigger, .lightbox-close, .lightbox-nav-btn, .lightbox-mobile-btn, .sfx-toggle, .brand-mark');
  if (!target || (event.relatedTarget && target.contains(event.relatedTarget))) {
    return;
  }
  playSfx('hover');
});

document.addEventListener('click', function (event) {
  const cta = event.target.closest('.game-btn, .modal-cta');
  if (cta && !cta.hasAttribute('data-nav')) {
    playSfx('confirm');
  }
});

// wire sound effects toggle button and volume slider beside the brand mark
if (sfxToggle) {
  syncSfxToggleUi();
  sfxToggle.addEventListener('click', function () {
    if (sfxEnabled && sfxMasterVolume > 0) {
      sfxEnabled = false;
    } else {
      sfxEnabled = true;
      if (sfxMasterVolume <= 0) {
        sfxMasterVolume = lastNonZeroVolume > 0 ? lastNonZeroVolume : 0.8;
      }
    }
    try {
      if (window.localStorage) {
        localStorage.setItem('portfolio_sfx', sfxEnabled ? 'on' : 'off');
        localStorage.setItem('portfolio_sfx_vol', String(sfxMasterVolume));
      }
    } catch (err) {
      // ignore storage blocks
    }
    syncSfxToggleUi();
    if (sfxEnabled) {
      playSfx('click');
    }
  });
}

if (sfxVolume) {
  sfxVolume.addEventListener('input', function () {
    const val = Math.max(0, Math.min(100, parseInt(sfxVolume.value, 10) || 0)) / 100;
    sfxMasterVolume = val;
    if (val > 0) {
      lastNonZeroVolume = val;
      sfxEnabled = true;
    } else {
      sfxEnabled = false;
    }
    try {
      if (window.localStorage) {
        localStorage.setItem('portfolio_sfx', sfxEnabled ? 'on' : 'off');
        localStorage.setItem('portfolio_sfx_vol', String(sfxMasterVolume));
      }
    } catch (err) {
      // ignore storage blocks
    }
    syncSfxToggleUi();
  });

  sfxVolume.addEventListener('change', function () {
    if (sfxEnabled && sfxMasterVolume > 0) {
      playSfx('click');
    }
  });
}

document.querySelectorAll('.nav-item').forEach(function (link, index) {
  link.addEventListener('mouseenter', function () {
    playSfx('hover');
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
  playSfx('click');
  filterBar.querySelectorAll('.filter-btn').forEach(function (item) {
    const active = item === btn;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  renderWorkList(true);
});

// hide hover preview when pointer or focus leaves work list
workList.addEventListener('mouseleave', hideWorkPreview);
workList.addEventListener('focusout', function (event) {
  if (!workList.contains(event.relatedTarget)) {
    hideWorkPreview();
  }
});

// subtle mouse parallax on background shapes for hover capable devices
window.addEventListener('mousemove', handleMouseParallax, { passive: true });

// open and close custom animated sort dropdown
function openSortMenu() {
  if (!sortDropdown || !sortMenu || !sortMenu.hidden) {
    return;
  }
  sortDropdown.classList.add('is-open');
  sortTrigger.setAttribute('aria-expanded', 'true');
  sortMenu.hidden = false;
  playSfx('click');

  if (hasGsap && !reducedMotion.matches) {
    const opts = Array.from(sortMenu.querySelectorAll('.sort-option'));
    gsap.killTweensOf([sortMenu].concat(opts));
    gsap.fromTo(
      sortMenu,
      { autoAlpha: 0, y: -8, scaleY: 0.86 },
      { autoAlpha: 1, y: 0, scaleY: 1, duration: 0.22, ease: 'power3.out', clearProps: 'transform,opacity,visibility' }
    );
    gsap.fromTo(
      opts,
      { autoAlpha: 0, x: -10 },
      { autoAlpha: 1, x: 0, duration: 0.18, stagger: 0.03, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
    );
  }
}

function closeSortMenu(restoreFocus) {
  if (!sortDropdown || !sortMenu || sortMenu.hidden) {
    return;
  }
  sortDropdown.classList.remove('is-open');
  sortTrigger.setAttribute('aria-expanded', 'false');

  if (hasGsap && !reducedMotion.matches) {
    gsap.killTweensOf(sortMenu);
    gsap.to(sortMenu, {
      autoAlpha: 0,
      y: -6,
      scaleY: 0.9,
      duration: 0.14,
      ease: 'power2.in',
      onComplete: function () {
        sortMenu.hidden = true;
        gsap.set(sortMenu, { clearProps: 'transform,opacity,visibility' });
      }
    });
  } else {
    sortMenu.hidden = true;
  }

  if (restoreFocus && sortTrigger) {
    sortTrigger.focus();
  }
}

if (sortTrigger && sortMenu) {
  sortTrigger.addEventListener('click', function () {
    if (sortMenu.hidden) {
      openSortMenu();
    } else {
      closeSortMenu(false);
    }
  });

  sortMenu.addEventListener('click', function (event) {
    const opt = event.target.closest('.sort-option');
    if (!opt) {
      return;
    }
    const nextSort = opt.dataset.sort || 'relevance';
    if (nextSort !== currentSort) {
      currentSort = nextSort;
      if (sortCurrent) {
        sortCurrent.textContent = opt.textContent;
      }
      sortMenu.querySelectorAll('.sort-option').forEach(function (item) {
        const active = item === opt;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      playSfx('click');
      hideWorkPreview();
      renderWorkList(true);
    }
    closeSortMenu(true);
  });

  document.addEventListener('click', function (event) {
    if (!sortMenu.hidden && sortDropdown && !sortDropdown.contains(event.target)) {
      closeSortMenu(false);
    }
  });
}

// wire modal prev next and lightbox controls
if (modalPrev) {
  modalPrev.addEventListener('click', function () { stepModal(-1); });
}
if (modalNext) {
  modalNext.addEventListener('click', function () { stepModal(1); });
}
if (modalPrevMobile) {
  modalPrevMobile.addEventListener('click', function () { stepModal(-1); });
}
if (modalNextMobile) {
  modalNextMobile.addEventListener('click', function () { stepModal(1); });
}
if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}
if (lightboxPrev) {
  lightboxPrev.addEventListener('click', function () { stepLightbox(-1); });
}
if (lightboxNext) {
  lightboxNext.addEventListener('click', function () { stepLightbox(1); });
}
if (lightboxPrevMobile) {
  lightboxPrevMobile.addEventListener('click', function () { stepLightbox(-1); });
}
if (lightboxNextMobile) {
  lightboxNextMobile.addEventListener('click', function () { stepLightbox(1); });
}
if (mediaLightbox) {
  mediaLightbox.addEventListener('click', function (event) {
    if (event.target === mediaLightbox || event.target.classList.contains('lightbox-frame-row')) {
      closeLightbox();
    }
  });
}

// wire modal close and keyboard shortcuts
modalClose.addEventListener('click', closeModal);
modalBg.addEventListener('click', function (event) {
  if (event.target === modalBg || event.target.classList.contains('modal-stage')) {
    closeModal();
  }
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    if (mediaLightbox && !mediaLightbox.hidden) {
      closeLightbox();
      return;
    }
    if (sortMenu && !sortMenu.hidden) {
      closeSortMenu(true);
      return;
    }
    closeModal();
    return;
  }

  if (mediaLightbox && !mediaLightbox.hidden) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepLightbox(1);
    }
    return;
  }

  handleModalTab(event);

  if (!modalBg.hidden) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepModal(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepModal(1);
    }
    return;
  }

  const tag = document.activeElement ? document.activeElement.tagName : '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
    return;
  }

  if (currentView === 'work' && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
    const rows = Array.from(workList.querySelectorAll('.work-row'));
    if (rows.length > 0) {
      event.preventDefault();
      const idx = rows.indexOf(document.activeElement);
      let nextIdx = 0;
      if (event.key === 'ArrowDown') {
        nextIdx = idx < 0 ? 0 : (idx + 1) % rows.length;
      } else {
        nextIdx = idx <= 0 ? rows.length - 1 : idx - 1;
      }
      rows[nextIdx].focus();
      rows[nextIdx].scrollIntoView({ block: 'nearest' });
    }
    return;
  }

  if (event.key === '1') { clearNavFocus(); window.location.hash = '#home'; }
  if (event.key === '2') { clearNavFocus(); window.location.hash = '#work'; }
  if (event.key === '3') { clearNavFocus(); window.location.hash = '#about'; }
  if (event.key === '4') { clearNavFocus(); window.location.hash = '#contact'; }
});

window.addEventListener('hashchange', function () {
  switchView(getViewFromHash(), false);
});

window.addEventListener('resize', function () {
  reelHalfWidth = 0;
  animateMenuMood(currentView || 'home', true);
});

// initial page render from single data file
renderProfileAndHome();
renderFilters();
renderAbout();
renderContact();
updateSgtClock();
setInterval(updateSgtClock, 1000);
renderFeaturedStrip();
renderWorkReel();
renderWorkList(false);
initMobileParallax();
document.querySelectorAll('.panel-sharp').forEach(function (panel) {
  attachSubtleTilt(panel, 1.3, 1200);
});
switchView(getViewFromHash(), true);
