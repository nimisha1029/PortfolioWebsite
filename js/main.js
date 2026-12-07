(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => [...c.querySelectorAll(s)];

  // Page-load curtain
  addEventListener('load', () => setTimeout(() => document.body.classList.add('ready'), 350));

  // Reveal on scroll (staggered)
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  $('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });

  // Scroll progress bar + active nav link
  const bar = document.querySelector('.progress');
  const links = $('.nav a[href^="#"]');
  const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    let current = '';
    sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) current = '#' + s.id; });
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === current && current !== '#top'));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Floating chips: gentle mouse parallax
  if (!reduce && matchMedia('(hover:hover)').matches) {
    const chips = $('.float');
    addEventListener('mousemove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      chips.forEach(c => {
        const d = +c.dataset.depth;
        c.style.transform = `translate(${x * d}px, ${y * d}px)`;
      });
    });
  }
})();
