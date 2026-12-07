(() => {
  const $ = (selector, context = document) => [...context.querySelectorAll(selector)];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    $('.reveal').forEach((element, index) => {
      element.style.transitionDelay = `${(index % 3) * 80}ms`;
      observer.observe(element);
    });
  } else {
    $('.reveal').forEach(element => element.classList.add('in'));
  }

  const links = $('.nav a[href^="#"]');
  const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  const updateActiveLink = () => {
    let current = '';
    sections.forEach(section => {
      if (section.getBoundingClientRect().top < window.innerHeight * 0.4) current = `#${section.id}`;
    });
    links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === current && current !== '#top'));
  };
  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
})();
