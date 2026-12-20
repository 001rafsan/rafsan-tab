// RafsanTab 3D — Multi-Layer 3D Parallax, Dynamic Recent Apps Bar, Tactile Click & Transition
// Animations, Swaying Sakura Petals, Quick AI Chat & Ambient Sound Engine (MV3 CSP safe).

const YT_KEY = 'rafsantab:ytUrl';
const RECENT_KEY = 'rafsantab:recentSites:v1';
const AI_URLS = {
  chatgpt: (q) => q ? `https://chatgpt.com/?q=${encodeURIComponent(q)}` : 'https://chatgpt.com/',
  claude: (q) => q ? `https://claude.ai/new?q=${encodeURIComponent(q)}` : 'https://claude.ai/new',
  gemini: () => 'https://gemini.google.com/app',
  perplexity: (q) => q ? `https://www.perplexity.ai/search?q=${encodeURIComponent(q)}` : 'https://www.perplexity.ai/',
};

const FALLBACK_RECENTS = [
  { title: 'YouTube', url: 'https://www.youtube.com/' },
  { title: 'ChatGPT', url: 'https://chatgpt.com/' },
  { title: 'GitHub', url: 'https://github.com/' },
  { title: 'Gmail', url: 'https://mail.google.com/' },
];

function updateModeCopy(mode) {
  const isWork = mode === 'work';
  const spaceTag = document.getElementById('rtSpaceTag');
  const cityPill = document.getElementById('rtCityPill');
  const liveText = document.getElementById('rtLiveText');
  const trackTitle = document.getElementById('rtTrackTitle');
  const statusDate = document.getElementById('rtStatusDate');
  if (spaceTag) spaceTag.textContent = isWork ? 'FOCUS STUDIO' : 'CHILL SPACE';
  if (cityPill) cityPill.textContent = isWork ? 'Alpine Coast' : 'Kyoto Breeze';
  if (liveText) liveText.textContent = isWork ? 'Deep Focus Sync' : 'Petals & Sound Ready';
  if (trackTitle) trackTitle.textContent = isWork ? 'Alpine Coast · Deep Focus' : 'Japanese Chill · Gentle Breeze';
  if (statusDate) {
    statusDate.textContent = new Date().toLocaleDateString('en-US', {
      weekday: 'long', month: 'long', day: 'numeric',
    });
  }
  // Smooth mode crossfade transition
  document.body.classList.add('rt-mode-transition');
  clearTimeout(window.__rtModeT);
  window.__rtModeT = setTimeout(() => document.body.classList.remove('rt-mode-transition'), 520);
}

/* ---- 1. Swaying Japanese Sakura Petals & Maple Leaves ---- */
function initLeaves() {
  const layer = document.getElementById('rtLeaves');
  if (!layer || layer.childElementCount > 0) return;
  const petalSvg = (fill) => `<svg viewBox="0 0 36 22"><path d="M2 12C9 2 24 -1 34 7C29 18 14 23 2 12Z" fill="${fill}"/></svg>`;
  const mapleSvg = (fill) => `<svg viewBox="0 0 24 24" fill="${fill}"><path d="M12 2L14 8L20 6L16 11L21 15L14 15L13 22H11L10 15L3 15L8 11L4 6L10 8Z"/></svg>`;
  const colors = ['#ffd9cc', '#ffc9b5', '#ffb89f', '#ffe1d6', '#ffcfbc'];

  for (let i = 0; i < 14; i++) {
    const el = document.createElement('div');
    const isMaple = i % 5 === 0;
    const isSoft = i % 3 === 0;
    el.className = 'rt-petal' + (isSoft ? ' soft' : '');
    const size = isMaple ? 18 + (i % 3) * 4 : 16 + (i % 4) * 5;
    el.style.width = `${size}px`;
    el.style.left = `${8 + (i * 7.1) % 86}%`;
    el.style.setProperty('--dur', `${14 + (i % 6) * 3.2}s`);
    el.style.setProperty('--del', `-${(i * 2.3).toFixed(1)}s`);
    el.style.setProperty('--sway', `${3.5 + (i % 4) * 1.1}s`);
    el.style.setProperty('--drift', `${-90 - (i % 5) * 40}px`);
    el.innerHTML = isMaple ? mapleSvg('#d97558') : petalSvg(colors[i % colors.length]);
    layer.appendChild(el);
  }
}

/* ---- 2. 3D Multi-Layer Mouse Parallax & Capsule Tilt ---- */
function init3DParallax() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let tx = 0, ty = 0, cx = 0, cy = 0;
  const root = document.documentElement.style;

  window.addEventListener('pointermove', (e) => {
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  const tick = () => {
    cx += (tx - cx) * 0.06;
    cy += (ty - cy) * 0.06;
    root.setProperty('--rt-bg-x', `${(-cx * 10).toFixed(2)}px`);
    root.setProperty('--rt-bg-y', `${(-cy * 7).toFixed(2)}px`);
    root.setProperty('--rt-clk-x', `${(cx * 8).toFixed(2)}px`);
    root.setProperty('--rt-clk-y', `${(cy * 5).toFixed(2)}px`);
    root.setProperty('--rt-fg-x', `${(cx * 18).toFixed(2)}px`);
    root.setProperty('--rt-fg-y', `${(cy * 11).toFixed(2)}px`);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  const bindTilt = (sel) => {
    document.querySelectorAll(sel).forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(700px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-1px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  };
  bindTilt('.rt-top-status, .rt-sound-pill');
}

/* ---- 3. Juicy Tactile Click Ripple & Spring Pop Animation ---- */
function initClickRipple() {
  document.addEventListener('pointerdown', (e) => {
    const target = e.target.closest('button, a, .tile, .rt-recent-pill, .rt-ai-btn, .sr-bar');
    if (!target) return;

    // Expanding luminous ripple
    const wave = document.createElement('span');
    wave.className = 'rt-ripple';
    const size = Math.max(54, Math.min(130, Math.max(target.offsetWidth, target.offsetHeight) * 1.15));
    wave.style.width = `${size}px`;
    wave.style.height = `${size}px`;
    wave.style.left = `${e.clientX}px`;
    wave.style.top = `${e.clientY}px`;
    document.body.appendChild(wave);
    wave.addEventListener('animationend', () => wave.remove());

    // Tactile spring pop class
    target.classList.remove('rt-click-pop');
    void target.offsetWidth;
    target.classList.add('rt-click-pop');
    setTimeout(() => target.classList.remove('rt-click-pop'), 380);
  }, { passive: true });
}

/* ---- 4. Quick AI Chat Capsule Drawer ---- */
function initAiDrawer() {
  const btn = document.getElementById('rtAiBtn');
  const drawer = document.getElementById('rtAiDrawer');
  const closeBtn = document.getElementById('rtAiClose');
  const form = document.getElementById('rtAiForm');
  const input = document.getElementById('rtAiPrompt');
  const chips = document.querySelectorAll('#rtAiModels .rt-ai-chip');
  if (!btn || !drawer) return;

  let activeAi = 'chatgpt';
  chips.forEach((c) => {
    c.addEventListener('click', () => {
      activeAi = c.dataset.ai;
      chips.forEach((x) => x.classList.toggle('active', x === c));
      input.focus();
    });
  });
  const toggle = (open) => {
    drawer.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    if (open) setTimeout(() => input.focus(), 60);
  };
  btn.addEventListener('click', () => toggle(drawer.hidden));
  closeBtn?.addEventListener('click', () => toggle(false));
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = (AI_URLS[activeAi] || AI_URLS.chatgpt)(input.value.trim());
    const label = activeAi.charAt(0).toUpperCase() + activeAi.slice(1);
    recordRecentSite(label, url);
    window.open(url, '_blank', 'noopener');
    input.value = '';
    toggle(false);
  });
}

/* ---- 5. Ambient Sound Capsule (YouTube Link + Sweet Japanese Web Audio Fallback) ---- */
function parseYtId(url) {
  const m = String(url || '').match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

function initAmbientSound() {
  const dock = document.getElementById('rtSoundDock');
  const playBtn = document.getElementById('rtPlayBtn');
  const playIcon = document.getElementById('rtPlayIcon');
  const ytToggle = document.getElementById('rtYtToggle');
  const ytBar = document.getElementById('rtYtBar');
  const ytInput = document.getElementById('rtYtInput');
  const ytMount = document.getElementById('rtYtMount');
  const trackSub = document.getElementById('rtTrackSub');
  if (!dock || !playBtn) return;

  let playing = false;
  let audioCtx = null;
  let noiseNode = null;
  let chimeTimer = null;
  let masterGain = null;

  const setPlayUi = (on) => {
    playing = on;
    dock.classList.toggle('playing', on);
    if (playIcon) {
      playIcon.innerHTML = on
        ? '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>'
        : '<polygon points="6 4 20 12 6 20 6 4"/>';
    }
  };

  const stopAll = () => {
    if (chimeTimer) { clearInterval(chimeTimer); chimeTimer = null; }
    if (noiseNode) { try { noiseNode.stop(); } catch {} noiseNode = null; }
    if (audioCtx) { try { audioCtx.close(); } catch {} audioCtx = null; }
    if (ytMount) ytMount.innerHTML = '';
    setPlayUi(false);
  };

  const startWebAudioAmbient = () => {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    audioCtx = new Ctx();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.22;
    masterGain.connect(audioCtx.destination);

    const bufSize = audioCtx.sampleRate * 2;
    const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (last + 0.02 * white) / 1.02;
      last = data[i];
      data[i] *= 1.8;
    }
    noiseNode = audioCtx.createBufferSource();
    noiseNode.buffer = buf;
    noiseNode.loop = true;
    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 340;
    const bgGain = audioCtx.createGain();
    bgGain.gain.value = 0.26;
    noiseNode.connect(lp);
    lp.connect(bgGain);
    bgGain.connect(masterGain);
    noiseNode.start();

    const freqs = [293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
    const chime = () => {
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freqs[Math.floor(Math.random() * freqs.length)];
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.11, now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 3.6);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now);
      osc.stop(now + 3.7);
    };
    chime();
    chimeTimer = setInterval(chime, 2900);
    if (trackSub) trackSub.textContent = 'Playing Sweet Breeze & Chimes';
    setPlayUi(true);
  };

  const savedUrl = localStorage.getItem(YT_KEY) || '';
  if (savedUrl && ytInput) ytInput.value = savedUrl;
  if (savedUrl && trackSub) trackSub.textContent = 'Custom YouTube Link Ready · Click Play';

  playBtn.addEventListener('click', () => {
    if (playing) {
      stopAll();
      if (trackSub) trackSub.textContent = localStorage.getItem(YT_KEY) ? 'Paused · Custom YouTube Audio' : 'Paused · Click Play';
      return;
    }
    const ytId = parseYtId(localStorage.getItem(YT_KEY));
    if (ytId && ytMount) {
      ytMount.innerHTML = `<iframe width="1" height="1" src="https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&loop=1&playlist=${ytId}" allow="autoplay"></iframe>`;
      if (trackSub) trackSub.textContent = `Playing YouTube · ${ytId}`;
      setPlayUi(true);
    } else {
      startWebAudioAmbient();
    }
  });

  ytToggle?.addEventListener('click', () => {
    if (!ytBar) return;
    ytBar.hidden = !ytBar.hidden;
    if (!ytBar.hidden) ytInput?.focus();
  });

  ytBar?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = (ytInput?.value || '').trim();
    const ytId = parseYtId(val);
    if (!ytId) {
      if (trackSub) trackSub.textContent = 'Invalid YouTube URL — paste watch?v= or youtu.be link';
      return;
    }
    localStorage.setItem(YT_KEY, val);
    ytBar.hidden = true;
    stopAll();
    if (ytMount) {
      ytMount.innerHTML = `<iframe width="1" height="1" src="https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&loop=1&playlist=${ytId}" allow="autoplay"></iframe>`;
    }
    if (trackSub) trackSub.textContent = `Playing YouTube · ${ytId}`;
    setPlayUi(true);
  });
}

/* ---- 6. Dynamic Recent Used Sites Capsule Strip ---- */
function cleanHostLabel(url, fallbackTitle) {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, '').split('.')[0];
    if (fallbackTitle && fallbackTitle.trim().length > 0 && fallbackTitle.trim().length <= 14) {
      return fallbackTitle.trim();
    }
    return host.charAt(0).toUpperCase() + host.slice(1);
  } catch {
    return (fallbackTitle || 'Site').slice(0, 14);
  }
}

function readStoredRecents() {
  try {
    const raw = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    if (Array.isArray(raw)) return raw.filter((x) => x && x.url);
  } catch {}
  return [];
}

function recordRecentSite(title, url) {
  if (!url || !/^https?:\/\//i.test(url)) return;
  const norm = (u) => {
    try { return new URL(u).origin; } catch { return u; }
  };
  const key = norm(url);
  const next = [{ title: cleanHostLabel(url, title), url }, ...readStoredRecents().filter((x) => norm(x.url) !== key)].slice(0, 8);
  localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  renderRecentStrip(next);
}

function faviconUrlFor(url) {
  if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id) {
    return `${chrome.runtime.getURL('/_favicon/')}?pageUrl=${encodeURIComponent(url)}&size=32`;
  }
  return '';
}

function renderRecentStrip(items) {
  const strip = document.getElementById('rtRecentStrip');
  if (!strip) return;
  const list = (items && items.length ? items : FALLBACK_RECENTS).slice(0, 4);
  strip.innerHTML = '';

  const badge = document.createElement('span');
  badge.className = 'rt-recent-badge';
  badge.innerHTML = '<span class="rt-mini-emerald"></span>Recent';
  strip.appendChild(badge);

  const sep = document.createElement('span');
  sep.className = 'rt-recent-sep';
  strip.appendChild(sep);

  list.forEach((item, idx) => {
    const a = document.createElement('a');
    a.className = 'rt-recent-pill';
    a.href = item.url;
    a.rel = 'noopener';
    a.title = item.url;
    a.style.setProperty('--i', String(idx));

    const fav = faviconUrlFor(item.url);
    const label = cleanHostLabel(item.url, item.title);
    if (fav) {
      const img = document.createElement('img');
      img.className = 'rt-recent-ico';
      img.src = fav;
      img.alt = '';
      img.onerror = () => img.remove();
      a.appendChild(img);
    } else {
      const dot = document.createElement('span');
      dot.className = 'rt-recent-mono';
      dot.textContent = label.charAt(0).toUpperCase();
      a.appendChild(dot);
    }

    const txt = document.createElement('span');
    txt.textContent = label;
    a.appendChild(txt);

    a.addEventListener('click', () => recordRecentSite(label, item.url));
    strip.appendChild(a);
  });
}

function initDynamicRecents() {
  const stored = readStoredRecents();
  const mergeUnique = (primary, secondary) => {
    const seen = new Set();
    const out = [];
    for (const item of [...primary, ...secondary]) {
      if (!item || !item.url || !/^https?:\/\//i.test(item.url)) continue;
      let key = item.url;
      try { key = new URL(item.url).origin; } catch {}
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ title: cleanHostLabel(item.url, item.title), url: item.url });
      if (out.length >= 4) break;
    }
    return out;
  };

  // Track clicks on any dock app tile so recent apps update dynamically!
  document.addEventListener('click', (e) => {
    const tile = e.target.closest('#track a.tile');
    if (!tile || !tile.href) return;
    const label = tile.getAttribute('title') || tile.getAttribute('aria-label') || tile.textContent || '';
    recordRecentSite(label, tile.href);
  }, true);

  if (typeof chrome !== 'undefined' && chrome.topSites && chrome.topSites.get) {
    chrome.topSites.get((sites) => {
      const merged = mergeUnique(stored, Array.isArray(sites) ? sites : FALLBACK_RECENTS);
      renderRecentStrip(merged.length ? merged : FALLBACK_RECENTS);
    });
  } else {
    renderRecentStrip(mergeUnique(stored, FALLBACK_RECENTS));
  }
}

function init() {
  const initialMode = document.body.dataset.mode || 'chill';
  updateModeCopy(initialMode);
  initLeaves();
  init3DParallax();
  initClickRipple();
  initAiDrawer();
  initAmbientSound();
  initDynamicRecents();

  window.addEventListener('rafsantab:mode', (e) => updateModeCopy(e.detail));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
