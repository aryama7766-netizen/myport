/**
 * Classic Developer Portfolio - Interactivity
 * Handles mobile navbar auto-collapse, active nav link highlight,
 * contact form validation, and dynamic footer year.
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Collapse mobile navbar after clicking a link
  const navbarCollapse = document.getElementById("navbarNav");
  const navLinks = document.querySelectorAll("#mainNavbar .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
      }
    });
  });

  // 3. Active nav link highlighting on scroll
  const navTargets = Array.from(navLinks)
    .map((link) => {
      const href = link.getAttribute("href");
      return href && href.startsWith("#") ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 110;
    let currentId = "home";

    navTargets.forEach((section) => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (scrollPos >= top) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // 4. Bootstrap Contact Form Validation
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        if (formFeedback) formFeedback.classList.add("d-none");
        return;
      }

      contactForm.classList.remove("was-validated");
      contactForm.reset();
      if (formFeedback) formFeedback.classList.remove("d-none");
    });
  }
});
