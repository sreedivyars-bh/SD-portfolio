/**
 * Portfolio Interactivity & Content Hydration
 * Reads from window.PORTFOLIO_DATA (defined in data/profile.js)
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    return;
  }

  /** Helper to create an element with optional className and textContent */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  /** Render Hero Profile Pills */
  function renderProfilePills() {
    const container = document.getElementById("hero-profile-pills");
    if (!container || !Array.isArray(data.links)) return;

    data.links.forEach((item) => {
      const li = el("li");
      const a = el("a", "profile-pill", item.label);
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", `${item.label} (opens in a new tab)`);
      li.appendChild(a);
      container.appendChild(li);
    });
  }

  /** Render Skill Groups */
  function renderSkillGroups() {
    const container = document.getElementById("skills-grid");
    if (!container || !Array.isArray(data.skillGroups)) return;

    data.skillGroups.forEach((group) => {
      const card = el("article", "skill-card");
      card.appendChild(el("h3", "skill-card-title", group.category));
      card.appendChild(el("p", "skill-card-desc", group.description));

      const ul = el("ul", "skill-tags");
      group.items.forEach((skill) => {
        ul.appendChild(el("li", "skill-tag", skill));
      });
      card.appendChild(ul);
      container.appendChild(card);
    });
  }

  /** Render Courses Taught */
  function renderCourses() {
    const list = document.getElementById("courses-list");
    const count = document.getElementById("courses-count");
    if (!list || !Array.isArray(data.coursesTaught)) return;

    if (count) {
      count.textContent = `${data.coursesTaught.length} Subjects`;
    }

    data.coursesTaught.forEach((course) => {
      list.appendChild(el("li", "course-item", course));
    });
  }

  /** Render Featured Research Cards */
  function renderFeaturedResearch() {
    const grid = document.getElementById("featured-research-grid");
    if (!grid || !Array.isArray(data.featuredResearch)) return;

    data.featuredResearch.forEach((work) => {
      const card = el("article", "research-card");

      const meta = el("div", "research-meta");
      meta.appendChild(el("span", "research-year", work.year));
      meta.appendChild(el("span", "research-venue", work.venue));
      card.appendChild(meta);

      card.appendChild(el("h3", "research-title", work.title));
      card.appendChild(el("p", "research-subtitle", work.subtitle));

      const narrative = el("div", "research-narrative");

      const fields = [
        ["Focus: ", work.problem],
        ["Approach: ", work.approach],
        ["Contribution: ", work.contribution],
      ];
      fields.forEach(([label, text]) => {
        const p = el("p");
        p.appendChild(el("strong", "", label));
        p.appendChild(document.createTextNode(text));
        narrative.appendChild(p);
      });
      card.appendChild(narrative);

      const footer = el("div", "research-footer");
      const tagsWrap = el("div", "research-tags");
      work.tags.forEach((tag) => {
        tagsWrap.appendChild(el("span", "research-tag", tag));
      });
      footer.appendChild(tagsWrap);

      if (work.link) {
        const a = el("a", "research-link", `${work.linkLabel || "View Paper"} ↗`);
        a.href = work.link;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        footer.appendChild(a);
      }

      card.appendChild(footer);
      grid.appendChild(card);
    });
  }

  /** Render Publications Archive with Filtering */
  function renderPublications(filterType = "all") {
    const list = document.getElementById("publications-list");
    if (!list || !Array.isArray(data.publications)) return;

    list.innerHTML = "";

    const filtered =
      filterType === "all"
        ? data.publications
        : data.publications.filter((pub) => pub.type === filterType);

    filtered.forEach((pub) => {
      const li = el("li", "pub-item");
      li.appendChild(el("span", "pub-year", pub.year));

      const main = el("div");
      const titleLink = el("a", "pub-title", pub.title);
      titleLink.href = pub.url;
      titleLink.target = "_blank";
      titleLink.rel = "noopener noreferrer";
      main.appendChild(titleLink);
      main.appendChild(el("span", "pub-venue", pub.venue));
      li.appendChild(main);

      const badgeClass =
        pub.type === "journal" ? "pub-badge is-journal" : "pub-badge";
      li.appendChild(
        el("span", badgeClass, pub.type === "journal" ? "Journal" : "Conference")
      );

      list.appendChild(li);
    });
  }

  /** Setup Publication Filter Tabs */
  function setupPublicationFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        renderPublications(btn.dataset.filter || "all");
      });
    });
  }

  /** Render Experience Timeline */
  function renderExperience() {
    const timeline = document.getElementById("experience-timeline");
    if (!timeline || !Array.isArray(data.experience)) return;

    data.experience.forEach((item) => {
      const li = el("li", "timeline-item");
      li.appendChild(el("div", "timeline-period", item.period));
      li.appendChild(el("h4", "timeline-role", item.role));
      li.appendChild(el("div", "timeline-org", item.organization));
      li.appendChild(el("p", "timeline-summary", item.summary));
      timeline.appendChild(li);
    });
  }

  /** Render Education Cards */
  function renderEducation() {
    const list = document.getElementById("education-list");
    if (!list || !Array.isArray(data.education)) return;

    data.education.forEach((edu) => {
      const card = el("article", "edu-card");
      const top = el("div", "edu-top");
      top.appendChild(el("h4", "edu-degree", edu.degree));
      top.appendChild(el("span", "edu-year", edu.year));
      card.appendChild(top);
      card.appendChild(el("p", "edu-inst", edu.institution));
      list.appendChild(card);
    });
  }

  /** Render Workshops & Setup Accordion */
  function setupWorkshops() {
    const list = document.getElementById("workshops-list");
    const toggle = document.getElementById("workshops-toggle");
    const panel = document.getElementById("workshops-panel");
    if (!list || !toggle || !panel || !Array.isArray(data.workshops)) return;

    data.workshops.forEach((title) => {
      list.appendChild(el("li", "", title));
    });

    toggle.addEventListener("click", () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isExpanded));
      panel.hidden = isExpanded;
      const icon = toggle.querySelector(".toggle-icon");
      if (icon) icon.textContent = isExpanded ? "+" : "−";
    });
  }

  /** Render Contact Links */
  function renderContactLinks() {
    const list = document.getElementById("contact-links-list");
    if (!list || !Array.isArray(data.links)) return;

    data.links.forEach((item) => {
      const li = el("li", "contact-link-item");
      const a = el("a");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.appendChild(el("span", "", `${item.label} ↗`));
      a.appendChild(el("span", "contact-link-handle", item.handle));
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  /** Copy Email Button */
  function setupCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    const feedback = document.getElementById("copy-feedback");
    if (!btn || !feedback) return;

    btn.addEventListener("click", async () => {
      const email = btn.dataset.email || data.profile.email;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.setAttribute("readonly", "");
          temp.style.position = "absolute";
          temp.style.left = "-9999px";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        feedback.textContent = "Copied to clipboard";
        setTimeout(() => {
          feedback.textContent = "";
        }, 2600);
      } catch {
        feedback.textContent = email;
      }
    });
  }

  /** Mobile Navigation Drawer */
  function setupMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /** Theme Toggle (Light / Dark) */
  function setupThemeToggle() {
    const toggle = document.getElementById("theme-toggle");
    const themeMeta = document.getElementById("theme-color-meta");
    if (!toggle) return;

    function applyTheme(theme) {
      const isDark = theme === "dark";
      if (isDark) {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
      if (themeMeta) {
        themeMeta.setAttribute("content", isDark ? "#071310" : "#f8faf8");
      }
    }

    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyTheme(current);

    toggle.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (e) {}
    });
  }

  /** Footer Year */
  function setCurrentYear() {
    const yearNode = document.getElementById("current-year");
    if (yearNode) {
      yearNode.textContent = String(new Date().getFullYear());
    }
  }

  // Initialize
  renderProfilePills();
  renderSkillGroups();
  renderCourses();
  renderFeaturedResearch();
  renderPublications("all");
  setupPublicationFilters();
  renderExperience();
  renderEducation();
  setupWorkshops();
  renderContactLinks();
  setupCopyEmail();
  setupMobileNav();
  setupThemeToggle();
  setCurrentYear();
})();
