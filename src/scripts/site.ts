import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
gsap.ticker.lagSmoothing(0);
const root = document.documentElement;
clearTimeout((window as unknown as { semScript: number }).semScript);
root.classList.add('js');
const $ = <T extends HTMLElement>(s: string, p: ParentNode = document) => p.querySelector<T>(s)!;
const $$ = <T extends HTMLElement>(s: string, p: ParentNode = document) => [...p.querySelectorAll<T>(s)];
// o script demorou e a página já apareceu parada: se a pessoa ainda está no topo, dá para animar
if ('tarde' in root.dataset && scrollY < 40) root.classList.add('anim', 'ready');
const moving = root.classList.contains('anim');
const WIDE = '(min-width: 900px) and (min-height: 560px) and (min-aspect-ratio: 13/10)';
const TABLET = '(min-width: 700px) and (min-height: 700px) and (max-aspect-ratio: 1299/1000)';
const wide = matchMedia(`${WIDE}, ${TABLET}`);
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

/* ---------- posições: as folhas são sticky, então a posição vem das âncoras ---------- */
const anchors = $$('.anchor');
const naturalTop = (a: HTMLElement) => {
  const sheet = a.closest<HTMLElement>('.sheet');
  if (!sheet) return a.getBoundingClientRect().top + scrollY;
  return sheet.previousElementSibling!.getBoundingClientRect().top + scrollY + a.offsetTop;
};
let tops: { id: string; y: number }[] = [];

/* ---------- entradas e saídas: cada bloco sabe se está abaixo, dentro ou acima da tela ---------- */
type State = 'below' | 'in' | 'above';
type Reveal = {
  el: HTMLElement; box: HTMLElement; state: State; top: number; bottom: number; coveredAt: number;
  play: (to: State, delay: number, instant: boolean, from?: State) => void;
};
const reveals: Reveal[] = [];

function measureReveals() {
  reveals.forEach((r) => {
    const box = r.box.getBoundingClientRect();
    const sheet = r.box.closest<HTMLElement>('.sheet');
    r.coveredAt = Infinity;
    if (!sheet) { r.top = box.top + scrollY; r.bottom = r.top + box.height; return; }
    const start = sheet.previousElementSibling!.getBoundingClientRect().top + scrollY;
    const end = start + sheet.offsetHeight;
    const screen = $('.veil', sheet).offsetHeight;
    r.top = start + box.top - sheet.getBoundingClientRect().top;
    r.bottom = r.top + box.height;
    // no fim da folha o bloco para de subir e some quando a folha seguinte passa por cima
    if (r.bottom > end - screen) r.coveredAt = 2 * end - screen - Math.max(r.top, end - screen);
  });
}

function updateReveals(y: number) {
  const atEnd = y + innerHeight >= document.documentElement.scrollHeight - 2;
  const down: Reveal[] = [], up: Reveal[] = [];
  for (const r of reveals) {
    const hidden = r.state !== 'in';
    const below = !atEnd && r.top > y + innerHeight * (hidden ? 0.94 : 0.985);
    const above = r.coveredAt < Infinity
      ? y >= r.coveredAt - (hidden ? 60 : 0)
      : r.bottom < y + (hidden ? 120 : 60);
    const state: State = below ? 'below' : above ? 'above' : 'in';
    if (state === r.state) continue;
    const from = r.state;
    r.state = state;
    if (state === 'in') (from === 'below' ? down : up).push(r);
    else r.play(state, 0, state === 'above' || from === 'above');
  }
  down.sort((a, b) => a.top - b.top).forEach((r, i) => r.play('in', Math.min(i, 6) * 0.025, false, 'below'));
  up.sort((a, b) => b.top - a.top).forEach((r, i) => r.play('in', Math.min(i, 6) * 0.02, false, 'above'));
}

/* ---------- topo ---------- */
const nav = $('.nav');
const navLinks = $$<HTMLAnchorElement>('.nav a');
const stage = $('.stage');
const [brandA, brandB] = $$('.brand-roll > span');
const pinned = () => moving && wide.matches;

/* números e e-mail encostam nas duas margens, qualquer que seja a largura ou o idioma */
function fit() {
  $$('[data-fit]').forEach((box) => {
    const parts = $$('[data-fit-part]', box);
    const size = parseFloat(getComputedStyle(parts[0]).fontSize);
    const gap = parseFloat(getComputedStyle(box).columnGap) || 0;
    const sum = parts.reduce((total, p) => total + p.getBoundingClientRect().width, 0);
    if (!sum) return;
    const next = Math.floor((10 * size * (box.clientWidth - gap * (parts.length - 1))) / sum) / 10;
    if (Math.abs(next - size) > 0.4) box.style.setProperty('--fit', `${next}px`);
  });
}

function measure() {
  root.style.setProperty('--wk', `${brandA.offsetWidth + 1}px`);
  root.style.setProperty('--wn', `${brandB.offsetWidth + 1}px`);
  fit();
  $$('.sheet').forEach((s) => s.style.setProperty('--h', `${s.offsetHeight}px`));
  tops = anchors.map((a) => ({ id: a.id, y: a.id === 'sobre' ? (pinned() ? stage.offsetHeight * 0.7 : $('#t-sob').getBoundingClientRect().top + scrollY - 88) : naturalTop(a) }));
  measureReveals();
  update();
}

function update() {
  // a página pode rolar antes da primeira medida, enquanto as fontes carregam
  if (!tops.length) return;
  const y = scrollY;
  updateReveals(y);
  const at = (id: string) => tops.find((t) => t.id === id)!.y;
  const wallEnd = pinned() ? stage.offsetHeight * 0.42 : $('.scene').offsetHeight * 0.36;
  root.classList.toggle('passed', y > wallEnd);
  root.dataset.surface = y < wallEnd ? 'wall' : y + 36 >= at('experiencia') && y + 36 < at('formacao') ? 'blue' : '';
  const end = y + innerHeight >= document.body.scrollHeight - 4;
  const here = end ? tops[tops.length - 1] : tops.filter((t) => y + innerHeight * 0.4 >= t.y).pop();
  navLinks.forEach((a) => {
    const on = a.hash === `#${here?.id}`;
    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
  const active = navLinks.find((a) => a.hasAttribute('aria-current'));
  if (active) nav.style.setProperty('--x', `${active.offsetLeft}px`);
  nav.style.setProperty('--w', active ? `${active.offsetWidth / 100}` : '0');
}

let queued = false;
addEventListener('scroll', () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; update(); });
}, { passive: true });

/* foco por teclado em algo que ficou atrás da folha seguinte: rola até ele */
document.addEventListener('focusin', (e) => {
  const el = e.target as HTMLElement;
  if (!tops.length) return;
  if (pinned() && el.closest('.about') && el.matches('a:focus-visible')) { scrollTo({ top: tops.find((t) => t.id === 'sobre')!.y, behavior: 'instant' }); return; }
  const sheet = el.closest<HTMLElement>('.sheet');
  if (!moving || !sheet || !el.matches(':focus-visible')) return;
  const next = tops.find((t) => t.id === sheet.nextElementSibling?.id);
  const box = el.getBoundingClientRect();
  if (!next || box.bottom <= next.y - scrollY) return;
  const start = sheet.previousElementSibling!.getBoundingClientRect().top + scrollY;
  scrollTo({ top: start + box.top - sheet.getBoundingClientRect().top - 140, behavior: 'instant' });
});

/* ---------- menu e navegação ---------- */
const menu = $('.menu');
const menuButton = $('.menu-button');
$$('.menu a').forEach((a, i) => a.style.setProperty('--i', `${i}`));
function setMenu(open: boolean) {
  root.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', `${open}`);
  const [a, b] = $$('.menu-roll > span', menuButton);
  a.ariaHidden = `${open}`; b.ariaHidden = `${!open}`;
  menu.inert = !open;
  $('main').inert = open;
}
menuButton.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); menuButton.focus(); } });
matchMedia('(min-width: 1360px)').addEventListener('change', () => setMenu(false));

function goTo(id: string, smooth: boolean) {
  const target = tops.find((t) => t.id === id);
  if (!target) return false;
  scrollTo({ top: id === 'topo' ? 0 : target.y + (id === 'contato' ? -40 : id === 'reconhecimentos' && pinned() ? -56 : 0), behavior: smooth && moving ? 'smooth' : 'instant' });
  return true;
}
document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!link || link.classList.contains('skip')) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  const id = link.hash.slice(1);
  setMenu(false);
  if (!goTo(id, true)) return;
  e.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  const heading = document.getElementById(`t-${id.slice(0, 3)}`);
  heading?.focus({ preventScroll: true });
});

/* ---------- tema ---------- */
function paint(theme: string) {
  root.dataset.theme = theme;
  $<HTMLMetaElement>('meta[name=theme-color]').content = theme === 'dark' ? '#0f1216' : '#ffffff';
}
let vtCount = 0;
async function transition(kind: string, change: () => void) {
  if (!moving || !document.startViewTransition) { change(); return; }
  const mine = ++vtCount;
  root.dataset.vt = kind;
  const vt = document.startViewTransition(change);
  vt.ready.catch(() => {});
  await vt.finished.catch(() => {});
  if (mine === vtCount) delete root.dataset.vt;
}
let theme = root.dataset.theme!;
$$('[data-theme-switch]').forEach((button) => button.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('tema', theme); } catch {}
  transition('tema', () => paint(theme));
}));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  let saved = null;
  try { saved = localStorage.getItem('tema'); } catch {}
  if (!saved) paint((theme = e.matches ? 'dark' : 'light'));
});

/* ---------- idioma: busca a outra página e troca os textos no lugar ---------- */
const pages = new Map<string, Promise<Document>>();
const load = (path: string) => {
  if (!pages.has(path)) {
    const page = fetch(path).then((r) => { if (!r.ok) throw new Error(`${r.status}`); return r.text(); }).then((h) => new DOMParser().parseFromString(h, 'text/html'));
    page.catch(() => pages.delete(path));
    pages.set(path, page);
  }
  return pages.get(path)!;
};
const langSwitches = $$<HTMLAnchorElement>('[data-lang-switch]');
const langSwitch = langSwitches[0];
const warm = () => { load(langSwitch.pathname).catch(() => {}); };
langSwitches.forEach((a) => { a.addEventListener('pointerenter', warm); a.addEventListener('focus', warm); });

let swapping = false;
async function setLanguage(path: string, push: boolean) {
  if (swapping) return;
  swapping = true;
  try {
    const next = await load(path);
    const from = $$('[data-t]'), to = $$('[data-t]', next);
    const fromAttrs = $$('[data-ta]'), toAttrs = $$('[data-ta]', next);
    if (from.length !== to.length || fromAttrs.length !== toAttrs.length) throw new Error('páginas diferentes');

    const seen = moving ? from.filter((el, i) => {
      if (el.textContent === to[i].textContent || el.closest('[inert]')) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.bottom > 0 && r.top < innerHeight && Number(gsap.getProperty(el, 'yPercent')) === 0;
    }) : [];
    const wait = (el: HTMLElement) => Math.max(0, el.getBoundingClientRect().top / innerHeight) * 220;
    const outs = seen.map((el) => el.animate(
      [{ transform: 'none', clipPath: 'inset(0 0 0 0)' }, { transform: 'translateY(70%)', clipPath: 'inset(0 0 100% 0)' }],
      { duration: 320, delay: wait(el), easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'forwards' },
    ));
    await Promise.all(outs.map((a) => a.finished));

    from.forEach((el, i) => { el.textContent = to[i].textContent; });
    fromAttrs.forEach((el, i) => ['aria-label', 'alt', 'href', 'hreflang', 'lang'].forEach((n) => {
      const v = toAttrs[i].getAttribute(n);
      if (v !== null) el.setAttribute(n, v);
    }));
    root.lang = next.documentElement.lang;
    document.title = next.title;
    for (const s of ['meta[name=description]', 'meta[property="og:title"]', 'meta[property="og:description"]', 'meta[property="og:url"]']) $<HTMLMetaElement>(s).content = $<HTMLMetaElement>(s, next).content;
    $<HTMLLinkElement>('link[rel=canonical]').href = $<HTMLLinkElement>('link[rel=canonical]', next).href;
    if (push) history.pushState(null, '', path + location.hash);

    outs.forEach((a) => a.cancel());
    seen.forEach((el) => el.animate(
      [{ transform: 'translateY(-70%)', clipPath: 'inset(100% 0 0 0)' }, { transform: 'none', clipPath: 'inset(0 0 0 0)' }],
      { duration: 700, delay: wait(el), easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' },
    ));
    measure();
    ScrollTrigger.refresh();
  } catch {
    location.href = path;
  } finally {
    swapping = false;
  }
}
let current = location.pathname;
langSwitches.forEach((a) => a.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  e.preventDefault();
  if (swapping) return;
  current = langSwitch.pathname;
  setLanguage(current, true);
}));
addEventListener('popstate', async () => {
  if (location.pathname !== current) {
    while (swapping) await pause(50);
    current = location.pathname;
    await setLanguage(current, false);
  } else goTo(location.hash.slice(1) || 'topo', false);
});

/* ---------- foto ampliada ---------- */
const viewer = $<HTMLDialogElement>('.viewer');
const viewerImg = $<HTMLImageElement>('img', viewer);
const thumbs = $$<HTMLButtonElement>('.photo-open');
let open = -1;
let request = 0;
async function show(i: number) {
  const mine = ++request;
  open = (i + thumbs.length) % thumbs.length;
  const t = thumbs[open];
  const pre = new Image();
  pre.src = t.dataset.full!;
  await pre.decode().catch(() => {});
  if (mine !== request) return false;
  viewerImg.src = pre.src;
  viewer.dataset.k = t.dataset.k;
  viewerImg.width = Number(t.dataset.w);
  viewerImg.height = Number(t.dataset.h);
  viewerImg.alt = $('img', t).getAttribute('alt')!;
  $('p', viewer).textContent = t.parentElement!.querySelector('figcaption')!.textContent;
  return true;
}
thumbs.forEach((t) => { t.disabled = false; });
thumbs.forEach((t, i) => t.addEventListener('click', async () => {
  const clip = $('.photo-clip', t);
  if (!(await show(i)) || viewer.open) return;
  if (moving) clip.style.viewTransitionName = 'foto';
  await transition('foto', () => {
    clip.style.viewTransitionName = '';
    viewer.showModal();
    const pan = $('.viewer-pan', viewer);
    pan.scrollTo(t.dataset.k === 'carta' ? pan.scrollWidth * 0.105 : 0, 0);
    if (moving) viewerImg.style.viewTransitionName = 'foto';
  });
  viewerImg.style.viewTransitionName = '';
}));
document.querySelectorAll<HTMLElement>('[data-photo]').forEach((b) => b.addEventListener('click', () => $(`.photo-open[data-k="${b.dataset.photo}"]`).click()));
async function hide() {
  if (!viewer.open) return;
  const t = thumbs[open];
  const clip = $('.photo-clip', t);
  const r = t.getBoundingClientRect();
  const visible = r.bottom > 0 && r.top < innerHeight;
  if (moving && visible) viewerImg.style.viewTransitionName = 'foto';
  await transition('foto', () => {
    viewerImg.style.viewTransitionName = '';
    viewer.close();
    if (moving && visible) clip.style.viewTransitionName = 'foto';
  });
  clip.style.viewTransitionName = '';
}
$('[data-close]', viewer).addEventListener('click', hide);
$('[data-prev]', viewer).addEventListener('click', () => show(open - 1));
$('[data-next]', viewer).addEventListener('click', () => show(open + 1));
viewer.addEventListener('cancel', (e) => { e.preventDefault(); hide(); });
viewer.addEventListener('click', (e) => { if (e.target === viewer || (e.target as Element).classList.contains('viewer-pan')) hide(); });
viewer.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(open - 1);
  if (e.key === 'ArrowRight') show(open + 1);
});

/* ---------- movimento ---------- */
function motion() {
  // chegada: a foto assenta e o nome sobe
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from('.scene-in', { scale: 1.09, duration: 2 }, 0)
    .from('.name-word', { yPercent: 118, duration: 1.2, stagger: 0.09 }, 0.15)
    .from('.hello-line', { yPercent: 120, duration: 1 }, 0.6);

  // a mesma foto sai da tela cheia e vira o retrato do Sobre; subindo, abre de novo
  const media = gsap.matchMedia();
  media.add({ wide: WIDE, tablet: TABLET, any: '(min-width: 1px)' }, (context) => {
    const { wide: landscape, tablet } = context.conditions as Record<string, boolean>;
    if (!landscape && !tablet) {
      gsap.fromTo('.scene', { clipPath: 'inset(0px 0px 0px 0px)' }, { clipPath: () => `inset(0px ${parseFloat(getComputedStyle($('.about')).paddingLeft)}px 48px)`, ease: 'none', scrollTrigger: { trigger: '.scene', start: 'top top', end: '+=320', scrub: 0.4, invalidateOnRefresh: true } });
      return () => { $('.scene').style.clipPath = ''; };
    }
    const scene = $('.scene');
    const h = () => scene.offsetHeight;
    const margin = () => parseFloat(getComputedStyle($('.about')).paddingLeft);
    gsap.set('.about .rise', { yPercent: 118 });
    const frame = { e: 0 };
    const draw = () => {
      const { e } = frame, H = h(), W = scene.offsetWidth;
      if (tablet) {
        const top = $('.bar').offsetHeight + 8;
        const shown = $('.about').offsetTop - top;
        scene.style.clipPath = e ? `inset(0px ${margin() * e}px ${(H - shown) * e}px)` : 'none';
        scene.style.transform = e ? `translate3d(0, ${top * e}px, 0)` : 'none';
        return;
      }
      scene.style.clipPath = e ? `inset(0px ${0.2333 * H * e}px ${0.3333 * H * e}px ${(W - 0.7667 * H) * e}px)` : 'none';
      scene.style.transform = e ? `translate3d(${(0.2333 * H - margin()) * e}px, ${96 * e}px, 0)` : 'none';
    };
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.open', start: 'top top', end: () => `+=${stage.offsetHeight * 0.68}`, scrub: 0.35, invalidateOnRefresh: true, onRefresh: draw } });
    tl.to(frame, { e: 1, duration: 0.72, ease: 'power2.inOut', onUpdate: draw }, 0.04)
      .to('.leave', { yPercent: -122, duration: 0.18, ease: 'power2.in', stagger: 0.025 }, 0.04)
      .to('.about .rise', { yPercent: 0, duration: 0.26, ease: 'power3.out', stagger: 0.02 }, 0.36)
      .to({}, { duration: 0.02 }, 0.98);
    return () => { scene.style.clipPath = scene.style.transform = ''; gsap.set('.about .rise, .leave', { clearProps: 'transform' }); };
  });

  // tudo que entra também sai, nos dois sentidos da rolagem
  const add = (el: HTMLElement, box: HTMLElement, play: Reveal['play'], state: State = 'below') => {
    reveals.push({ el, box, play, state, top: 0, bottom: 0, coveredAt: Infinity });
    if (state === 'below') play('below', 0, true);
  };
  const text = (rules: HTMLElement[], drops: HTMLElement[], way = 1): Reveal['play'] => (to, delay, instant, from) => {
    const hidden = (to === 'above' ? 115 : -115) * way;
    gsap.killTweensOf([...rules, ...drops]);
    if (to !== 'in') {
      gsap.set(rules, { transformOrigin: to === 'above' ? 'right' : 'left' });
      if (instant) { gsap.set(rules, { scaleX: 0 }); gsap.set(drops, { yPercent: hidden }); return; }
      gsap.to(drops, { yPercent: hidden, duration: 0.45, ease: 'power3.in', stagger: { each: 0.03, from: 'end' } });
      gsap.to(rules, { scaleX: 0, duration: 0.6, ease: 'expo.inOut', delay: 0.15 });
      return;
    }
    if (instant) { gsap.set(rules, { scaleX: 1 }); gsap.set(drops, { yPercent: 0 }); return; }
    const back = from === 'above';
    gsap.to(rules, { scaleX: 1, duration: 0.6, ease: 'expo.out', delay });
    gsap.to(drops, { yPercent: 0, duration: 0.5, ease: 'expo.out', stagger: 0.02, delay: delay + (rules.length && !back ? 0.06 : 0) });
  };
  const picture = (clip: HTMLElement, cap: HTMLElement | null, extra = 0): Reveal['play'] => (to, delay, instant) => {
    const clipPath = { below: 'inset(0% 0% 100% 0%)', in: 'inset(0% 0% 0% 0%)', above: 'inset(100% 0% 0% 0%)' }[to];
    const inside = to === 'in';
    gsap.killTweensOf(cap ? [clip, cap] : clip);
    if (instant) { gsap.set(clip, { clipPath }); if (cap) gsap.set(cap, { opacity: inside ? 1 : 0 }); return; }
    const wait = inside ? delay + extra : 0;
    gsap.to(clip, { clipPath, duration: inside ? 0.6 : 0.4, ease: inside ? 'power4.out' : 'power3.in', delay: wait });
    if (cap) gsap.to(cap, { opacity: inside ? 1 : 0, duration: inside ? 0.6 : 0.2, delay: inside ? wait + 0.2 : 0 });
  };

  // na mídia o texto desce da linha; no resto da página ele sobe do chão
  $$('.press .row').forEach((u) => add(u, u, text($$(':scope > .rule', u), $$('.drop', u))));
  $$('main h2, .label, .unit, .job, .about').forEach((u) => {
    const drops = $$('.drop', u);
    if (drops.length) add(u, u, text([], drops, -1));
  });
  // nomes das empresas correm um pouco para o lado com a rolagem
  $$('.job').forEach((job) => gsap.fromTo($('.slide', job), { x: () => innerWidth * 0.05 }, { x: 0, ease: 'none', scrollTrigger: { trigger: job, start: 'top bottom', end: 'top 72%', scrub: 0.5, invalidateOnRefresh: true } }));
  $$('.photo:not(.wide)').forEach((f) => {
    const order = f.closest('.strip') ? [...f.closest('.strip')!.children].findIndex((n) => n.contains(f)) * 0.05 : 0;
    add(f, f, picture($('.photo-clip', f), $('figcaption', f), order));
    gsap.fromTo($('img', f), { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'center 40%', scrub: 0.8 } });
  });

  // o azul nasce na largura da tabela e abre até as bordas
  const pad = () => getComputedStyle(root).getPropertyValue('--pad') && parseFloat(getComputedStyle($('.sheet')).paddingLeft);
  gsap.fromTo('.experience', { clipPath: () => `inset(0px ${pad()}px 0px ${pad()}px)` }, {
    clipPath: 'inset(0px 0px 0px 0px)', ease: 'none',
    scrollTrigger: { trigger: '.experience', start: 'top 92%', end: 'top 25%', scrub: 0.5, invalidateOnRefresh: true },
  });
  // a folha de trás escurece enquanto a próxima cobre
  ([['.recognition', '.experience'], ['.experience', '.last']] as const).forEach(([back, front]) => {
    gsap.to($('.veil', $(back)), { opacity: 0.26, ease: 'none', scrollTrigger: { trigger: front, start: 'top bottom', end: 'top top', scrub: true } });
  });
  // formatura cresce até ocupar a largura
  gsap.fromTo('.wide .photo-clip', { clipPath: 'inset(14% 24% 14% 24%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.wide', start: 'top 95%', end: 'top 28%', scrub: 0.7 } });
  gsap.fromTo('.wide img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.wide', start: 'top 95%', end: 'top 10%', scrub: 0.7 } });
}

async function start() {
  await Promise.race([document.fonts.ready, pause(1200)]);
  measure();
  try { if (moving) motion(); } catch (error) { root.classList.remove('anim'); console.error(error); }
  root.classList.add('ready');
  measure();
  ScrollTrigger.refresh();
  // só numa visita nova: ao recarregar ou voltar, o navegador já devolve a posição
  const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  const id = location.hash.slice(1);
  if (id && (!visit || visit.type === 'navigate')) goTo(id, false);
  let w = innerWidth;
  new ResizeObserver(() => { measure(); }).observe($('main'));
  addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; measure(); ScrollTrigger.refresh(); } else measure(); });
  addEventListener('load', () => { measure(); ScrollTrigger.refresh(); });
  // com a página aberta, busca o resto das fotos: o recorte da animação faria cada uma carregar só ao aparecer
  const photosNow = () => $$<HTMLImageElement>('.photo img').forEach((img) => { img.loading = 'eager'; });
  if (document.readyState === 'complete') photosNow(); else addEventListener('load', photosNow);
}
ScrollTrigger.config({ ignoreMobileResize: true });
start();
