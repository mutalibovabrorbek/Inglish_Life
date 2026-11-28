/* ==========================================================================
   ENGLISH LIFE - GLOBAL UI INTERACTIONS (THEME, NAV, SLIDER, LIGHTBOX)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Preloader
  const preloader = document.getElementById("preloader");
  if (preloader) {
    setTimeout(() => preloader.classList.add("hidden"), 350);
  }

  // 2. Dark / Light Theme Persistence
  const savedTheme = localStorage.getItem("englishLifeTheme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcons(savedTheme);

  document.querySelectorAll(".theme-toggle").forEach(btn => {
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("englishLifeTheme", next);
      updateThemeIcons(next);
    });
  });

  // 3. Mobile Hamburger Menu
  const hamburger = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // 4. Sticky Navbar Shadow & Back-to-Top Visibility
  const navbar = document.querySelector(".navbar");
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar?.classList.add("scrolled");
    } else {
      navbar?.classList.remove("scrolled");
    }

    if (backToTop) {
      if (window.scrollY > 450) {
        backToTop.classList.add("visible");
      } else {
        backToTop.classList.remove("visible");
      }
    }
  });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 5. Testimonial Slider
  const slides = document.querySelectorAll(".testimonial-slide");
  const prevSlideBtn = document.getElementById("prevReview");
  const nextSlideBtn = document.getElementById("nextReview");
  let currentSlide = 0;

  function showSlide(index) {
    if (slides.length === 0) return;
    slides.forEach(s => s.classList.remove("active"));
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
  }

  prevSlideBtn?.addEventListener("click", () => showSlide(currentSlide - 1));
  nextSlideBtn?.addEventListener("click", () => showSlide(currentSlide + 1));

  if (slides.length > 1) {
    setInterval(() => showSlide(currentSlide + 1), 6500);
  }

  // 6. Gallery Lightbox
  const lightbox = document.getElementById("galleryLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const caption = item.getAttribute("data-caption") || img.alt;
      if (lightbox && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxCaption.textContent = caption;
        lightbox.classList.add("open");
      }
    });
  });

  lightboxClose?.addEventListener("click", () => lightbox.classList.remove("open"));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("open");
  });
});

function updateThemeIcons(theme) {
  document.querySelectorAll(".theme-toggle i").forEach(icon => {
    icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  });
}