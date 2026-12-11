const resources = [
  { type: "Documentation", title: "Assurance Report", description: "Property Central 2026 1H ISAE 3402 Type 2 report.", access: "employee", image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=82", file: "assets/Enterprise Docs/MRI (MDA) - Property Central - 2026 1H ISAE 3402 Type 2 - Report.pdf", fileLabel: "View report" },
  { type: "Documentation", title: "Support Article - Tenant Bulk Communication", description: "Guidance for sending bulk communications to tenants.", access: "employee", image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=82", file: "assets/Enterprise Docs/Support Article - Tenant Bulk Communication.pdf", fileLabel: "View support article (PDF)" },
  { type: "Artwork", title: "Campaign Artwork Pack", description: "Current artwork assets for internal campaigns.", access: "employee", image: "https://images.unsplash.com/photo-1573164574511-73c773193279?auto=format&fit=crop&w=900&q=82" },
  { type: "Campaign", title: "Campaign Resource Library", description: "Plans, toolkits, and campaign materials.", access: "employee", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=82" },
  { type: "Publication", title: "Corporate Publications", description: "Reports, brochures, and official publications.", access: "all", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=82" },
  { type: "Video", title: "How to Make a Service Request", description: "Learn how to submit a service request in MRI.", access: "all", video: "assets/videos/MRI-how to make a sevice request.mp4" },
  { type: "Video", title: "Add MRI to an iPhone", description: "Set up MRI on an iPhone.", access: "all", video: "assets/videos/How to add on phone(iPhone) - MRI.mp4" },
  { type: "Video", title: "Add MRI to an Android Phone", description: "Set up MRI on an Android phone.", access: "all", video: "assets/videos/How to add on phone(android) - MRI.mp4" },
  { type: "Video", title: "How a Vendor Can Raise a Quotation", description: "A guide for vendors raising quotations in MRI.", access: "all", video: "assets/videos/How a vendor can raise a quotation - MRI.mp4" },
  { type: "Communication", title: "Media and Press Resources", description: "Approved media information and public links.", access: "all", image: "https://images.unsplash.com/photo-1573164574397-dd250bc8a598?auto=format&fit=crop&w=900&q=82" },
  { type: "Communication", title: "MRI SPOC Portal Access", description: "Use the QR code for quick access to the MRI SPOC portal.", access: "all", image: "https://images.unsplash.com/photo-1573164574397-dd250bc8a598?auto=format&fit=crop&w=900&q=82", file: "assets/MRI QR CODE LOGIN.pdf", fileLabel: "View QR guide" },
  { type: "Documentation", title: "Brand Guidelines", description: "Logos, typography, and approved visual standards.", access: "employee", image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=82" }
];

const app = document.querySelector("#app");

function brandLogo() {
  return `<a class="brand-home" href="index.html"><img class="brand-logo" src="assets/MRI_Software_Logo.jpg" alt="MRI Real Estate Software" /></a>`;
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
  const isVideo = Boolean(resource.video);
  const media = isVideo
    ? `<video class="resource-video" controls preload="metadata" playsinline aria-label="${resource.title}">
        <source src="${encodeURI(resource.video)}" type="video/mp4" />
        Your browser does not support HTML video.
      </video>`
    : resource.image
      ? `<img class="resource-photo" src="${resource.image}" alt="" loading="lazy" decoding="async" />`
      : `<span class="resource-file-preview">PDF</span>`;
  const thumbnail = `<div class="resource-thumb thumb-${type.toLowerCase()}${isVideo ? " video-thumb" : ""}"${isVideo ? "" : ' aria-hidden="true"'}>
    ${media}
    ${isVideo ? "" : `<span class="thumb-label">${type}</span>`}
  </div>`;
  return resource.file
    ? `<a class="resource-thumb-link" href="${encodeURI(resource.file)}" target="_blank" rel="noopener" aria-label="Open ${resource.title}">${thumbnail}</a>`
    : thumbnail;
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
        <h1 class="enterprise-title"><span>Enterprise Connect</span> <span class="title-mark">FM</span></h1>
        <p class="intro">The home of Enterprise Facility Management resources, documentation, training videos, and best practices.</p>
        <div class="menu-divider"><span>CHOOSE YOUR ACCESS</span></div>
        <div class="access-options">
          <button class="access-option primary" id="employeeAccess" type="button">
            <span class="option-icon" aria-hidden="true">
              <img class="enterprise-horse" src="file:///C:/Users/yaw.acquah/AppData/Roaming/Code/agentSessionData/4c030b97-b4b5-4658-9f99-c4b8f6db3e9f/attachments/07f3926d-957d-419b-bd77-7cd1e695b32f/horse.png" alt="" />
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
      <footer class="menu-footer">
        <div class="footer-logos" aria-label="Enterprise subsidiaries">
          <img class="wide-logo-crop" src="assets/insurance.webp" alt="Enterprise Insurance" />
          <img class="wide-logo-crop trustees-logo" src="assets/trustees.webp" alt="Enterprise Trustees" />
          <img class="subsidiary-logo" src="assets/Enterprise-Life-Logo_Green.png" alt="Enterprise Life" />
          <img class="subsidiary-logo" src="assets/acacia.webp" alt="Acacia Health Insurance" />
          <img class="subsidiary-logo" src="assets/transitions-logo-black-trim.png" alt="Transitions" />
          <img class="properties-logo" src="assets/Enterprise-Properties-Logo_Terracotta.png" alt="Enterprise Properties" />
        </div>
      </footer>
    </section>`;

  document.querySelector(".enterprise-horse").src = "assets/horse.png";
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
        <div class="topbar-title">Enterprise Connect FM</div>
        <div class="topbar-actions">
          ${themeToggle()}
          <span class="role-badge">${isEmployee ? "Enterprise" : "Guest"}</span>
          <button class="link-button" id="signOut" type="button">Exit hub</button>
        </div>
      </header>
      <div class="hub-content">
        <div class="hero">
          <div>
            <p class="eyebrow"><span></span> RESOURCE LIBRARY</p>
            <h1>${isEmployee ? "Enterprise" : "Guest"} <span>resources</span></h1>
            <p>${isEmployee ? "Your complete catalogue of Enterprise Facility Management resources." : "A curated selection of resources for our guests."}</p>
          </div>
          <label class="search-wrap">
            <span aria-hidden="true">⌕</span>
            <input class="search" id="search" type="search" placeholder="Search resources..." aria-label="Search resources" />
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
          ${resource.file ? `<a class="resource-file-link" href="${encodeURI(resource.file)}" target="_blank" rel="noopener">${resource.fileLabel}</a>` : ""}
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
