(() => {
  "use strict";
  const hero = document.querySelector(".hero");
  const canvas = document.querySelector("#hero-particles");
  const word = document.querySelector("#typed-phrase");
  const pause = document.querySelector("#motion-toggle");
  if (!hero || !canvas || !word || !pause) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const phrases = [
    "High-converting websites.",
    "Custom web solutions.",
    "Stunning UI experiences.",
    "Search-friendly websites."
  ];
  let paused = false;
  try { paused = sessionStorage.getItem("its-motion-paused") === "true"; } catch (_) {}
  let phraseIndex = 0, character = phrases[0].length, phase = "deleting", timer = 0;
  let frame = 0, lastTime = 0, visible = true;
  let width = 0, height = 0, points = [];
  let pointerX = 0, pointerY = 0, shiftX = 0, shiftY = 0;
  const context = canvas.getContext("2d");
  hero.classList.add("motion-ready");

  function typeStep() {
    if (reduced.matches) { sync(); return; }
    if (paused || document.hidden || !visible) return;
    const phrase = phrases[phraseIndex];
    let delay;
    if (phase === "typing") {
      character = Math.min(character + 1, phrase.length);
      word.textContent = phrase.slice(0, character);
      if (character === phrase.length) { phase = "deleting"; delay = 2100; }
      else delay = 75;
    } else {
      character = Math.max(0, character - 1);
      word.textContent = phrase.slice(0, character);
      if (character === 0) {
        phraseIndex = (phraseIndex + 1) % phrases.length;
        phase = "typing";
        delay = 450;
      } else delay = 38;
    }
    timer = setTimeout(typeStep, delay);
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    if (context) context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(68, Math.max(18, Math.round(width * height / 14500)));
    points = Array.from({length: count}, () => ({
      x: Math.random() * width, y: Math.random() * height,
      vx: (Math.random() - .5) * 11, vy: (Math.random() - .5) * 11,
      radius: .7 + Math.random() * 1.3
    }));
  }

  function draw(time) {
    if (reduced.matches) { sync(); return; }
    if (paused || document.hidden || !visible) { frame = 0; return; }
    const dt = lastTime ? Math.min((time - lastTime) / 1000, .04) : 0;
    lastTime = time;
    if (context) {
      const light = document.documentElement.dataset.theme === "light";
      context.clearRect(0, 0, width, height);
      const color = light ? "139,91,30" : "234,196,122";
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        p.x = (p.x + p.vx * dt + width) % width;
        p.y = (p.y + p.vy * dt + height) % height;
        context.beginPath();
        context.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        context.fillStyle = "rgba(" + color + "," + (light ? .35 : .44) + ")";
        context.fill();
        for (let j = i + 1; j < points.length; j++) {
          const q = points[j], distance = Math.hypot(p.x - q.x, p.y - q.y);
          if (distance < 115) {
            context.beginPath();
            context.moveTo(p.x, p.y);
            context.lineTo(q.x, q.y);
            context.strokeStyle = "rgba(" + color + "," + ((1 - distance / 115) * .20) + ")";
            context.lineWidth = 1;
            context.stroke();
          }
        }
      }
    }
    shiftX += (pointerX - shiftX) * .055;
    shiftY += (pointerY - shiftY) * .055;
    hero.style.setProperty("--shift-x", shiftX.toFixed(2) + "px");
    hero.style.setProperty("--shift-y", shiftY.toFixed(2) + "px");
    frame = requestAnimationFrame(draw);
  }

  function stop() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
  }
  function sync() {
    stop();
    const inactive = paused || reduced.matches;
    hero.classList.toggle("motion-paused", inactive);
    pause.hidden = reduced.matches;
    pause.textContent = paused ? "Resume motion" : "Pause motion";
    if (inactive) {
      word.textContent = phrases[phraseIndex];
      character = phrases[phraseIndex].length;
      phase = "deleting";
      hero.style.setProperty("--shift-x", "0px");
      hero.style.setProperty("--shift-y", "0px");
      if (context) context.clearRect(0, 0, width, height);
      return;
    }
    if (!document.hidden && visible) {
      timer = setTimeout(typeStep, phase === "deleting" ? 1800 : 500);
      frame = requestAnimationFrame(draw);
    }
  }
  pause.addEventListener("click", () => {
    paused = !paused;
    try { sessionStorage.setItem("its-motion-paused", String(paused)); } catch (_) {}
    sync();
  });
  hero.addEventListener("pointermove", event => {
    if (event.pointerType === "touch" || paused || reduced.matches) return;
    const rect = hero.getBoundingClientRect();
    pointerX = ((event.clientX - rect.left) / rect.width - .5) * 12;
    pointerY = ((event.clientY - rect.top) / rect.height - .5) * 10;
  }, {passive:true});
  hero.addEventListener("pointerleave", () => { pointerX = 0; pointerY = 0; });
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(hero);
  else addEventListener("resize", resize);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => {
      const next = entries[0].isIntersecting;
      if (next !== visible) { visible = next; sync(); }
    }, {threshold: .05}).observe(hero);
  }
  resize();
  sync();
})();
