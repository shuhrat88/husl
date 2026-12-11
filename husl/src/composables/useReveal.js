// v-reveal: fades an element in the first time it scrolls into view.
// Without IntersectionObserver the element is shown straight away, so content is never withheld.
let observer = null;

const getObserver = () => {
  if (observer || typeof IntersectionObserver === 'undefined') return observer;
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
  return observer;
};

export const vReveal = {
  mounted(el, binding) {
    el.classList.add('reveal');
    if (binding.value?.delay) el.style.setProperty('--reveal-delay', `${binding.value.delay}ms`);
    const io = getObserver();
    if (!io) {
      el.classList.add('is-visible');
      return;
    }
    io.observe(el);
  },
  unmounted(el) {
    observer?.unobserve(el);
  },
};
