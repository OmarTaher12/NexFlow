// ── Scroll reveal ──
const reveals = document.querySelectorAll('.scroll-reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => io.observe(el));

// ── Navbar shrink on scroll ──
window.addEventListener('scroll', () => {
  document.querySelector('.nexnav').style.padding =
    window.scrollY > 60 ? '10px 0' : '18px 0';
});

// ── Animate bars on hero load ──
document.querySelectorAll('.bar').forEach((bar, i) => {
  bar.style.animationDelay = `${i * 60}ms`;
});