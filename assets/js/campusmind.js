(function () {
  "use strict";
  const cfg = window.CAMPUSMIND_CONFIG || {};

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    const close = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    };
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
  }

  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  document.querySelectorAll("[data-year],[data-current-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  const platformLink = document.querySelector("[data-platform-link]");
  const rawPlatformUrl = cfg.platform && cfg.platform.currentUrl;
  if (platformLink && rawPlatformUrl) {
    try {
      const url = new URL(rawPlatformUrl, window.location.href);
      if (url.protocol === "https:") {
        platformLink.href = url.href;
        platformLink.target = "_blank";
        platformLink.rel = "noopener noreferrer";
      }
    } catch (_) {}
  }

  document.querySelectorAll("[data-module-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.moduleFilter;
      document.querySelectorAll("[data-module-filter]").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      document.querySelectorAll("[data-institution-card]").forEach((card) => {
        card.hidden = key !== "all" && !card.dataset.modules.split("|").includes(key);
      });
    });
  });

  document.querySelectorAll("[data-faq]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      if (panel) panel.hidden = open;
    });
  });

  const revealTargets = document.querySelectorAll(
    ".pillar-card, .workflow-step, .role-card, .value-grid article, .foundation-card, .implementation-timeline article"
  );
  if (revealTargets.length) {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
    } else {
      document.body.classList.add("reveal-ready");
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
      );
      revealTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add("is-visible");
        } else {
          observer.observe(el);
        }
      });
    }
  }
})();
