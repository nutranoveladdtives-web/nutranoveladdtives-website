/* Nutranovel — Research & Development page: library tabs + image parallax */
export default function init() {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Research library entries — replace with published content */
  const LIBRARY = {
    trials: [
      { cat: 'Field Trial', title: 'Lamissure in broilers — gut integrity trial', desc: 'Trial design, objectives and outcomes to be added once approved for publication.' },
      { cat: 'In vitro', title: 'Barrier protection of the lamina propria', desc: 'Laboratory study summary to be added once approved for publication.' },
      { cat: 'Field Trial', title: 'Phytogenics in swine performance', desc: 'Trial summary to be added once approved for publication.' },
    ],
    blog: [
      { cat: 'Blog', title: 'What are phytogenic feed additives?', desc: 'How plant-derived botanicals are used in modern animal nutrition.' },
      { cat: 'Blog', title: 'From botanical to feed formulation', desc: 'The journey from plant material to a finished feed-additive solution.' },
      { cat: 'Blog', title: 'Working with the feed industry', desc: 'How Nutranovel collaborates on solutions for the livestock sector.' },
    ],
    posters: [
      { cat: 'Poster · GA', title: 'Scientific poster — title to be added', desc: 'Featured at GA. Abstract and download to be added.' },
      { cat: 'Poster · Livestock & Poultry', title: 'Scientific poster — title to be added', desc: 'Featured at Livestock & Poultry. Abstract and download to be added.' },
    ],
    articles: [
      { cat: 'Article', title: 'Published article — title to be added', desc: 'Publication, authors and a short abstract of the approved article.' },
      { cat: 'Article', title: 'Published article — title to be added', desc: 'Publication, authors and a short abstract of the approved article.' },
    ],
  };


  /* Research library tabs */
  const rList = $('#rList'), rTabs = $$('.rtabs button');
  const arrow = '<svg class="ic ic--sm"><use href="#i-arrow"/></svg>';
  const renderLib = k => {
    rList.innerHTML = LIBRARY[k].map(x => `
      <a class="ritem" href="#research">
        <span class="ritem__cat">${x.cat}</span>
        <h3>${x.title}</h3>
        <p>${x.desc}</p>
        <span class="ritem__go">${k === 'blog' ? 'Read' : 'Download'} ${arrow}</span>
      </a>`).join('');
  };
  const ind = $('.rtabs__ind');
  const moveInd = () => {
    const b = $('.rtabs button.is-on');
    ind.style.setProperty('--x', b.offsetLeft + 'px');
    ind.style.setProperty('--y', (b.offsetTop + b.offsetHeight - 3) + 'px');
    ind.style.setProperty('--w', b.offsetWidth + 'px');
  };
  rTabs.forEach(b => b.addEventListener('click', () => {
    rTabs.forEach(t => { t.classList.toggle('is-on', t === b); t.setAttribute('aria-selected', t === b); });
    renderLib(b.dataset.k);
    moveInd();
  }));
  renderLib('trials');
  moveInd();
  addEventListener('resize', moveInd);
  document.fonts?.ready.then(moveInd);

  /* gentle parallax on the lab photo */
  const rdImg = $('.rd__img'), rdPic = $('.rd__img img');
  if (rdImg && !reduce) {
    let ticking = false;
    const onFrame = () => {
      ticking = false;
      const r = rdImg.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) {
        const t = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -0.5 … 0.5
        rdPic.style.setProperty('--pyimg', `${(t * -40).toFixed(1)}px`);
      }
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onFrame); } }, { passive: true });
    onFrame();
  }
}
