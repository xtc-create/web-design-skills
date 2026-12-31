// Text effects without a library. Each one ends with the plain text back in the page, also when motion is off.
// shortcut: works on plain text only, a link or <em> inside the element is lost. Split the sentence into several elements if you need one.
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const OUT = 'cubic-bezier(.2, .7, .1, 1)';
const letters = (s) => [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s)].map((x) => x.segment);
const span = (className, text = '') => Object.assign(document.createElement('span'), { className, textContent: text });

// Screen readers get the sentence once. The moving pieces are hidden from them.
function split(el, by, kind) {
  const text = el.textContent;
  const show = span('');
  show.ariaHidden = 'true';
  const pieces = [];
  // A line may also break after a hyphen, as in normal text.
  for (const part of text.split(/(\s+)|(?<=[-–—])/).filter(Boolean)) {
    if (!part.trim()) { show.append(part); continue; }
    const word = span(`k-word ${kind}`);
    for (const bit of by === 'word' ? [part] : letters(part)) {
      const p = span('k-piece', bit);
      word.append(p);
      pieces.push(p);
    }
    show.append(word);
  }
  el.replaceChildren(span('k-read', text), show);
  // Letters that turn or change keep the width they have in the finished text, so the line does not shake.
  if (kind === 'k-fixed') {
    const widths = pieces.map((p) => p.getBoundingClientRect().width);
    pieces.forEach((p, i) => Object.assign(p.style, { display: 'inline-block', width: `${widths[i]}px`, textAlign: 'center' }));
  }
  return { pieces, done: () => { el.textContent = text; } };
}

async function play(el, by, kind, frames, { step, ms, easing = OUT }) {
  if (calm()) return;
  const { pieces, done } = split(el, by, kind);
  await Promise.allSettled(pieces.map((p, i) => p.animate(frames, { duration: ms, delay: i * step, easing, fill: 'backwards' }).finished));
  done();
}

/** Words come up from behind an edge. For the main headline. */
export const rise = (el, { by = 'word', step = 60, ms = 700 } = {}) => play(el, by, 'k-mask', [{ transform: 'translateY(120%)' }, { transform: 'none' }], { step, ms });

/** Letters turn over like cards. For short labels, up to about 12 letters. */
export const flip = (el, { step = 40, ms = 520 } = {}) => play(el, 'letter', 'k-fixed', [{ transform: 'perspective(6em) rotateX(-95deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { step, ms });

/** Letters appear one after another. All letters take their space from the start, so nothing below moves. */
export const type = (el, { step = 40 } = {}) => play(el, 'letter', 'k-flat', [{ opacity: 0 }, { opacity: 0, offset: 0.99 }, { opacity: 1 }], { step, ms: 40, easing: 'linear' });

const tick = (ms, draw) => new Promise((end) => {
  const t0 = performance.now();
  const frame = (now) => {
    const t = Math.min(1, Math.max(0, (now - t0) / ms));
    draw(t);
    if (t < 1) requestAnimationFrame(frame); else end();
  };
  requestAnimationFrame(frame);
});

/** Random letters settle into the real ones, from left to right. For codes, names and technical labels. */
export async function decode(el, { ms = 900 } = {}) {
  if (calm()) return;
  const { pieces, done } = split(el, 'letter', 'k-fixed');
  const real = pieces.map((p) => p.textContent);
  // It shuffles its own letters, so the font always has them.
  await tick(ms, (t) => pieces.forEach((p, i) => { p.textContent = t * 1.3 - (i / real.length) * 0.8 > 0.5 ? real[i] : real[Math.floor(Math.random() * real.length)]; }));
  done();
}

/** Counts up to a number that is already in the page, for example <b data-to="1200">1,200</b>. */
export async function count(el, { from = 0, ms = 1200, to = Number(el.dataset.to), format = new Intl.NumberFormat(document.documentElement.lang || undefined).format } = {}) {
  if (!Number.isFinite(to)) throw new TypeError('count: data-to is not a number');
  const places = String(to).split('.')[1]?.length ?? 0;
  if (!calm()) {
    // It keeps the width of the finished number, and digits of equal width stop it from shaking.
    const { width } = el.getBoundingClientRect();
    const before = el.style.cssText;
    Object.assign(el.style, { display: 'inline-block', width: `${width}px`, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' });
    await tick(ms, (t) => { el.textContent = format(Number((from + (to - from) * (1 - (1 - t) ** 4)).toFixed(places))); });
    el.style.cssText = before;
  }
  el.textContent = format(to);
}

/** Changes one word in a sentence: swap(el, ['faster', 'safer', 'together']). Goes round once and rests on the last word. Returns stop(). */
export function swap(el, words, { every = 2200, ms = 420, rounds = 1 } = {}) {
  const last = words.at(-1);
  if (calm()) { el.textContent = last; return () => {}; }
  // Every word lies in the same grid cell, so the widest one sets the width.
  const show = span('k-stack');
  show.ariaHidden = 'true';
  const all = words.map((w) => { const s = span('k-piece', w); s.style.opacity = 0; show.append(s); return s; });
  all[0].style.opacity = 1;
  el.replaceChildren(span('k-read', last), show);
  let n = 0;
  const stop = () => { clearInterval(timer); el.textContent = last; };
  const timer = setInterval(() => {
    if (document.hidden) return;
    const old = all[n % all.length], next = all[++n % all.length];
    old.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-.5em)' }], { duration: ms * 0.6, easing: 'ease-in' });
    old.style.opacity = 0;
    const move = next.animate([{ opacity: 0, transform: 'translateY(.5em)' }, { opacity: 1, transform: 'none' }], { duration: ms, delay: ms * 0.35, easing: OUT, fill: 'backwards' });
    next.style.opacity = 1;
    if (n >= words.length * rounds - 1) { clearInterval(timer); move.finished.then(stop, () => {}); }
  }, every);
  return stop;
}

/** Runs something once, when the element is half in view: whenSeen(el, rise). For the CSS effects: whenSeen(el, (e) => e.classList.add('k-on')). */
export function whenSeen(el, run) {
  const eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { eye.disconnect(); run(el); } }, { threshold: 0.5 });
  eye.observe(el);
}
