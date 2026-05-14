/* =========================================================
   BanglaBrowser — Landing Page Scripts
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Year in footer ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky navbar shadow on scroll ---------- */
  const navbar = document.getElementById("navbar");
  const onScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 8) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  const closeMenu = () => {
    if (!navToggle || !navLinks) return;
    navToggle.classList.remove("open");
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.matchMedia("(max-width: 768px)").matches) closeMenu();
      });
    });

    document.addEventListener("click", (e) => {
      if (!navLinks.classList.contains("open")) return;
      const target = e.target;
      if (
        target instanceof Element &&
        !navLinks.contains(target) &&
        !navToggle.contains(target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) closeMenu();
    });
  }

  /* ---------- Smooth scroll for hash links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* ---------- Reveal-on-scroll ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Subtle parallax on the browser mockup ---------- */
  const mockup = document.querySelector(".browser-mockup");
  if (mockup && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let raf = 0;
    let pendingX = 0;
    let pendingY = 0;

    const apply = () => {
      raf = 0;
      mockup.style.transform =
        `perspective(1800px) rotateX(${1.5 - pendingY * 1.5}deg) rotateY(${pendingX * 1.5}deg)`;
    };

    const onMove = (e) => {
      const rect = mockup.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      pendingX = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width / 2)));
      pendingY = Math.max(-1, Math.min(1, (e.clientY - cy) / (rect.height / 2)));
      if (!raf) raf = requestAnimationFrame(apply);
    };

    const reset = () => {
      pendingX = 0;
      pendingY = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    if (window.matchMedia("(min-width: 769px)").matches) {
      mockup.addEventListener("mousemove", onMove);
      mockup.addEventListener("mouseleave", reset);
    }
  }

  /* ---------- Download button feedback ---------- */
  document
    .querySelectorAll('a.btn[href="#"]')
    .forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const href = btn.getAttribute("href");
        if (href === "#") {
          e.preventDefault();
          const original = btn.innerHTML;
          btn.style.pointerEvents = "none";
          btn.innerHTML =
            '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Coming soon';
          setTimeout(() => {
            btn.innerHTML = original;
            btn.style.pointerEvents = "";
          }, 1600);
        }
      });
    });
})();
