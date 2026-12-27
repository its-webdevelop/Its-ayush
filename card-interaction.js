(() => {
  "use strict";
  const hero = document.querySelector(".hero");
  const card = document.querySelector(".studio-card");
  if (!hero || !card) return;
  const tabs = [...card.querySelectorAll("[role=tab]")];
  const panel = card.querySelector("#studio-code-panel");
  const code = panel.querySelector("code");
  const copy = card.querySelector(".copy-code");
  const status = card.querySelector(".card-message");
  let copyTimer = 0;
  const snippets = [
    'const studio = {\n  name: "ITS AYUSH",\n  focus: ["Design", "Development"],\n  approach: "Your goals first"\n};',
    'const process = {\n  steps: ["Discover", "Design", "Build"],\n  review: "Together",\n  launch: "When ready"\n};',
    'const launch = {\n  responsive: true,\n  checks: ["Layout", "Links", "Forms"],\n  next: "Publish"\n};'
  ];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0, timer = 0, visible = true, hovering = false, focused = false;
  function highlight(source) {
    code.replaceChildren();
    const tokens = /("(?:[^"\\]|\\.)*"|\b(?:const|true|false)\b|\b[A-Za-z_]\w*(?=\s*:))/g;
    let end = 0, match;
    while ((match = tokens.exec(source))) {
      code.append(document.createTextNode(source.slice(end, match.index)));
      const span = document.createElement("span");
      span.className = match[0][0] === '"' ? "code-string" : /^(const|true|false)$/.test(match[0]) ? "code-key" : "code-prop";
      span.textContent = match[0];
      code.append(span);
      end = tokens.lastIndex;
    }
    code.append(document.createTextNode(source.slice(end)));
  }
  function schedule() {
    clearTimeout(timer);
    if (!reduced.matches && !hero.classList.contains("motion-paused") && visible && !hovering && !focused && !document.hidden) {
      timer = setTimeout(() => select(index + 1), 7000);
    }
  }
  function select(next) {
    index = (next + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", tabs[index].id);
    highlight(snippets[index]);
    status.textContent = "";
    copy.textContent = "Copy";
    clearTimeout(copyTimer);
    schedule();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(i));
    tab.addEventListener("keydown", event => {
      let next;
      if (event.key === "ArrowRight") next = (i + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (i + tabs.length - 1) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      select(next);
      tabs[next].focus();
    });
  });
  copy.addEventListener("click", async () => {
    const ok = await window.studioCopyText(snippets[index]);
    status.textContent = ok ? "Code copied" : "Copy unavailable. Select the code to copy it.";
    copy.textContent = ok ? "Copied" : "Unavailable";
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { copy.textContent = "Copy"; }, 2200);
  });
  card.addEventListener("mouseenter", () => { hovering = true; schedule(); });
  card.addEventListener("mouseleave", () => { hovering = false; schedule(); });
  card.addEventListener("focusin", () => { focused = true; schedule(); });
  card.addEventListener("focusout", () => {
    setTimeout(() => { focused = card.contains(document.activeElement); schedule(); }, 0);
  });
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", schedule);
  new MutationObserver(schedule).observe(hero, {attributes:true, attributeFilter:["class"]});
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; schedule(); }, {threshold:.1}).observe(card);
  }
  card.querySelector(".card-tools").hidden = false;
  select(0);
})();
