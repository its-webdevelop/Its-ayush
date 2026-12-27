(() => {
  "use strict";
  const SEARCH_DATA = [{"title": "Selected work", "href": "index.html#work", "kind": "Section", "keywords": "portfolio projects websites"}, {"title": "Studio services", "href": "index.html#services", "kind": "Section", "keywords": "design development ecommerce web apps"}, {"title": "Design explorations", "href": "index.html#gallery", "kind": "Section", "keywords": "concepts dashboard mobile branding"}, {"title": "Meet Aayush Raj", "href": "index.html#about", "kind": "Section", "keywords": "studio about skills"}, {"title": "Project process", "href": "index.html#process", "kind": "Section", "keywords": "steps workflow launch"}, {"title": "Project options", "href": "index.html#pricing", "kind": "Section", "keywords": "pricing packages quote budget"}, {"title": "Common questions", "href": "index.html#faq", "kind": "Section", "keywords": "faq hosting revisions support seo"}, {"title": "Contact the studio", "href": "index.html#contact", "kind": "Section", "keywords": "inquiry email whatsapp brief"}, {"title": "Alok Automobiles", "href": "project-alok.html", "kind": "Project", "keywords": "A showroom-inspired business website direction, with a clear focus on presenting the collection."}, {"title": "Biz Idea AI Hub", "href": "project-biz.html", "kind": "Project", "keywords": "An editorial direction for a site focused on ideas and resources."}, {"title": "Content Hub", "href": "project-content.html", "kind": "Project", "keywords": "A collection-led content website direction designed around browsing."}, {"title": "St. Stephen School", "href": "project-school.html", "kind": "Project", "keywords": "An education website direction with approachable school imagery and clear navigation."}, {"title": "Brand Identity", "href": "concept-brand.html", "kind": "Concept", "keywords": "An identity concept exploring a warm palette, typography and a simple mark."}, {"title": "Business Website", "href": "concept-business.html", "kind": "Concept", "keywords": "A business website concept exploring clear messaging and a structured service layout."}, {"title": "Analytics Dashboard", "href": "concept-dashboard.html", "kind": "Concept", "keywords": "A dashboard concept with an overview, illustrative metrics and a simple activity chart."}, {"title": "Editorial Website", "href": "concept-editorial.html", "kind": "Concept", "keywords": "An editorial concept combining a feature story with expressive artwork."}, {"title": "Education Website", "href": "concept-learning.html", "kind": "Concept", "keywords": "A learning website concept with a course-led visual system."}, {"title": "Mobile Experience", "href": "concept-mobile.html", "kind": "Concept", "keywords": "A mobile commerce concept exploring product discovery on small screens."}, {"title": "Business Websites", "href": "index.html#services", "kind": "Service", "keywords": "studio services design development"}, {"title": "Portfolio Websites", "href": "index.html#services", "kind": "Service", "keywords": "studio services design development"}, {"title": "E-commerce Websites", "href": "index.html#services", "kind": "Service", "keywords": "studio services design development"}, {"title": "Coaching and Education Websites", "href": "index.html#services", "kind": "Service", "keywords": "studio services design development"}, {"title": "Landing Pages", "href": "index.html#services", "kind": "Service", "keywords": "studio services design development"}, {"title": "Website Redesign", "href": "index.html#services", "kind": "Service", "keywords": "studio services design development"}, {"title": "Website Maintenance", "href": "index.html#services", "kind": "Service", "keywords": "studio services design development"}, {"title": "Custom Web Applications", "href": "index.html#services", "kind": "Service", "keywords": "studio services design development"}];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const spotlight = document.querySelector(".spotlight");
  if (spotlight) {
    const slides = [...document.querySelectorAll(".case-grid .case-card")].map(card => ({
      title: card.querySelector("h3").textContent.trim(),
      category: card.querySelector(".case-category").textContent.trim(),
      href: card.querySelector("a").getAttribute("href"),
      image: card.querySelector("img").getAttribute("src"),
      alt: card.querySelector("img").alt
    }));
    const image = spotlight.querySelector(".spot-image");
    const link = spotlight.querySelector(".spot-art");
    const title = spotlight.querySelector(".spot-title");
    const category = spotlight.querySelector(".spot-category");
    const action = spotlight.querySelector(".spot-action");
    const count = spotlight.querySelector(".spot-count");
    const toggle = spotlight.querySelector(".spot-toggle");
    const track = spotlight.querySelector(".spot-progress-fill");
    const dots = [...spotlight.querySelectorAll(".spot-dot")];
    const announcement = spotlight.querySelector(".spot-announcement");
    spotlight.querySelector(".spot-interactive").hidden = false;
    const duration = 6500;
    let index = 0, timer = 0, inView = false, hovering = false;
    let playing = !reduced.matches;
    try { if (sessionStorage.getItem("its-spotlight-paused") === "true") playing = false; } catch (_) {}
    function schedule() {
      clearTimeout(timer);
      track.classList.remove("running");
      toggle.textContent = playing ? "Pause showcase" : "Play showcase";
      toggle.hidden = reduced.matches;
      if (!playing || !inView || hovering || document.hidden || reduced.matches) return;
      void track.offsetWidth;
      track.classList.add("running");
      timer = setTimeout(() => show(index + 1, false), duration);
    }
    function show(next, manual) {
      if (!slides.length) return;
      index = (next + slides.length) % slides.length;
      const slide = slides[index];
      image.src = slide.image;
      image.alt = slide.alt;
      link.href = slide.href;
      action.href = slide.href;
      title.textContent = slide.title;
      category.textContent = slide.category;
      count.textContent = String(index + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
        dot.setAttribute("aria-current", String(i === index));
      });
      if (manual) announcement.textContent = "Project " + (index + 1) + " of " + slides.length + ": " + slide.title;
      schedule();
    }
    function setPlaying(value) {
      playing = value;
      try { sessionStorage.setItem("its-spotlight-paused", String(!playing)); } catch (_) {}
      schedule();
    }
    spotlight.querySelector(".spot-prev").addEventListener("click", () => show(index - 1, true));
    spotlight.querySelector(".spot-next").addEventListener("click", () => show(index + 1, true));
    dots.forEach((dot, i) => dot.addEventListener("click", () => show(i, true)));
    toggle.addEventListener("click", () => setPlaying(!playing));
    spotlight.addEventListener("mouseenter", () => { hovering = true; schedule(); });
    spotlight.addEventListener("mouseleave", () => { hovering = false; schedule(); });
    spotlight.addEventListener("focusin", () => { if (playing) setPlaying(false); });
    document.addEventListener("visibilitychange", schedule);
    reduced.addEventListener("change", () => { if (reduced.matches) setPlaying(false); else schedule(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => { inView = entries[0].isIntersecting; schedule(); }, {threshold:.15}).observe(spotlight);
    } else inView = true;
    show(0, false);
  }

  const searchButton = document.querySelector(".site-search-trigger");
  if (searchButton) {
    const dialog = document.createElement("dialog");
    dialog.className = "search-dialog";
    dialog.setAttribute("aria-labelledby", "search-title");
    dialog.innerHTML = `<div class="search-head"><h2 id="search-title">Search the studio</h2><button class="search-close" type="button" aria-label="Close search">×</button></div>
      <label class="search-label" for="site-search-input">Search pages, services and projects</label>
      <input id="site-search-input" type="search" placeholder="Try “e-commerce” or “portfolio”" autocomplete="off">
      <div class="search-results" aria-live="polite"></div><p class="search-hint">Use ↑ and ↓ to move through results · Esc to close</p>`;
    document.body.append(dialog);
    const input = dialog.querySelector("input");
    const results = dialog.querySelector(".search-results");
    let previousFocus = null;
    function renderSearch() {
      const query = input.value.trim().toLowerCase();
      const matches = SEARCH_DATA.filter(item => !query || (item.title + " " + item.keywords).toLowerCase().includes(query)).slice(0, 12);
      results.replaceChildren();
      if (!matches.length) {
        const empty = document.createElement("p");
        empty.textContent = "No results found. Try a different search.";
        results.append(empty);
      }
      matches.forEach(item => {
        const link = document.createElement("a");
        link.href = item.href;
        const label = document.createElement("span");
        label.textContent = item.title;
        const kind = document.createElement("small");
        kind.textContent = item.kind;
        link.append(label, kind);
        results.append(link);
      });
    }
    function openSearch() {
      if (dialog.open) return;
      previousFocus = document.activeElement;
      input.value = "";
      renderSearch();
      dialog.showModal();
      input.focus();
    }
    searchButton.hidden = false;
    searchButton.addEventListener("click", openSearch);
    dialog.querySelector(".search-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => previousFocus?.focus());
    dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
    input.addEventListener("input", renderSearch);
    dialog.addEventListener("keydown", event => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const links = [...results.querySelectorAll("a")];
      if (!links.length) return;
      event.preventDefault();
      const current = links.indexOf(document.activeElement);
      const next = event.key === "ArrowDown" ? (current + 1) % links.length : (current <= 0 ? links.length - 1 : current - 1);
      links[next].focus();
    });
    document.addEventListener("keydown", event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault(); openSearch();
      }
    });
  }

  const planner = document.querySelector("#brief-planner");
  const form = document.querySelector("#inquiry-form");
  if (planner && form) {
    const use = planner.querySelector(".use-brief");
    const summary = planner.querySelector(".brief-summary");
    const status = planner.querySelector(".brief-status");
    function buildBrief() {
      const service = planner.querySelector("[name=brief-service]").value;
      const timeline = planner.querySelector("[name=brief-timeline]").value;
      const features = [...planner.querySelectorAll("[name=brief-feature]:checked")].map(x => x.value);
      return {service, text: "Project type: " + service + "\nTimeline: " + timeline + "\nFeatures: " + (features.join(", ") || "To be discussed")};
    }
    function update() { summary.textContent = buildBrief().text; status.textContent = ""; }
    use.disabled = false;
    planner.addEventListener("change", update);
    use.addEventListener("click", () => {
      const brief = buildBrief();
      const type = form.elements.projectType;
      if ([...type.options].some(option => option.value === brief.service)) type.value = brief.service;
      const details = form.elements.projectDescription;
      if (!details.value.includes(brief.text)) {
        const combined = details.value.trim() ? details.value.trim() + "\n\n" + brief.text : brief.text;
        if (combined.length > 5000) { status.textContent = "Your existing description is too long to add this brief."; return; }
        details.value = combined;
      }
      document.dispatchEvent(new Event("inquiry:brief"));
      status.textContent = "Brief added to the inquiry form.";
      form.scrollIntoView({behavior: reduced.matches ? "auto" : "smooth", block:"start"});
      form.elements.fullName.focus({preventScroll:true});
    });
    update();
  }

  if ("IntersectionObserver" in window && !reduced.matches) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("reveal-enter"); reveal.unobserve(entry.target); }
      });
    }, {threshold:.08});
    document.querySelectorAll("[data-reveal]").forEach(el => reveal.observe(el));
  }
  const top = document.querySelector(".quick-top");
  if (top) {
    function updateTop() { top.hidden = scrollY < 700; }
    addEventListener("scroll", updateTop, {passive:true});
    updateTop();
  }
})();
