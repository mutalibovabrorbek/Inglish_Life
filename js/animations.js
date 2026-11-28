/* ==========================================================================
   ENGLISH LIFE - SCROLL REVEAL & COUNTER ANIMATIONS
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Scroll Reveal Observer
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => revealObserver.observe(el));

  // 2. Animated Statistics Counter
  const counters = document.querySelectorAll(".counter");
  let countersStarted = false;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = +counter.getAttribute("data-target");
      const suffix = counter.getAttribute("data-suffix") || "";
      const duration = 1600;
      const stepTime = 20;
      const steps = duration / stepTime;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = target + suffix;
          clearInterval(timer);
        } else {
          counter.textContent = Math.ceil(current) + suffix;
        }
      }, stepTime);
    });
  };

  const statsSection = document.querySelector(".hero-stats");
  if (statsSection && counters.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !countersStarted) {
        countersStarted = true;
        animateCounters();
      }
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
  }
});