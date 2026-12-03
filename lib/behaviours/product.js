/* Nutranovel — ProKooL® page: bottle tilt, expanding Key Benefits panels (runs after chrome.js) */
export default function init() {
  const { $, $$, reduce, fine } = window.NN;

  /* Banner: the bottle leans toward the cursor */
  const stage = $('#pkStage'), bottle = $('#pkBottle');
  if (fine && !reduce) {
    stage.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      bottle.style.setProperty('--ry', `${(x * 18).toFixed(1)}deg`);
      bottle.style.setProperty('--rx', `${(-y * 10).toFixed(1)}deg`);
    });
    stage.addEventListener('pointerleave', () => { bottle.style.setProperty('--ry', '0deg'); bottle.style.setProperty('--rx', '0deg'); });
  }

  /* Key Benefits: the open panel advances by itself; hovering or clicking a panel opens it */
  const wrap = $('#pkBen');
  if (!wrap) return;  // pages using the all-at-once benefits layout have no slider
  const panels = $$('.pkx__p', wrap), hits = $$('.pkx__hit', wrap), num = $('#pkNum');
  const DUR = 7000;
  const wide = matchMedia('(min-width: 901px)');
  wrap.style.setProperty('--dur', `${DUR / 1000}s`);
  let cur = 0, timer = null, paused = false, inView = false;
  const show = i => {
    cur = (i + panels.length) % panels.length;
    panels.forEach((p, k) => {
      const on = k === cur;
      p.classList.toggle('is-on', on);
      hits[k].setAttribute('aria-selected', on);
      hits[k].tabIndex = on ? 0 : -1;
      if (on) { const bar = $('.pkx__bar em', p); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
    });
    num.textContent = String(cur + 1).padStart(2, '0');
  };
  const schedule = () => {
    clearTimeout(timer);
    if (reduce || paused || !inView || !wide.matches) return;
    timer = setTimeout(() => { show(cur + 1); schedule(); }, DUR);
  };
  hits.forEach((h, k) => {
    h.addEventListener('click', () => { show(k); schedule(); });
    // desktop: just pointing at a collapsed panel opens it
    h.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && k !== cur) { clearTimeout(h.t); h.t = setTimeout(() => show(k), 160); } });
    h.addEventListener('pointerleave', () => clearTimeout(h.t));
  });
  $('#pkPrev').addEventListener('click', () => { show(cur - 1); schedule(); });
  $('#pkNext').addEventListener('click', () => { show(cur + 1); schedule(); });
  wrap.addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    show(cur + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1));
    hits[cur].focus();
    schedule();
  });
  wrap.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { paused = true; wrap.classList.add('is-paused'); clearTimeout(timer); } });
  wrap.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { paused = false; wrap.classList.remove('is-paused'); schedule(); } });
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) schedule(); else clearTimeout(timer); }, { threshold: .35 }).observe(wrap);
  wide.addEventListener('change', schedule);
}
