/**
 * THE BYTE LAB — interações (JS nativo, sem dependências).
 * Tudo é progressivo: sem JS o site continua navegável.
 */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Cabeçalho: estado de rolagem + barra de progresso ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
const progress = document.querySelector<HTMLElement>('[data-progress]');
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress?.style.setProperty('--p', String(max > 0 ? Math.min(1, y / max) : 0));
    ticking = false;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Menu mobile ---------- */
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
function setMenu(open: boolean) {
  if (!toggle || !menu) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('.sr-only')!.textContent = (open ? toggle.dataset.close : toggle.dataset.open) ?? '';
  menu.hidden = !open;
  header?.classList.toggle('is-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  // Foco preso no menu aberto: o restante da página fica inerte
  document.querySelectorAll<HTMLElement>('main, footer, .skip-link').forEach((el) => (el.inert = open));
  if (open) menu.querySelector<HTMLElement>('a')?.focus();
}
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu?.querySelectorAll('[data-menu-link]').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => e.matches && setMenu(false));

/* ---------- Navegação ativa (scroll spy) ---------- */
const navLinks = document.querySelectorAll<HTMLAnchorElement>('[data-nav]');
const sections = [...new Set([...navLinks].map((a) => a.dataset.nav!))]
  .map((id) => document.getElementById(id))
  .filter((s): s is HTMLElement => !!s);
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => {
        const on = a.dataset.nav === en.target.id;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    });
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
sections.forEach((s) => spy.observe(s));

/* ---------- Revelação ao rolar ---------- */
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduceMotion.matches || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );
  revealEls.forEach((el) => io.observe(el));
}

/* ---------- Filtros por editoria ---------- */
function applyFilter(group: string, value: string) {
  const list = document.querySelector(`[data-filter-list="${group}"]`);
  if (!list) return;
  let visible = 0;
  list.querySelectorAll<HTMLElement>('[data-cat]').forEach((item) => {
    const show = value === 'all' || item.dataset.cat === value;
    item.classList.toggle('is-hidden', !show);
    if (show) { visible++; item.classList.add('is-in'); }
  });
  document.querySelectorAll<HTMLButtonElement>(`[data-filter-group="${group}"] [data-filter]`).forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.filter === value)),
  );
  document.querySelector(`[data-filter-empty="${group}"]`)?.classList.toggle('is-hidden', visible > 0);
  const status = document.querySelector(`[data-filter-status="${group}"]`);
  if (status) status.textContent = `${visible} ${visible === 1 ? 'item exibido' : 'itens exibidos'}`;
}
document.querySelectorAll<HTMLElement>('[data-filter-group]').forEach((g) => {
  g.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-filter]');
    if (btn) applyFilter(g.dataset.filterGroup!, btn.dataset.filter!);
  });
});
// Links das editorias → abrem as publicações já filtradas
document.querySelectorAll<HTMLAnchorElement>('[data-set-filter]').forEach((a) =>
  a.addEventListener('click', () => {
    const v = a.dataset.setFilter!;
    const has = document.querySelector(`[data-filter-group="posts"] [data-filter="${v}"]`);
    applyFilter('posts', has ? v : 'all');
  }),
);

/* ---------- Vídeo do projeto (MOLECULAB) ----------
 * Carrega só perto da tela, toca sem som em loop quando visível,
 * pausa fora da tela, respeita movimento reduzido/economia de dados
 * e tem botão de pausa (WCAG 2.2.2).
 */
document.querySelectorAll<HTMLVideoElement>('[data-autoplay-video]').forEach((video) => {
  const btn = video.parentElement?.querySelector<HTMLButtonElement>('[data-video-toggle]');
  const label = btn?.querySelector<HTMLElement>('[data-video-label]');
  const saveData = !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  let userPaused = reduceMotion.matches || saveData;
  let inView = false;
  const sync = () => {
    const playing = !video.paused;
    btn?.setAttribute('aria-pressed', String(!playing));
    if (label) label.textContent = (playing ? btn?.dataset.pause : btn?.dataset.play) ?? '';
  };
  const tryPlay = () => {
    if (userPaused || !inView) return;
    if (video.preload !== 'auto') video.preload = 'auto';
    video.play().catch(() => { /* autoplay bloqueado: fica o pôster + botão */ sync(); });
  };
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
  if (btn) {
    btn.hidden = false;
    btn.addEventListener('click', () => {
      userPaused = !video.paused;
      if (userPaused) video.pause();
      else { inView = true; tryPlay(); }
    });
  }
  new IntersectionObserver(([en]) => {
    inView = en.isIntersecting;
    inView ? tryPlay() : video.pause();
  }, { rootMargin: '200px 0px' }).observe(video);
  reduceMotion.addEventListener('change', () => { if (reduceMotion.matches) { userPaused = true; video.pause(); } });
  sync();
});

/* ---------- Gaiola sodalita 3D (canvas) ----------
 * Otimizações: esferas pré-renderizadas em sprites (sem gradientes por frame),
 * resolução e fps adaptados ao aparelho, pausa fora da tela/aba oculta,
 * modo estático com prefers-reduced-motion ou economia de dados,
 * botão de pausa (WCAG 2.2.2) e rotação pelo teclado.
 */
type V3 = [number, number, number];
const canvas = document.querySelector<HTMLCanvasElement>('[data-molecule]');
const readout = document.querySelector<HTMLElement>('[data-readout]');
const toggleBtn = document.querySelector<HTMLButtonElement>('[data-mol-toggle]');
const toggleLabel = document.querySelector<HTMLElement>('[data-mol-label]');

function initMolecule(cv: HTMLCanvasElement) {
  const ctx = cv.getContext('2d', { alpha: true });
  if (!ctx) return;

  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  const saveData = !!nav.connection?.saveData;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const lowEnd = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
  const frameInterval = coarse || lowEnd ? 1000 / 30 : 1000 / 60;

  // Geometria: vértices do octaedro truncado = permutações de (0, ±1, ±2) → 24 sítios T
  const T: V3[] = [];
  const key = new Set<string>();
  const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  for (const p of perms) for (const s1 of [-1, 1]) for (const s2 of [-1, 1]) {
    const v = [0, s1, s2 * 2];
    const pt = [v[p[0]], v[p[1]], v[p[2]]] as V3;
    const k = pt.join(',');
    if (!key.has(k)) { key.add(k); T.push(pt); }
  }
  // Arestas de comprimento √2 → 36 pontes T–O–T
  const edges: [number, number][] = [];
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
    const d = Math.hypot(T[i][0] - T[j][0], T[i][1] - T[j][1], T[i][2] - T[j][2]);
    if (Math.abs(d - Math.SQRT2) < 1e-6) edges.push([i, j]);
  }
  const O: V3[] = edges.map(([i, j]) => {
    const m: V3 = [(T[i][0] + T[j][0]) / 2, (T[i][1] + T[j][1]) / 2, (T[i][2] + T[j][2]) / 2];
    const n = Math.hypot(...m);
    return m.map((c) => c * (1 + 0.12 / n)) as V3;
  });
  const isAl = T.map((_, i) => i % 7 === 3);

  // Sprites de esfera (renderizados uma vez por tamanho de tela)
  const PAL = { T: ['#ffffff', '#AB55FF', '#2a0f66'], Al: ['#ffffff', '#00E5FF', '#003a44'], O: ['#ffffff', '#FF42C8', '#4a0a3a'] };
  type Sprite = HTMLCanvasElement;
  let sprites: Record<keyof typeof PAL, Sprite> | null = null;
  const SPRITE = 96;
  function makeSprite(c: string[]): Sprite {
    const s = document.createElement('canvas');
    s.width = s.height = SPRITE;
    const g = s.getContext('2d')!;
    const r = SPRITE / 2;
    const grad = g.createRadialGradient(r * 0.65, r * 0.6, r * 0.1, r, r, r);
    grad.addColorStop(0, c[0]); grad.addColorStop(0.25, c[1]); grad.addColorStop(1, c[2]);
    g.fillStyle = grad; g.beginPath(); g.arc(r, r, r, 0, Math.PI * 2); g.fill();
    return s;
  }

  let w = 0, h = 0;
  function resize() {
    const r = cv.getBoundingClientRect();
    if (!r.width) return;
    const cap = coarse || lowEnd || r.width < 600 ? 1.5 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, cap);
    w = r.width; h = r.height;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!sprites) sprites = { T: makeSprite(PAL.T), Al: makeSprite(PAL.Al), O: makeSprite(PAL.O) };
    dirty = true; draw();
  }

  let ry = 0.6, rx = -0.45;
  const SPEED = 0.27; // rad/s
  let dirty = true;
  const rotT = T.map(() => [0, 0, 0] as V3);
  const rotO = O.map(() => [0, 0, 0] as V3);
  function rotateAll() {
    const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    const apply = (src: V3[], dst: V3[]) => {
      for (let i = 0; i < src.length; i++) {
        const [x, y, z] = src[i];
        const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
        dst[i][0] = x1; dst[i][1] = y * cx - z1 * sx; dst[i][2] = y * sx + z1 * cx;
      }
    };
    apply(T, rotT); apply(O, rotO);
  }
  const order: { kind: 'T' | 'Al' | 'O'; i: number; z: number }[] = [
    ...T.map((_, i) => ({ kind: (isAl[i] ? 'Al' : 'T') as 'T' | 'Al', i, z: 0 })),
    ...O.map((_, i) => ({ kind: 'O' as const, i, z: 0 })),
  ];
  let lastDeg = -1;

  function draw() {
    if (!dirty || !w || !sprites) return;
    dirty = false;
    rotateAll();
    const c = ctx!;
    c.clearRect(0, 0, w, h);
    const S = Math.min(w, h) * 0.17, base = Math.min(w, h) * 0.034;
    const px = (p: V3) => 7 / (7 - p[2]);
    c.lineCap = 'round';
    c.strokeStyle = '#F5F0FA';
    for (let k = 0; k < edges.length; k++) {
      const o = rotO[k], ko = px(o);
      for (const ti of edges[k]) {
        const t = rotT[ti], kt = px(t);
        c.globalAlpha = 0.15 + 0.55 * ((t[2] + o[2] + 4.4) / 8.8);
        c.lineWidth = base * 0.28 * kt;
        c.beginPath();
        c.moveTo(w / 2 + t[0] * S * kt, h / 2 + t[1] * S * kt);
        c.lineTo(w / 2 + o[0] * S * ko, h / 2 + o[1] * S * ko);
        c.stroke();
      }
    }
    for (const a of order) a.z = (a.kind === 'O' ? rotO : rotT)[a.i][2];
    order.sort((a, b) => a.z - b.z);
    for (const a of order) {
      const p = (a.kind === 'O' ? rotO : rotT)[a.i];
      const k = px(p);
      const r = (a.kind === 'O' ? base * 0.62 : base * 1.05) * k;
      c.globalAlpha = 0.55 + 0.45 * ((p[2] + 2.4) / 4.8);
      c.drawImage(sprites[a.kind], w / 2 + p[0] * S * k - r, h / 2 + p[1] * S * k - r, r * 2, r * 2);
    }
    c.globalAlpha = 1;
    const deg = Math.round(((((ry * 180) / Math.PI) % 360) + 360) % 360);
    if (readout && deg !== lastDeg) { readout.textContent = `θ ${String(deg).padStart(3, '0')}°`; lastDeg = deg; }
  }

  // Animação
  let paused = reduceMotion.matches || saveData;
  let visible = false, raf = 0, last = 0, acc = 0, dragging = false;
  function frame(t: number) {
    raf = requestAnimationFrame(frame);
    const dt = last ? Math.min(t - last, 100) : 0;
    last = t; acc += dt;
    if (acc < frameInterval) return;
    if (!dragging) { ry += SPEED * (acc / 1000); dirty = true; }
    acc = 0;
    draw();
  }
  function start() { if (!raf && visible && !paused && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } }
  function stop() { cancelAnimationFrame(raf); raf = 0; }
  function setPaused(p: boolean) {
    paused = p;
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(p));
      if (toggleLabel) toggleLabel.textContent = p ? 'Retomar rotação' : 'Pausar rotação';
    }
    p ? stop() : start();
  }

  new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? start() : stop(); }).observe(cv);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  reduceMotion.addEventListener('change', () => setPaused(reduceMotion.matches));
  new ResizeObserver(resize).observe(cv);

  if (toggleBtn) {
    toggleBtn.hidden = false;
    toggleBtn.addEventListener('click', () => setPaused(!paused));
  }

  // Arrastar (mouse/toque horizontal; a rolagem vertical da página continua livre)
  let lastX = 0, lastY = 0;
  cv.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    ry += (e.clientX - lastX) * 0.01;
    rx = Math.max(-1.4, Math.min(1.4, rx + (e.clientY - lastY) * 0.01));
    lastX = e.clientX; lastY = e.clientY;
    dirty = true;
    if (!raf) requestAnimationFrame(draw);
  });
  const end = () => { dragging = false; };
  cv.addEventListener('pointerup', end);
  cv.addEventListener('pointercancel', end);

  // Teclado: setas giram, espaço pausa
  cv.addEventListener('keydown', (e) => {
    const step = 0.15;
    if (e.key === 'ArrowLeft') ry -= step;
    else if (e.key === 'ArrowRight') ry += step;
    else if (e.key === 'ArrowUp') rx = Math.max(-1.4, rx - step);
    else if (e.key === 'ArrowDown') rx = Math.min(1.4, rx + step);
    else if (e.key === ' ') setPaused(!paused);
    else return;
    e.preventDefault();
    dirty = true;
    if (!raf) requestAnimationFrame(draw);
  });

  resize();
  setPaused(paused);
}

if (canvas) {
  // Inicializa depois da primeira pintura para não competir com o carregamento do hero
  const boot = () => initMolecule(canvas);
  if ('requestIdleCallback' in window) (window as any).requestIdleCallback(boot, { timeout: 800 });
  else setTimeout(boot, 200);
}

/* Seletor de idioma */
const langBtn = document.querySelector<HTMLButtonElement>('[data-lang-toggle]');
const langMenu = document.querySelector<HTMLElement>('[data-lang-menu]');
if (langBtn && langMenu) {
  const setLang = (open: boolean) => { langBtn.setAttribute('aria-expanded', String(open)); langMenu.hidden = !open; };
  langBtn.addEventListener('click', () => {
    const open = langBtn.getAttribute('aria-expanded') !== 'true';
    setLang(open);
    if (open) langMenu.querySelector<HTMLElement>('[aria-current]')?.focus();
  });
  document.addEventListener('click', (e) => { if (!(e.target as Element).closest('[data-lang]')) setLang(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && langBtn.getAttribute('aria-expanded') === 'true') { setLang(false); langBtn.focus(); }
  });
  langMenu.addEventListener('focusout', (e) => { if (!(e.relatedTarget as Element | null)?.closest('[data-lang]')) setLang(false); });
}

/* Copiar e-mail de contato */
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  if (!navigator.clipboard) return;
  btn.hidden = false;
  const label = btn.querySelector('[data-copy-label]');
  const original = label?.textContent ?? '';
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? '');
      btn.classList.add('is-done');
      if (label) label.textContent = btn.dataset.copied ?? original;
      setTimeout(() => { btn.classList.remove('is-done'); if (label) label.textContent = original; }, 2200);
    } catch { /* sem permissão: o link de e-mail continua disponível */ }
  });
});
