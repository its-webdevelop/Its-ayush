/* ITS AYUSH — single, low-overhead custom cursor controller */
(() => {
  'use strict';
  const dot = document.getElementById('custom-cursor-dot');
  const ring = document.getElementById('custom-cursor-outline');
  if (!dot || !ring) return;

  const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine) and (min-width: 1025px)');
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  if (!finePointer?.matches || reducedMotion?.matches) return;

  let targetX = -100, targetY = -100;
  let ringX = targetX, ringY = targetY;
  let frame = 0;
  let visible = false;
  let hovering = false;
  const setTransform = (el, x, y) => {
    el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  };
  const render = () => {
    frame = 0;
    if (!visible || document.hidden) return;
    // Dot is locked to the pointer; the ring eases toward it without a perpetual RAF loop.
    setTransform(dot, targetX, targetY);
    ringX += (targetX - ringX) * 0.24;
    ringY += (targetY - ringY) * 0.24;
    setTransform(ring, ringX, ringY);
    if (Math.abs(targetX - ringX) > 0.15 || Math.abs(targetY - ringY) > 0.15) {
      frame = requestAnimationFrame(render);
    }
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };
  const show = () => {
    if (!visible) {
      visible = true;
      document.body.classList.add('custom-cursor-enabled');
      dot.classList.add('is-visible');
      ring.classList.add('is-visible');
    }
  };
  const hide = () => {
    visible = false;
    dot.classList.remove('is-visible');
    ring.classList.remove('is-visible');
    document.body.classList.remove('cursor-hover', 'custom-cursor-enabled');
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    targetX = event.clientX;
    targetY = event.clientY;
    show();
    schedule();
  }, { passive: true });
  document.addEventListener('pointerover', event => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    if (event.target?.closest?.('a, button, input, select, textarea, summary, [role="button"], .service-card, .portfolio-card, .faq-header')) {
      hovering = true;
      document.body.classList.add('cursor-hover');
    }
  }, { passive: true });
  document.addEventListener('pointerout', event => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    const next = event.relatedTarget;
    if (!next?.closest?.('a, button, input, select, textarea, summary, [role="button"], .service-card, .portfolio-card, .faq-header')) {
      hovering = false;
      document.body.classList.remove('cursor-hover');
    }
  }, { passive: true });
  document.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') document.body.classList.add('cursor-click');
  }, { passive: true });
  document.addEventListener('pointerup', () => document.body.classList.remove('cursor-click'), { passive: true });
  document.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);
  document.addEventListener('visibilitychange', () => document.hidden ? hide() : schedule());
  finePointer.addEventListener?.('change', event => { if (!event.matches) hide(); });
  reducedMotion?.addEventListener?.('change', event => { if (event.matches) hide(); });
})();
