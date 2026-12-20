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

  const teamGrid = document.querySelector("[data-team-grid]");
  const teamEmpty = document.querySelector("[data-team-empty]");
  const teamFilterBar = document.querySelector("[data-team-filters]");
  if (teamGrid) {
    const members = Array.isArray(cfg.team && cfg.team.members) ? cfg.team.members : [];
    if (teamFilterBar) teamFilterBar.hidden = !members.length;
    const safeUrl = (val) => {
      if (!val || typeof val !== "string") return "";
      try {
        const parsed = new URL(val, window.location.href);
        return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "";
      } catch (_) {
        return "";
      }
    };
    const initials = (name) =>
      String(name || "")
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p.charAt(0).toUpperCase())
        .join("") || "CM";

    const renderTeam = (filter) => {
      const list = filter === "all" ? members : members.filter((m) => (m.category || "").toLowerCase() === filter);
      teamGrid.innerHTML = "";
      if (!list.length) {
        teamGrid.hidden = true;
        if (teamEmpty) teamEmpty.hidden = false;
        return;
      }
      if (teamEmpty) teamEmpty.hidden = true;
      teamGrid.hidden = false;
      list.forEach((m) => {
        const card = document.createElement("article");
        card.className = "team-card";

        const head = document.createElement("div");
        head.className = "team-card-head";

        const photoHref = safeUrl(m.photoUrl);
        if (photoHref) {
          const img = document.createElement("img");
          img.className = "team-avatar";
          img.src = photoHref;
          img.alt = m.name || "Team member";
          head.appendChild(img);
        } else {
          const av = document.createElement("div");
          av.className = "team-avatar";
          av.setAttribute("aria-hidden", "true");
          av.textContent = initials(m.name);
          head.appendChild(av);
        }

        const titleWrap = document.createElement("div");
        if (m.role) {
          const role = document.createElement("span");
          role.className = "team-role";
          role.textContent = m.role;
          titleWrap.appendChild(role);
        }
        const name = document.createElement("h3");
        name.textContent = m.name || "";
        titleWrap.appendChild(name);
        head.appendChild(titleWrap);
        card.appendChild(head);

        if (m.bio) {
          const bio = document.createElement("p");
          bio.textContent = m.bio;
          card.appendChild(bio);
        }

        const profileHref = safeUrl(m.profileUrl);
        if (m.location || profileHref) {
          const meta = document.createElement("div");
          meta.className = "team-card-meta";
          const loc = document.createElement("span");
          loc.textContent = m.location || "";
          meta.appendChild(loc);
          if (profileHref) {
            const link = document.createElement("a");
            link.href = profileHref;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Profile ↗";
            meta.appendChild(link);
          }
          card.appendChild(meta);
        }

        teamGrid.appendChild(card);
      });
    };

    if (teamFilterBar) {
      teamFilterBar.querySelectorAll("[data-team-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.teamFilter;
          teamFilterBar.querySelectorAll("[data-team-filter]").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });
          renderTeam(key);
        });
      });
    }
    renderTeam("all");
  }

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
