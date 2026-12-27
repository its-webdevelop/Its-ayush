(() => {
  "use strict";
  const root = document.documentElement;
  const theme = document.querySelector(".theme-toggle");
  function updateThemeLabel() {
    if (theme) theme.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }
  updateThemeLabel();
  theme?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("its-theme-gold", root.dataset.theme); } catch (_) {}
    updateThemeLabel();
  });
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#mobile-nav");
  function closeMenu() {
    menu?.setAttribute("aria-expanded", "false");
    menu?.setAttribute("aria-label", "Open navigation");
    if (nav) nav.hidden = true;
  }
  menu?.addEventListener("click", () => {
    if (!nav.hidden) return closeMenu();
    nav.hidden = false;
    menu.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-label", "Close navigation");
  });
  nav?.addEventListener("click", event => { if (event.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav && !nav.hidden) { closeMenu(); menu.focus(); }
  });
  matchMedia("(min-width: 761px)").addEventListener("change", event => { if (event.matches) closeMenu(); });
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
  const progress = document.querySelector(".reading-progress");
  let queued = false;
  function updateProgress() {
    const range = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = (range > 0 ? Math.min(100, scrollY / range * 100) : 0) + "%";
    queued = false;
  }
  addEventListener("scroll", () => {
    if (!queued) { queued = true; requestAnimationFrame(updateProgress); }
  }, {passive:true});
  addEventListener("resize", updateProgress);
  updateProgress();

  const filters = [...document.querySelectorAll(".filter[data-filter]")];
  const concepts = [...document.querySelectorAll(".case-card[data-concept]")];
  filters.forEach(button => button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filters.forEach(item => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    concepts.forEach(card => { card.hidden = selected !== "All" && card.dataset.concept !== selected; });
  }));
  const navLinks = [...document.querySelectorAll(".desktop-nav a[href^='#']")];
  if ("IntersectionObserver" in window && navLinks.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          if (link.getAttribute("href") === "#" + entry.target.id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, {rootMargin:"-20% 0px -55% 0px"});
    navLinks.forEach(link => {
      const section = document.getElementById(link.getAttribute("href").slice(1));
      if (section) observer.observe(section);
    });
  }
  const form = document.querySelector("#inquiry-form");
  if (!form) return;

  let chosenPackage = "";
  document.addEventListener("inquiry:brief", () => { chosenPackage = ""; });

  const status = form.querySelector(".form-status");
  const submit = form.querySelector("[type=submit]");
  submit.disabled = false;
  document.querySelectorAll(".package-link").forEach(link => link.addEventListener("click", () => {
    chosenPackage = link.dataset.package;
    const details = form.elements.projectDescription;
    if (!details.value) details.placeholder = "Tell me about your " + chosenPackage + " project.";
    status.textContent = chosenPackage + " selected for your inquiry.";
    status.className = "form-status";
  }));
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = Object.fromEntries(new FormData(form));
    submit.disabled = true;
    status.className = "form-status";
    status.textContent = "Sending your inquiry…";
    let pending;
    try {
      if (!navigator.onLine) throw new Error("offline");
      const [appSdk, dbSdk] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js")
      ]);
      const app = appSdk.getApps().length ? appSdk.getApp() : appSdk.initializeApp({
        apiKey: "AIzaSyBIaZgmLMopOngK89vH2Al0XUP2C8G62VI",
        authDomain: "its-ayush.firebaseapp.com",
        projectId: "its-ayush",
        storageBucket: "its-ayush.firebasestorage.app",
        messagingSenderId: "202562710951",
        appId: "1:202562710951:web:2f77e4ae313b15bec09a82"
      });
      const now = new Date();
      const date = new Intl.DateTimeFormat("en-CA", {timeZone:"Asia/Kolkata", year:"numeric", month:"2-digit", day:"2-digit"}).format(now);
      const time = new Intl.DateTimeFormat("en-GB", {timeZone:"Asia/Kolkata", hour:"2-digit", minute:"2-digit", second:"2-digit", hourCycle:"h23"}).format(now);
      const data = {
        leadId: "LD-" + (globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2)).slice(0, 12).toUpperCase(),
        fullName: values.fullName.trim(), email: values.email.trim(),
        subject: chosenPackage ? "Project inquiry — " + chosenPackage : "Website project inquiry",
        privacyConsent: true, consentAt: dbSdk.serverTimestamp(),
        phone: (values.phone || "").trim(), companyName: "", clientLocation: "", country: "India",
        projectType: values.projectType, budget: values.budget || "",
        deliveryTime: "", websiteURL: "", projectDescription: values.projectDescription.trim(),
        status: "New", submittedAt: dbSdk.serverTimestamp(), date, time
      };
      if (!data.fullName || !data.projectDescription) throw new Error("empty");
      pending = setTimeout(() => {
        status.textContent = "Still waiting for confirmation. Please avoid submitting again. You can also contact me by email or WhatsApp.";
      }, 20000);
      await dbSdk.addDoc(dbSdk.collection(dbSdk.getFirestore(app), "leads"), data);
      status.className = "form-status success";
      status.textContent = "Your inquiry was sent successfully.";
      form.reset();
      chosenPackage = "";
    } catch (error) {
      status.className = "form-status error";
      status.textContent = "Your inquiry could not be sent. Please try again or use the email or WhatsApp links.";
    } finally {
      clearTimeout(pending);
      submit.disabled = false;
    }
  });
})();
