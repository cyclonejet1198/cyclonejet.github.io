const resources = [
  { type: "Documentation", title: "Brand Guidelines", description: "Logos, typography, and approved visual standards.", access: "employee", image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=82" },
  { type: "Artwork", title: "Campaign Artwork Pack", description: "Current artwork assets for internal campaigns.", access: "employee", image: "https://images.unsplash.com/photo-1573164574511-73c773193279?auto=format&fit=crop&w=900&q=82" },
  { type: "Campaign", title: "Campaign Resource Library", description: "Plans, toolkits, and campaign materials.", access: "employee", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=82" },
  { type: "Publication", title: "Corporate Publications", description: "Reports, brochures, and official publications.", access: "all", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=82" },
  { type: "Video", title: "Organisation Videos", description: "Latest talks and recorded corporate videos.", access: "all", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=82" },
  { type: "Communication", title: "Media and Press Resources", description: "Approved media information and public links.", access: "all", image: "https://images.unsplash.com/photo-1573164574397-dd250bc8a598?auto=format&fit=crop&w=900&q=82" }
];

const app = document.querySelector("#app");

function brandLogo() {
  return `
    <svg class="brand-logo" viewBox="0 0 190 104" role="img" aria-label="MRI Real Estate Software">
      <text x="0" y="75" class="brand-letter brand-m">m</text>
      <text x="82" y="75" class="brand-letter brand-r">r</text>
      <rect x="130" y="34" width="16" height="41" rx="2" class="brand-m" />
      <circle cx="138" cy="18" r="8" class="brand-r" />
      <text x="1" y="98" class="brand-tagline">REAL ESTATE SOFTWARE</text>
    </svg>`;
}

function themeToggle() {
  return `<button class="theme-toggle" type="button" aria-label="Switch to dark mode" aria-pressed="false">
    <svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path class="icon-moon" d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/>
      <g class="icon-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></g>
    </svg>
  </button>`;
}

function wireThemeToggle() {
  const toggle = document.querySelector(".theme-toggle");
  const isDark = document.documentElement.dataset.theme === "dark";
  const setToggleState = dark => {
    const label = `Switch to ${dark ? "light" : "dark"} mode`;
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
  };

  setToggleState(isDark);

  toggle.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    setToggleState(isDark);
  });
}

function resourceThumbnail(resource) {
  const type = resource.type;
  return `<div class="resource-thumb thumb-${type.toLowerCase()}" aria-hidden="true">
    <img class="resource-photo" src="${resource.image}" alt="" loading="lazy" decoding="async" />
    <span class="thumb-label">${type}</span>
  </div>`;
}

function renderLogin() {
  app.innerHTML = `
    <section class="login-page">
      <div class="ambient ambient-one"></div>
      <div class="ambient ambient-two"></div>
      <header class="menu-topbar">
        ${brandLogo()}
        ${themeToggle()}
      </header>
      <div class="menu-content">
        <h1>Resource <span>Hub</span></h1>
        <p class="intro">Your gateway to MRI resources, ideas and inspiration.</p>
        <div class="menu-divider"><span>CHOOSE YOUR ACCESS</span></div>
        <div class="access-options">
          <button class="access-option primary" id="employeeAccess" type="button">
            <span class="option-icon" aria-hidden="true">
              <svg class="enterprise-horse" viewBox="0 0 80 48">
                <g fill="currentColor">
                  <path d="M3 11c11-4 19-1 27 2 9 4 17 3 24-2 4-3 7-6 10-10-2 8-7 14-14 17-9 4-18 2-27-1-7-3-13-4-20-2z"/>
                  <path d="M2 19c10-4 18-1 26 2 8 4 17 4 25 0 5-3 9-7 12-11-2 9-7 15-15 18-9 4-18 2-27-2-7-3-14-4-21-2z"/>
                  <path d="M5 28c9-3 16 0 23 3 8 4 16 4 24 1 5-2 9-6 12-10-2 8-7 14-15 17-9 4-18 2-26-2-6-3-12-4-18-3z"/>
                  <path d="M54 12c4-3 6-7 7-11l5 5 7-3-2 7c5 3 8 8 9 13l-5 3-4-1c-2 5-6 8-12 10l-6 12c-2-5-6-9-11-11-4-2-5-6-2-10-3-3-2-7 1-10 3-3 7-4 13-4z"/>
                </g>
                <circle cx="69" cy="17" r="1.4" fill="var(--option-accent)"/>
                <path d="M74 25c1 1 2 1 3 1" fill="none" stroke="var(--option-accent)" stroke-width="1.2" stroke-linecap="round"/>
              </svg>
            </span>
            <span class="option-copy">
              <strong>Enterprise email</strong>
              <span class="option-description">For MRI colleagues with an enterprise email.</span>
            </span>
          </button>
          <button class="access-option secondary" id="guestAccess" type="button">
            <span class="option-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48"><circle cx="24" cy="16" r="8" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M9 40c1-8 7-13 15-13s14 5 15 13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
            </span>
            <span class="option-copy">
              <strong>Guest access</strong>
              <span class="option-description">Explore resources shared with our guests.</span>
            </span>
          </button>
        </div>
      </div>
      <footer class="menu-footer"><span>REAL ESTATE SOFTWARE</span><span>KNOWLEDGE • CREATIVITY • CONNECTION</span></footer>
    </section>`;

  wireThemeToggle();
  document.querySelector("#employeeAccess").addEventListener("click", () => renderHub("employee"));
  document.querySelector("#guestAccess").addEventListener("click", () => renderHub("guest"));
}

function renderHub(role) {
  const isEmployee = role === "employee";
  const visibleResources = resources.filter(resource => isEmployee || resource.access === "all");

  app.innerHTML = `
    <section class="hub">
      <header class="topbar">
        ${brandLogo()}
        <div class="topbar-title">Resource Hub</div>
        <div class="topbar-actions">
          ${themeToggle()}
          <span class="role-badge">${isEmployee ? "Enterprise" : "Guest"}</span>
          <button class="link-button" id="signOut" type="button">Exit hub <span aria-hidden="true">↗</span></button>
        </div>
      </header>
      <div class="hub-content">
        <div class="hero">
          <div>
            <p class="eyebrow"><span></span> RESOURCE LIBRARY</p>
            <h1>${isEmployee ? "Enterprise" : "Guest"} <span>resources</span></h1>
            <p>${isEmployee ? "Your complete collection of MRI resources." : "A curated selection of resources for our guests."}</p>
          </div>
          <label class="search-wrap">
            <span aria-hidden="true">⌕</span>
            <input class="search" id="search" type="search" placeholder="Search resources..." aria-label="Search resources" />
            <kbd>/</kbd>
          </label>
        </div>
        <nav class="filters" aria-label="Filter resources by category">
          ${["All", ...new Set(visibleResources.map(resource => resource.type))]
            .map((type, index) => `<button class="filter ${index === 0 ? "active" : ""}" data-filter="${type}" type="button">${type}</button>`)
            .join("")}
        </nav>
        <div class="resource-count" id="resourceCount"></div>
        <div class="resources" id="resourceGrid"></div>
      </div>
      <footer class="hub-footer"><span>MRI SOFTWARE</span><span>Real Estate Software</span></footer>
    </section>`;

  wireThemeToggle();
  document.querySelector("#signOut").addEventListener("click", renderLogin);

  let activeFilter = "All";
  const search = document.querySelector("#search");
  const grid = document.querySelector("#resourceGrid");
  const count = document.querySelector("#resourceCount");

  function renderResources() {
    const query = search.value.trim().toLowerCase();
    const filtered = visibleResources.filter(resource => {
      const matchesFilter = activeFilter === "All" || resource.type === activeFilter;
      const matchesSearch = `${resource.title} ${resource.description} ${resource.type}`.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });

    count.textContent = `${filtered.length} ${filtered.length === 1 ? "RESOURCE" : "RESOURCES"} AVAILABLE`;
    grid.innerHTML = filtered.length ? filtered.map(resource => `
      <article class="resource-card">
        ${resourceThumbnail(resource)}
        <div class="resource-card-content">
          <div class="resource-meta">
            <span class="resource-type">${resource.type}</span>
            ${resource.access === "all" ? '<span class="access-label guest-access">Guest access</span>' : ""}
          </div>
          <h2>${resource.title}</h2>
          <p>${resource.description}</p>
        </div>
      </article>`).join("") : `<div class="empty">No resources found. Try another search or category.</div>`;
  }

  document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      activeFilter = button.dataset.filter;
      renderResources();
    });
  });

  search.addEventListener("input", renderResources);
  renderResources();
}

renderLogin();
