/* ITS AYUSH V7 interaction layer — lightweight, dependency-free enhancements */
(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  // Scroll-aware navigation and reveal animations.
  const navLinks = $$('.nav-links a, .mobile-menu a');
  const sections = navLinks.map(link => $(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => navObserver.observe(section));

    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    $$('.reveal').forEach(element => {
      element.classList.add('ia-v7-reveal');
      revealObserver.observe(element);
    });
  }

  // Compact gallery: four cards by default, two additional concepts on demand.
  const gallery = $('#gallery');
  const galleryCards = $$('.ia-gallery-card', gallery || document);
  const galleryFilters = $$('.ia-filter', gallery || document);
  const moreButton = $('.ia-gallery-more-btn', gallery || document);
  const moreCards = $$('.ia-gallery-more', gallery || document);
  let expanded = false;
  let activeFilter = 'all';

  const visibleCards = () => galleryCards.filter(card => !card.hidden);
  const applyGalleryView = () => {
    galleryCards.forEach(card => {
      const category = (card.dataset.galleryCategory || '').split(/\s+/);
      const matches = activeFilter === 'all' || category.includes(activeFilter);
      const isCollapsedExtra = card.classList.contains('ia-gallery-more') && !expanded && activeFilter === 'all';
      card.hidden = !matches || isCollapsedExtra;
    });
    if (moreButton) {
      moreButton.hidden = activeFilter !== 'all' || moreCards.length === 0;
      moreButton.setAttribute('aria-expanded', String(expanded));
      moreButton.innerHTML = expanded
        ? 'Show fewer concepts <i class="fa-solid fa-arrow-up" aria-hidden="true"></i>'
        : 'View more concepts <i class="fa-solid fa-arrow-down" aria-hidden="true"></i>';
    }
  };

  galleryFilters.forEach(button => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.galleryFilter || 'all';
      if (activeFilter !== 'all') expanded = false;
      galleryFilters.forEach(filter => {
        const selected = filter === button;
        filter.classList.toggle('active', selected);
        filter.setAttribute('aria-pressed', String(selected));
      });
      applyGalleryView();
    });
  });
  moreButton?.addEventListener('click', () => {
    expanded = !expanded;
    applyGalleryView();
  });
  applyGalleryView();

  // Accessible image lightbox with next/previous navigation and Escape support.
  const lightbox = $('#ia-lightbox');
  const lightboxImage = $('.ia-lightbox-image', lightbox || document);
  const lightboxLabel = $('.ia-lightbox-label', lightbox || document);
  let currentIndex = 0;
  const openPreview = index => {
    const cards = visibleCards();
    if (!lightbox || !lightboxImage || !cards.length) return;
    currentIndex = (index + cards.length) % cards.length;
    const card = cards[currentIndex];
    const image = $('.ia-gallery-image', card);
    if (!image) return;
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt || 'Concept design preview';
    if (lightboxLabel) {
      const title = $('.ia-gallery-caption b', card)?.textContent || 'Concept preview';
      const detail = $('.ia-gallery-caption span', card)?.textContent || 'Concept Design';
      lightboxLabel.textContent = `${title} — ${detail}`;
    }
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('.ia-lightbox-close', lightbox)?.focus();
  };
  const closePreview = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  galleryCards.forEach(card => {
    card.addEventListener('click', () => openPreview(visibleCards().indexOf(card)));
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openPreview(visibleCards().indexOf(card));
      }
    });
  });
  $('.ia-lightbox-close', lightbox || document)?.addEventListener('click', closePreview);
  $('.ia-lightbox-prev', lightbox || document)?.addEventListener('click', () => openPreview(currentIndex - 1));
  $('.ia-lightbox-next', lightbox || document)?.addEventListener('click', () => openPreview(currentIndex + 1));
  lightbox?.addEventListener('click', event => {
    if (event.target === lightbox) closePreview();
  });
  document.addEventListener('keydown', event => {
    if (!lightbox?.classList.contains('open')) return;
    if (event.key === 'Escape') closePreview();
    if (event.key === 'ArrowLeft') openPreview(currentIndex - 1);
    if (event.key === 'ArrowRight') openPreview(currentIndex + 1);
  });

  // Close the mobile menu after selecting a section.
  $$('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
      const menu = $('#mobile-menu-container');
      const overlay = $('#mobile-overlay');
      const trigger = $('#mobile-hamburger');
      menu?.classList.remove('active', 'open');
      overlay?.classList.remove('active', 'open');
      trigger?.setAttribute('aria-expanded', 'false');
    });
  });

  // Back-to-top button, when present in the original page.
  $('#scroll-to-top')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Custom cursor only for mouse/trackpad users and only when motion is allowed.
  const finePointer = window.matchMedia?.('(pointer:fine)').matches;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (finePointer && !reducedMotion) {
    const dot = $('#custom-cursor-dot');
    const ring = $('#custom-cursor-outline');
    if (dot && ring) {
      document.addEventListener('pointermove', event => {
        dot.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
        ring.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      });
      $$('a, button, [role="button"]').forEach(element => {
        element.addEventListener('pointerenter', () => ring.classList.add('cursor-hover'));
        element.addEventListener('pointerleave', () => ring.classList.remove('cursor-hover'));
      });
    }
  }
})();
