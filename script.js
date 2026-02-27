const items = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15 }
);

items.forEach((item, index) => {
  item.style.transitionDelay = `${index * 0.08}s`;
  observer.observe(item);
});
